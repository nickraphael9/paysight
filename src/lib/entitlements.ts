/**
 * Entitlements & Subscription Plan Management for PaySight SG
 * 
 * Free tier stays frictionless and forever free.
 * Student tier unlocks Plus features with verified .edu.sg / Singapore IHL email.
 * Plus tier unlocks historical tracking, multi-scenario comparisons, export PDF, and talent discovery.
 * Recruiter tiers unlock candidate shortlists, job listings, and candidate contact introductions.
 */

import { PlanType } from '../types';

export type FeatureKey =
  | 'core_benchmark'
  | 'basic_tax_bracket'
  | 'percentile_gauge'
  | 'save_history'
  | 'export_pdf'
  | 'multi_scenario_planning'
  | 'detailed_tax_relief_builder'
  | 'talent_pool_discoverable'
  | 'post_jobs'
  | 'view_blinded_shortlists'
  | 'unlock_candidate_intro'
  | 'bulk_benchmarks';

const PLAN_FEATURES: Record<PlanType, FeatureKey[]> = {
  free: [
    'core_benchmark',
    'basic_tax_bracket',
    'percentile_gauge',
  ],
  student: [
    'core_benchmark',
    'basic_tax_bracket',
    'percentile_gauge',
    'save_history',
    'export_pdf',
    'multi_scenario_planning',
    'detailed_tax_relief_builder',
    'talent_pool_discoverable',
  ],
  plus: [
    'core_benchmark',
    'basic_tax_bracket',
    'percentile_gauge',
    'save_history',
    'export_pdf',
    'multi_scenario_planning',
    'detailed_tax_relief_builder',
    'talent_pool_discoverable',
  ],
  recruiter_starter: [
    'core_benchmark',
    'basic_tax_bracket',
    'percentile_gauge',
    'save_history',
    'export_pdf',
    'multi_scenario_planning',
    'detailed_tax_relief_builder',
    'post_jobs',
    'view_blinded_shortlists',
    'unlock_candidate_intro',
    'bulk_benchmarks',
  ],
  recruiter_growth: [
    'core_benchmark',
    'basic_tax_bracket',
    'percentile_gauge',
    'save_history',
    'export_pdf',
    'multi_scenario_planning',
    'detailed_tax_relief_builder',
    'post_jobs',
    'view_blinded_shortlists',
    'unlock_candidate_intro',
    'bulk_benchmarks',
  ],
  enterprise: [
    'core_benchmark',
    'basic_tax_bracket',
    'percentile_gauge',
    'save_history',
    'export_pdf',
    'multi_scenario_planning',
    'detailed_tax_relief_builder',
    'talent_pool_discoverable',
    'post_jobs',
    'view_blinded_shortlists',
    'unlock_candidate_intro',
    'bulk_benchmarks',
  ],
};

export function hasAccess(feature: FeatureKey, plan: PlanType): boolean {
  const allowed = PLAN_FEATURES[plan] || PLAN_FEATURES.free;
  return allowed.includes(feature);
}

/**
 * Recognized Singapore Institutions of Higher Learning (IHL), Universities, Polytechnics, and ITE domains
 */
export const SG_STUDENT_EMAIL_DOMAINS = [
  'u.nus.edu',
  'nus.edu.sg',
  'e.ntu.edu.sg',
  'ntu.edu.sg',
  'students.smu.edu.sg',
  'smu.edu.sg',
  'sutd.edu.sg',
  'singaporetech.edu.sg',
  'sit.singaporetech.edu.sg',
  'suss.edu.sg',
  'sp.edu.sg',
  'np.edu.sg',
  'tp.edu.sg',
  'nyp.edu.sg',
  'rp.edu.sg',
  'ite.edu.sg',
  'lasalle.edu.sg',
  'nafa.edu.sg',
];

export function verifyStudentEmailDomain(email: string): {
  valid: boolean;
  institution?: string;
  domain?: string;
} {
  const trimmed = email.trim().toLowerCase();
  const atIndex = trimmed.lastIndexOf('@');
  if (atIndex === -1) return { valid: false };

  const domain = trimmed.slice(atIndex + 1);

  // Exact domain or wildcard .edu.sg match
  const isRecognized =
    SG_STUDENT_EMAIL_DOMAINS.some(d => domain === d || domain.endsWith('.' + d)) ||
    domain.endsWith('.edu.sg');

  if (!isRecognized) {
    return { valid: false, domain };
  }

  let institution = 'Singapore Institution of Higher Learning';
  if (domain.includes('nus')) institution = 'National University of Singapore (NUS)';
  else if (domain.includes('ntu')) institution = 'Nanyang Technological University (NTU)';
  else if (domain.includes('smu')) institution = 'Singapore Management University (SMU)';
  else if (domain.includes('sutd')) institution = 'Singapore University of Technology and Design (SUTD)';
  else if (domain.includes('singaporetech') || domain.includes('sit'))
    institution = 'Singapore Institute of Technology (SIT)';
  else if (domain.includes('suss')) institution = 'Singapore University of Social Sciences (SUSS)';
  else if (domain.includes('sp.edu.sg')) institution = 'Singapore Polytechnic (SP)';
  else if (domain.includes('np.edu.sg')) institution = 'Ngee Ann Polytechnic (NP)';
  else if (domain.includes('tp.edu.sg')) institution = 'Temasek Polytechnic (TP)';
  else if (domain.includes('nyp.edu.sg')) institution = 'Nanyang Polytechnic (NYP)';
  else if (domain.includes('rp.edu.sg')) institution = 'Republic Polytechnic (RP)';
  else if (domain.includes('ite.edu.sg')) institution = 'Institute of Technical Education (ITE)';

  return { valid: true, institution, domain };
}
