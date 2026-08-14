/**
 * PaySight SG - Core TypeScript Definitions
 * Singapore Salary Benchmark & Pay Intelligence Engine
 */

export type FramingMode = 'myself' | 'candidate';

export type AgeBand =
  | '<25'
  | '25–29'
  | '30–34'
  | '35–39'
  | '40–44'
  | '45–49'
  | '50–54'
  | '55+';

export interface IndustrySector {
  id: string;
  name: string;
  shortCode: string;
  iconName: string;
  description: string;
}

export interface Occupation {
  id: string;
  ssocCode: string;
  title: string;
  category: string;
  industryId: string;
  description: string;
  keywords: string[];
}

export interface PercentileBand {
  occupationId: string;
  occupationTitle: string;
  industryId: string;
  industryName: string;
  ageBand: AgeBand;
  // Monthly gross wages in SGD (including regular bonus prorated)
  p10Monthly: number;
  p25Monthly: number;
  p50Monthly: number; // Median
  p75Monthly: number;
  p90Monthly: number;
  // Annualized totals in SGD
  p10Annual: number;
  p25Annual: number;
  p50Annual: number;
  p75Annual: number;
  p90Annual: number;
  asOf: string;
  sampleConfidence: 'high' | 'medium' | 'limited';
  sampleSizeNote?: string;
}

export interface BenchmarkInput {
  framing: FramingMode;
  age: number;
  experienceYears: number;
  industryId: string;
  occupationId: string;
  hasBreakdown: boolean;
  baseSalaryMonthly: number;
  bonusAnnual: number;
  totalAnnualComp: number;
}

export interface BenchmarkResult {
  input: BenchmarkInput;
  ageBand: AgeBand;
  band: PercentileBand;
  userPercentile: number; // 1 to 99
  monthlyGross: number;
  annualGross: number;
  
  // Target & Increment calculation
  targetPercentile: number;
  targetAnnualSalary: number;
  targetMonthlySalary: number;
  gapAnnualAmount: number;
  gapPercent: number;
  horizonYears: number;
  inflationRate: number; // e.g. 0.015 (1.5%)
  marketGapCagr: number; // e.g. 0.052 (5.2%)
  totalSuggestedIncrementPercent: number; // e.g. 0.067 (6.7%)
}

export interface TaxReliefInput {
  residencyStatus: 'citizen' | 'pr' | 'foreigner';
  cpfCashTopupSelf: number; // Max $8,000
  cpfCashTopupFamily: number; // Max $8,000
  srsContribution: number; // Max $15,300 for citizen/PR, $35,700 for foreigner
  spouseRelief: boolean;
  spouseHandicapped: boolean;
  qualifyingChildrenCount: number;
  handicappedChildrenCount: number;
  parentDependentsNonCohabit: number;
  parentDependentsCohabit: number;
  handicappedParentCount: number;
  lifeInsurancePremium: number; // Max $5,000 if CPF < $5,000
}

export interface TaxBracketBreakdown {
  bandLabel: string;
  ratePercent: number;
  taxableInBand: number;
  taxInBand: number;
}

export interface TaxCalculationResult {
  grossIncome: number;
  age: number;
  earnedIncomeRelief: number;
  cpfEmployeeMandatoryRelief: number;
  cpfCashTopupRelief: number;
  srsRelief: number;
  spouseReliefAmount: number;
  childReliefAmount: number;
  parentReliefAmount: number;
  lifeInsuranceReliefAmount: number;
  totalRawReliefs: number;
  totalAppliedReliefs: number;
  reliefCapHit: boolean;
  reliefCapRemaining: number;
  chargeableIncome: number;
  
  // Without reliefs (baseline)
  grossTaxWithoutReliefs: number;
  grossEffectiveRateWithoutReliefs: number;
  
  // With reliefs (final)
  netTaxPayable: number;
  marginalTaxRate: number;
  effectiveTaxRate: number;
  totalTaxSaved: number;
  bracketsBreakdown: TaxBracketBreakdown[];
  
  suggestions: {
    title: string;
    description: string;
    potentialSavings: number;
    potentialRelief: number;
    tag: 'CPF' | 'SRS' | 'Family' | 'General';
  }[];
}

export type PlanType =
  | 'free'
  | 'student'
  | 'plus'
  | 'recruiter_starter'
  | 'recruiter_growth'
  | 'enterprise';

export interface UserAccount {
  plan: PlanType;
  email?: string;
  isStudentVerified?: boolean;
  studentInstitution?: string;
  studentExpiryDate?: string;
  recruiterCredits: number;
  activeListingsCount: number;
}

export interface TalentProfile {
  id: string;
  optInDiscoverable: boolean;
  aliasName: string;
  occupationId: string;
  industryId: string;
  experienceYears: number;
  currentAge: number;
  expectedAnnualMin: number;
  expectedAnnualMax: number;
  currentPercentile: number;
  preferredContact: 'email' | 'linkedin' | 'phone';
  contactValue: string; // only revealed upon accepted introduction
  headline: string;
  openToOpportunities: boolean;
  updatedAt: string;
}

export interface EmployerJobListing {
  id: string;
  title: string;
  companyName: string;
  companyIndustry: string;
  industryId: string;
  occupationId: string;
  experienceMin: number;
  experienceMax: number;
  salaryMinMonthly: number;
  salaryMaxMonthly: number;
  isSalaryTransparent: boolean;
  employmentType: 'Full-time' | 'Contract' | 'Hybrid' | 'Remote';
  location: string;
  description: string;
  status: 'active' | 'paused' | 'closed';
  createdAt: string;
}

export interface CandidateBlindedCard {
  id: string;
  occupationTitle: string;
  industryName: string;
  experienceYears: number;
  percentileRank: number;
  expectedMonthlyRange: string;
  matchScore: number;
  scoreBreakdown: {
    occupation: number;
    experience: number;
    salary: number;
    industry: number;
  };
  reasons: string[];
  isUnlocked: boolean;
  introStatus: 'none' | 'requested' | 'accepted' | 'declined';
  revealedContact?: {
    name: string;
    contactChannel: string;
    contactValue: string;
  };
}

export interface SavedBenchmarkRecord {
  id: string;
  createdAt: string;
  framing: FramingMode;
  occupationTitle: string;
  industryName: string;
  age: number;
  experienceYears: number;
  annualComp: number;
  percentile: number;
  targetPercentile: number;
  targetSalary: number;
  suggestedIncrement: number;
}

export interface NotificationItem {
  id: string;
  type: 'intro_request' | 'intro_accepted' | 'intro_declined' | 'job_match' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionId?: string;
  meta?: {
    candidateId?: string;
    jobId?: string;
    companyName?: string;
    roleTitle?: string;
  };
}
