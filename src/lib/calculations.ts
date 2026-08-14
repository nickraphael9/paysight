/**
 * Pure Mathematical & Actuarial Calculation Engine for PaySight SG
 * 
 * - Piecewise-linear percentile interpolation with log-normal/log-linear tails
 * - Increment planning with MAS CPI inflation separation & market-gap CAGR
 * - IRAS Resident Income Tax calculation (2026 rates) & $80,000 relief cap
 * - 2026 CPF contribution calculations ($8,000 OW ceiling)
 * - Transparent weighted matching algorithm for employer shortlisting
 */

import {
  AgeBand,
  PercentileBand,
  TaxReliefInput,
  TaxCalculationResult,
  TaxBracketBreakdown,
  TalentProfile,
  EmployerJobListing,
  CandidateBlindedCard,
} from '../types';
import {
  IRAS_TAX_BANDS,
  IRAS_PERSONAL_RELIEF_CAP,
  CPF_2026_OW_CEILING_MONTHLY,
  CPF_RATE_BANDS,
  MAS_FORECAST_DEFAULT_INFLATION_RATE,
  SSOC_OCCUPATIONS,
  MOM_INDUSTRIES,
} from '../data/wageTaxConstants';

/**
 * Determine age band from numeric age
 */
export function getAgeBand(age: number): AgeBand {
  if (age < 25) return '<25';
  if (age <= 29) return '25–29';
  if (age <= 34) return '30–34';
  if (age <= 39) return '35–39';
  if (age <= 44) return '40–44';
  if (age <= 49) return '45–49';
  if (age <= 54) return '50–54';
  return '55+';
}

/**
 * Piecewise linear interpolation + log-tail extrapolation to compute percentile rank (1-99)
 */
export function calculatePercentile(annualComp: number, band: PercentileBand): number {
  if (annualComp <= 0) return 1;

  const points: [number, number][] = [
    [band.p10Annual, 10],
    [band.p25Annual, 25],
    [band.p50Annual, 50],
    [band.p75Annual, 75],
    [band.p90Annual, 90],
  ];

  // Below P10: log-linear tail decay towards 1st percentile
  if (annualComp < points[0][0]) {
    const p10 = points[0][0];
    const ratio = Math.max(0.05, annualComp / p10);
    const estimatedPercentile = Math.round(10 * Math.pow(ratio, 1.5));
    return Math.max(1, Math.min(9, estimatedPercentile));
  }

  // Above P90: log-linear tail extrapolation up to 99th percentile
  if (annualComp > points[4][0]) {
    const p90 = points[4][0];
    const excessRatio = annualComp / p90;
    // asymptotic growth toward 99
    const delta = 9 * (1 - Math.exp(-0.8 * (excessRatio - 1)));
    const estimatedPercentile = Math.round(90 + delta);
    return Math.min(99, Math.max(91, estimatedPercentile));
  }

  // Internal piecewise linear interpolation between P10, P25, P50, P75, P90
  for (let i = 0; i < points.length - 1; i++) {
    const [salA, pctA] = points[i];
    const [salB, pctB] = points[i + 1];

    if (annualComp >= salA && annualComp <= salB) {
      if (salB === salA) return pctA;
      const fraction = (annualComp - salA) / (salB - salA);
      const computed = pctA + fraction * (pctB - pctA);
      return Math.round(Math.max(1, Math.min(99, computed)));
    }
  }

  return 50;
}

/**
 * Given a target percentile (1-99), calculate the target annual salary
 */
export function calculateSalaryAtPercentile(targetPercentile: number, band: PercentileBand): number {
  const clamped = Math.max(1, Math.min(99, targetPercentile));
  const points: [number, number][] = [
    [10, band.p10Annual],
    [25, band.p25Annual],
    [50, band.p50Annual],
    [75, band.p75Annual],
    [90, band.p90Annual],
  ];

  if (clamped <= 10) {
    const ratio = Math.max(0.1, clamped / 10);
    return Math.round(points[0][1] * Math.pow(ratio, 0.65));
  }

  if (clamped >= 90) {
    const deltaPct = (clamped - 90) / 9; // 0 to 1
    const multiplier = 1 + deltaPct * 0.45;
    return Math.round(points[4][1] * multiplier);
  }

  for (let i = 0; i < points.length - 1; i++) {
    const [pctA, salA] = points[i];
    const [pctB, salB] = points[i + 1];

    if (clamped >= pctA && clamped <= pctB) {
      const fraction = (clamped - pctA) / (pctB - pctA);
      return Math.round(salA + fraction * (salB - salA));
    }
  }

  return band.p50Annual;
}

/**
 * Increment target logic:
 * Direct salary gap, percent adjustment, and MAS inflation separation
 */
export function calculateIncrementPlan(
  currentAnnualSalary: number,
  targetAnnualSalary: number,
  horizonYears: number = 1,
  inflationRate: number = MAS_FORECAST_DEFAULT_INFLATION_RATE
) {
  const safeCurrent = Math.max(1, currentAnnualSalary);
  const safeTarget = Math.max(safeCurrent, targetAnnualSalary);

  const gapAnnualAmount = Math.max(0, safeTarget - safeCurrent);
  const gapPercent = (gapAnnualAmount / safeCurrent) * 100;
  
  // Market adjustment rate (annualized calibration)
  const marketAdjustmentRate = gapAnnualAmount > 0 ? (gapAnnualAmount / safeCurrent) : 0;
  const totalSuggestedIncrementPercent = marketAdjustmentRate + inflationRate;

  return {
    targetAnnualSalary: safeTarget,
    targetMonthlySalary: Math.round(safeTarget / 12),
    gapAnnualAmount,
    gapPercent,
    horizonYears: 1,
    inflationRate,
    marketGapCagr: marketAdjustmentRate,
    totalSuggestedIncrementPercent,
  };
}

/**
 * 2026 CPF contribution calculator
 */
export function calculateCpfContributions(monthlyGross: number, age: number) {
  const rateBand =
    CPF_RATE_BANDS.find(b => age >= b.minAge && age <= b.maxAge) || CPF_RATE_BANDS[0];

  const ordinaryWageSubjectToCpf = Math.min(monthlyGross, CPF_2026_OW_CEILING_MONTHLY);
  const employeeMonthly = Math.round(ordinaryWageSubjectToCpf * rateBand.employeeRate);
  const employerMonthly = Math.round(ordinaryWageSubjectToCpf * rateBand.employerRate);
  const totalMonthly = employeeMonthly + employerMonthly;

  const employeeAnnual = employeeMonthly * 12;
  const employerAnnual = employerMonthly * 12;

  return {
    rateBand,
    ordinaryWageSubjectToCpf,
    employeeMonthly,
    employerMonthly,
    totalMonthly,
    employeeAnnual,
    employerAnnual,
    netTakeHomeMonthly: monthlyGross - employeeMonthly,
    netTakeHomeAnnual: (monthlyGross - employeeMonthly) * 12,
  };
}

/**
 * Calculate Singapore IRAS Resident Individual Income Tax (YA 2026 rates)
 */
export function calculateIrasTax(
  grossAnnualIncome: number,
  reliefInput: TaxReliefInput,
  age: number
): TaxCalculationResult {
  const gross = Math.max(0, grossAnnualIncome);
  const monthlyApprox = gross / 12;

  // 1. Automatic Earned Income Relief based on age
  let earnedIncomeRelief = 1000;
  if (age >= 60) {
    earnedIncomeRelief = 8000;
  } else if (age >= 55) {
    earnedIncomeRelief = 6000;
  }

  // 2. Mandatory Employee CPF Relief (automatic)
  let cpfEmployeeMandatoryRelief = 0;
  if (reliefInput.residencyStatus === 'citizen' || reliefInput.residencyStatus === 'pr') {
    const cpf = calculateCpfContributions(monthlyApprox, age);
    cpfEmployeeMandatoryRelief = cpf.employeeAnnual;
  }

  // 3. CPF Cash Top-up Relief (Self up to $8k, Family up to $8k -> max $16k)
  const cpfCashTopupSelf = Math.min(8000, Math.max(0, reliefInput.cpfCashTopupSelf || 0));
  const cpfCashTopupFamily = Math.min(8000, Math.max(0, reliefInput.cpfCashTopupFamily || 0));
  const cpfCashTopupRelief = cpfCashTopupSelf + cpfCashTopupFamily;

  // 4. SRS (Supplementary Retirement Scheme)
  const srsCap = reliefInput.residencyStatus === 'foreigner' ? 35700 : 15300;
  const srsRelief = Math.min(srsCap, Math.max(0, reliefInput.srsContribution || 0));

  // 5. Spouse Relief ($2,000 / $5,500 if handicapped)
  let spouseReliefAmount = 0;
  if (reliefInput.spouseRelief) {
    spouseReliefAmount = reliefInput.spouseHandicapped ? 5500 : 2000;
  }

  // 6. Qualifying Child Relief ($4,000 / $7,500 handicapped per child)
  const childReliefAmount =
    (reliefInput.qualifyingChildrenCount || 0) * 4000 +
    (reliefInput.handicappedChildrenCount || 0) * 7500;

  // 7. Parent / Grandparent Relief ($5,500 non-cohabiting / $9,000 cohabiting)
  const parentReliefAmount =
    (reliefInput.parentDependentsNonCohabit || 0) * 5500 +
    (reliefInput.parentDependentsCohabit || 0) * 9000 +
    (reliefInput.handicappedParentCount || 0) * 14000;

  // 8. Life Insurance Relief (up to $5,000 if mandatory CPF < $5,000)
  let lifeInsuranceReliefAmount = 0;
  if (cpfEmployeeMandatoryRelief < 5000) {
    const maxAllowed = 5000 - cpfEmployeeMandatoryRelief;
    lifeInsuranceReliefAmount = Math.min(
      maxAllowed,
      Math.max(0, reliefInput.lifeInsurancePremium || 0)
    );
  }

  const totalRawReliefs =
    earnedIncomeRelief +
    cpfEmployeeMandatoryRelief +
    cpfCashTopupRelief +
    srsRelief +
    spouseReliefAmount +
    childReliefAmount +
    parentReliefAmount +
    lifeInsuranceReliefAmount;

  // Overall Personal Income Tax Relief Cap = $80,000
  const reliefCapHit = totalRawReliefs > IRAS_PERSONAL_RELIEF_CAP;
  const totalAppliedReliefs = Math.min(gross, Math.min(totalRawReliefs, IRAS_PERSONAL_RELIEF_CAP));
  const reliefCapRemaining = Math.max(0, IRAS_PERSONAL_RELIEF_CAP - totalAppliedReliefs);

  const chargeableIncome = Math.max(0, gross - totalAppliedReliefs);

  // Compute tax on baseline gross (without reliefs)
  const grossTaxWithoutReliefs = computeTaxOnIncome(gross);
  const grossEffectiveRateWithoutReliefs =
    gross > 0 ? (grossTaxWithoutReliefs / gross) * 100 : 0;

  // Compute tax on chargeable income (with reliefs)
  const { totalTax: netTaxPayable, marginalRate, breakdown } =
    computeTaxBreakdown(chargeableIncome);

  const effectiveTaxRate = gross > 0 ? (netTaxPayable / gross) * 100 : 0;
  const totalTaxSaved = Math.max(0, grossTaxWithoutReliefs - netTaxPayable);

  // Actionable, generic educational suggestions
  const suggestions: TaxCalculationResult['suggestions'] = [];

  if (srsRelief < srsCap && marginalRate > 0.035) {
    const unusedSrs = srsCap - srsRelief;
    const potentialSaving = Math.round(unusedSrs * marginalRate);
    suggestions.push({
      title: 'SRS Voluntary Contribution',
      description: `Contributing up to $${unusedSrs.toLocaleString()} to SRS could reduce your chargeable income dollar-for-dollar, potentially saving ~$${potentialSaving.toLocaleString()} at your current ${(marginalRate * 100).toFixed(1)}% marginal tax rate.`,
      potentialSavings: potentialSaving,
      potentialRelief: unusedSrs,
      tag: 'SRS',
    });
  }

  if (cpfCashTopupRelief < 16000 && marginalRate > 0.02) {
    const unusedCpf = 16000 - cpfCashTopupRelief;
    const potentialSaving = Math.round(unusedCpf * marginalRate);
    suggestions.push({
      title: 'CPF Cash Top-Up (Self & Loved Ones)',
      description: `Topping up your Special/Retirement Account (up to $8k) and family members' accounts (up to $8k) earns up to 4.08% risk-free interest plus tax relief worth ~$${potentialSaving.toLocaleString()}.`,
      potentialSavings: potentialSaving,
      potentialRelief: unusedCpf,
      tag: 'CPF',
    });
  }

  if (!reliefInput.spouseRelief && spouseReliefAmount === 0 && gross > 40000) {
    suggestions.push({
      title: 'Spouse & Dependent Parent Reliefs',
      description: 'Check if you support a spouse or dependants (parents/grandparents aged 55+ with annual income ≤$4,000) to claim between $2,000 and $9,000 in reliefs.',
      potentialSavings: Math.round(5500 * marginalRate),
      potentialRelief: 5500,
      tag: 'Family',
    });
  }

  return {
    grossIncome: gross,
    age,
    earnedIncomeRelief,
    cpfEmployeeMandatoryRelief,
    cpfCashTopupRelief,
    srsRelief,
    spouseReliefAmount,
    childReliefAmount,
    parentReliefAmount,
    lifeInsuranceReliefAmount,
    totalRawReliefs,
    totalAppliedReliefs,
    reliefCapHit,
    reliefCapRemaining,
    chargeableIncome,
    grossTaxWithoutReliefs,
    grossEffectiveRateWithoutReliefs,
    netTaxPayable,
    marginalTaxRate: marginalRate * 100,
    effectiveTaxRate,
    totalTaxSaved,
    bracketsBreakdown: breakdown,
    suggestions,
  };
}

function computeTaxOnIncome(chargeable: number): number {
  if (chargeable <= 20000) return 0;

  for (let i = 0; i < IRAS_TAX_BANDS.length; i++) {
    const band = IRAS_TAX_BANDS[i];
    if (band.max !== null && chargeable <= band.max) {
      const taxableInBand = chargeable - band.min;
      return band.baseTax + taxableInBand * band.rate;
    }
  }

  // Top open band (> $1,000,000)
  const topBand = IRAS_TAX_BANDS[IRAS_TAX_BANDS.length - 1];
  return topBand.baseTax + (chargeable - topBand.min) * topBand.rate;
}

function computeTaxBreakdown(chargeable: number): {
  totalTax: number;
  marginalRate: number;
  breakdown: TaxBracketBreakdown[];
} {
  let totalTax = 0;
  let marginalRate = 0;
  const breakdown: TaxBracketBreakdown[] = [];

  if (chargeable <= 0) {
    return { totalTax: 0, marginalRate: 0, breakdown: [] };
  }

  for (const band of IRAS_TAX_BANDS) {
    if (chargeable <= band.min) break;

    const bandUpper = band.max !== null ? Math.min(chargeable, band.max) : chargeable;
    const taxableInBand = bandUpper - band.min;
    const taxInBand = taxableInBand * band.rate;

    totalTax += taxInBand;
    marginalRate = band.rate;

    const bandLabel =
      band.max !== null
        ? `$${(band.min + 1).toLocaleString()} – $${band.max.toLocaleString()}`
        : `Above $${band.min.toLocaleString()}`;

    breakdown.push({
      bandLabel,
      ratePercent: band.rate * 100,
      taxableInBand,
      taxInBand,
    });

    if (band.max !== null && chargeable <= band.max) break;
  }

  return { totalTax: Math.round(totalTax), marginalRate, breakdown };
}

/**
 * Transparent 4-factor matching algorithm for Employer Role vs Talent Profile
 * Weights:
 * - Occupation match: 40%
 * - Experience-band fit: 25%
 * - Salary-range overlap: 25%
 * - Industry match: 10%
 */
export function matchCandidateToJob(
  candidate: TalentProfile,
  job: EmployerJobListing
): CandidateBlindedCard {
  const occ = SSOC_OCCUPATIONS.find(o => o.id === candidate.occupationId);
  const ind = MOM_INDUSTRIES.find(i => i.id === candidate.industryId);

  // 1. Occupation score (40 pts)
  let occScore = 0;
  if (candidate.occupationId === job.occupationId) {
    occScore = 40;
  } else if (occ?.category === SSOC_OCCUPATIONS.find(o => o.id === job.occupationId)?.category) {
    occScore = 26;
  } else {
    occScore = 10;
  }

  // 2. Experience score (25 pts)
  let expScore = 0;
  const exp = candidate.experienceYears;
  if (exp >= job.experienceMin && exp <= job.experienceMax + 2) {
    expScore = 25;
  } else if (exp < job.experienceMin) {
    const gap = job.experienceMin - exp;
    expScore = Math.max(5, 25 - gap * 6);
  } else {
    // Senior candidate
    expScore = 20;
  }

  // 3. Salary range overlap score (25 pts)
  let salScore = 0;
  const candMonthlyMin = candidate.expectedAnnualMin / 12;
  const candMonthlyMax = candidate.expectedAnnualMax / 12;
  const jobMin = job.salaryMinMonthly;
  const jobMax = job.salaryMaxMonthly;

  const overlap = Math.max(0, Math.min(candMonthlyMax, jobMax) - Math.max(candMonthlyMin, jobMin));
  if (overlap > 0) {
    salScore = 25;
  } else {
    const diff = Math.min(Math.abs(candMonthlyMin - jobMax), Math.abs(candMonthlyMax - jobMin));
    salScore = Math.max(5, Math.round(25 - (diff / 1000) * 4));
  }

  // 4. Industry score (10 pts)
  let indScore = 0;
  if (candidate.industryId === job.industryId) {
    indScore = 10;
  } else {
    indScore = 4;
  }

  const totalScore = Math.min(100, Math.round(occScore + expScore + salScore + indScore));

  const reasons: string[] = [];
  if (occScore === 40) reasons.push('Exact occupation match');
  else if (occScore >= 25) reasons.push('Adjacent functional skillset');

  if (expScore === 25) reasons.push(`${exp} yrs experience within target band (${job.experienceMin}–${job.experienceMax} yrs)`);
  else if (expScore < 20) reasons.push(`Junior growth profile (${exp} yrs exp)`);

  if (salScore === 25) reasons.push('Salary expectation fully aligns with role budget');
  else reasons.push('Salary expectations close to budget boundary');

  if (indScore === 10) reasons.push('Direct industry domain experience');

  return {
    id: candidate.id,
    occupationTitle: occ?.title || 'Specialist',
    industryName: ind?.name || 'Singapore Market',
    experienceYears: candidate.experienceYears,
    percentileRank: candidate.currentPercentile,
    expectedMonthlyRange: `S$${Math.round(candidate.expectedAnnualMin / 12).toLocaleString()} – S$${Math.round(candidate.expectedAnnualMax / 12).toLocaleString()}`,
    matchScore: totalScore,
    scoreBreakdown: {
      occupation: occScore,
      experience: expScore,
      salary: salScore,
      industry: indScore,
    },
    reasons,
    isUnlocked: false,
    introStatus: 'none',
  };
}
