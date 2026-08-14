/**
 * Singapore Wage, MOM Sectors, SSOC Occupations, IRAS Tax, and CPF Constants
 * Standards based on SingStat Table Builder, MOM Occupational Wage Survey, and IRAS.
 */

import { IndustrySector, Occupation, AgeBand } from '../types';

export const MOM_INDUSTRIES: IndustrySector[] = [
  {
    id: 'infocomm',
    name: 'Information & Communications',
    shortCode: 'ICT',
    iconName: 'Laptop',
    description: 'Software development, cloud computing, AI, cybersecurity, and telecommunications.',
  },
  {
    id: 'finance',
    name: 'Financial & Insurance Services',
    shortCode: 'FIN',
    iconName: 'Landmark',
    description: 'Banking, fintech, wealth management, asset management, and insurance underwriting.',
  },
  {
    id: 'professional',
    name: 'Professional Services',
    shortCode: 'PROF',
    iconName: 'Briefcase',
    description: 'Management consultancy, legal practice, audit & accounting, and corporate advisory.',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Precision Engineering',
    shortCode: 'MFG',
    iconName: 'Factory',
    description: 'Semiconductor, biopharma, precision engineering, aerospace, and chemicals.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Social Services',
    shortCode: 'HLTH',
    iconName: 'HeartPulse',
    description: 'Public & private healthcare, clinical practice, nursing, biotech, and allied health.',
  },
  {
    id: 'trade',
    name: 'Wholesale & Retail Trade',
    shortCode: 'TRD',
    iconName: 'ShoppingBag',
    description: 'Global commodities trading, FMCG distribution, luxury retail, and e-commerce merchandising.',
  },
  {
    id: 'transport',
    name: 'Transportation & Storage',
    shortCode: 'LOG',
    iconName: 'Ship',
    description: 'Maritime shipping, aviation logistics, supply chain management, and freight forwarding.',
  },
  {
    id: 'education',
    name: 'Education & Training',
    shortCode: 'EDU',
    iconName: 'GraduationCap',
    description: 'Higher education institutions, polytechnics, international schools, and edtech.',
  },
  {
    id: 'construction',
    name: 'Construction & Built Environment',
    shortCode: 'BLD',
    iconName: 'Building2',
    description: 'Civil engineering, architecture, project management, and sustainable building systems.',
  },
  {
    id: 'realestate',
    name: 'Real Estate Services',
    shortCode: 'RE',
    iconName: 'Home',
    description: 'Property asset management, REIT management, commercial leasing, and valuation.',
  },
  {
    id: 'hospitality',
    name: 'Accommodation & Food Services',
    shortCode: 'HOSP',
    iconName: 'Utensils',
    description: 'Hotel operations, luxury hospitality, food tech, and multi-concept F&B management.',
  },
  {
    id: 'admin_support',
    name: 'Administrative & Support Services',
    shortCode: 'ADM',
    iconName: 'Layers',
    description: 'Executive search, enterprise HR services, facility management, and customer experience operations.',
  },
  {
    id: 'public_admin',
    name: 'Public Administration & Community',
    shortCode: 'PUB',
    iconName: 'ShieldCheck',
    description: 'Statutory boards, civil service agencies, policy analysis, and community impact.',
  },
  {
    id: 'arts_media',
    name: 'Arts, Entertainment & Media',
    shortCode: 'MED',
    iconName: 'Film',
    description: 'Digital media production, gaming studios, brand advertising, and creative design.',
  },
];

export const SSOC_OCCUPATIONS: Occupation[] = [
  // ==========================================
  // 1. Information Technology & Software
  // ==========================================
  {
    id: 'software-engineer',
    ssocCode: '25121',
    title: 'Software Engineer / Full-Stack Developer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Designs, develops, and tests cloud-native web and backend software applications.',
    keywords: ['developer', 'programmer', 'frontend', 'backend', 'fullstack', 'react', 'node', 'java', 'golang', 'python', 'typescript'],
  },
  {
    id: 'frontend-developer',
    ssocCode: '25122',
    title: 'Frontend / Web Applications Developer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Specializes in modern client-side architectures, UI rendering, React, Vue, and web performance.',
    keywords: ['frontend', 'web', 'react', 'vue', 'nextjs', 'javascript', 'css', 'tailwind', 'ui'],
  },
  {
    id: 'backend-developer',
    ssocCode: '25123',
    title: 'Backend / Distributed Systems Engineer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Builds high-throughput microservices, API gateways, database persistence layers, and RPC services.',
    keywords: ['backend', 'golang', 'java', 'spring', 'python', 'postgresql', 'microservices', 'grpc', 'kafka'],
  },
  {
    id: 'mobile-developer',
    ssocCode: '25125',
    title: 'Mobile Applications Developer (iOS / Android / Flutter)',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Architects and publishes native iOS (Swift), Android (Kotlin), or cross-platform mobile apps.',
    keywords: ['mobile', 'ios', 'android', 'swift', 'kotlin', 'flutter', 'react native', 'app'],
  },
  {
    id: 'data-scientist',
    ssocCode: '25112',
    title: 'Data Scientist / Machine Learning Engineer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Builds predictive models, deep learning pipelines, and statistical analysis frameworks.',
    keywords: ['ai', 'ml', 'nlp', 'data science', 'llm', 'deep learning', 'pytorch', 'analytics', 'genai'],
  },
  {
    id: 'data-analyst',
    ssocCode: '25113',
    title: 'Data Analyst / Business Intelligence Specialist',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Extracts commercial insights, creates Tableau/PowerBI executive dashboards, and manages SQL pipelines.',
    keywords: ['analyst', 'bi', 'sql', 'tableau', 'powerbi', 'reporting', 'insights', 'analytics'],
  },
  {
    id: 'data-engineer',
    ssocCode: '25114',
    title: 'Data Engineer / Big Data Architect',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Designs ETL/ELT data pipelines, data lakehouses (Snowflake, Databricks, BigQuery), and streaming infrastructure.',
    keywords: ['data engineer', 'etl', 'spark', 'snowflake', 'databricks', 'bigquery', 'airflow', 'dbt'],
  },
  {
    id: 'product-manager',
    ssocCode: '12192',
    title: 'Product Manager (Digital & Tech)',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Guides product roadmap, user research, agile delivery, and commercial viability.',
    keywords: ['pm', 'product lead', 'scrum', 'agile', 'feature roadmap', 'ux strategy', 'product management'],
  },
  {
    id: 'ui-ux-designer',
    ssocCode: '21661',
    title: 'UI/UX Product Designer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Creates design systems, wireframes, user testing journeys, and polished interfaces in Figma.',
    keywords: ['designer', 'figma', 'user experience', 'user interface', 'design system', 'visual design', 'ux'],
  },
  {
    id: 'devops-cloud-engineer',
    ssocCode: '25124',
    title: 'DevOps / Cloud Platform Engineer / SRE',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Maintains CI/CD pipelines, Kubernetes clusters, and multi-cloud infrastructure.',
    keywords: ['devops', 'sre', 'site reliability', 'aws', 'gcp', 'terraform', 'kubernetes', 'cloud architect'],
  },
  {
    id: 'cybersecurity-analyst',
    ssocCode: '25291',
    title: 'Cybersecurity Specialist / Security Engineer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Protects enterprise systems against cyber threats, manages SOC, and conducts penetration tests.',
    keywords: ['infosec', 'security analyst', 'soc', 'penetration testing', 'compliance', 'ciso', 'cyber'],
  },
  {
    id: 'qa-engineer',
    ssocCode: '25191',
    title: 'QA / Software Test Automation Engineer',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Writes automated end-to-end testing suites (Playwright, Cypress, Selenium) and ensures release quality.',
    keywords: ['qa', 'tester', 'automation', 'selenium', 'cypress', 'playwright', 'quality assurance'],
  },
  {
    id: 'solutions-architect',
    ssocCode: '25111',
    title: 'Solutions Architect / Enterprise Architect',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Designs complex enterprise technical architectures, cloud migration roadmaps, and technical proposals.',
    keywords: ['architect', 'solutions architect', 'enterprise architect', 'aws certified', 'cloud solutions'],
  },
  {
    id: 'it-project-manager',
    ssocCode: '12191',
    title: 'IT Project Manager / Scrum Master',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Oversees software project lifecycles, sprint delivery, cross-functional dependencies, and budgets.',
    keywords: ['project manager', 'pmp', 'scrum master', 'agile coach', 'it delivery', 'program manager'],
  },
  {
    id: 'it-systems-admin',
    ssocCode: '25221',
    title: 'IT Systems & Network Administrator',
    category: 'Information Technology',
    industryId: 'infocomm',
    description: 'Manages internal enterprise networks, Active Directory, server hardware, and end-user IT support.',
    keywords: ['sysadmin', 'network engineer', 'it support', 'helpdesk', 'system administrator', 'infrastructure'],
  },

  // ==========================================
  // 2. Banking, Finance & FinTech
  // ==========================================
  {
    id: 'investment-analyst',
    ssocCode: '24131',
    title: 'Investment Banking / Private Equity Analyst',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Conducts valuation modeling (DCF/LBO), financial due diligence, and M&A deal structuring.',
    keywords: ['ib', 'pe', 'vc', 'venture capital', 'm&a', 'financial model', 'valuation', 'equity research', 'investment banker'],
  },
  {
    id: 'wealth-manager',
    ssocCode: '24122',
    title: 'Wealth Manager / Private Banker',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Manages high-net-worth portfolios, asset allocation, and multi-asset discretionary strategies.',
    keywords: ['rm', 'relationship manager', 'private banking', 'portfolio manager', 'hnw', 'family office', 'wealth'],
  },
  {
    id: 'portfolio-manager',
    ssocCode: '24121',
    title: 'Portfolio Manager / Asset Management Fund Manager',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Directs public equity or fixed income fund allocations, alpha generation strategies, and risk controls.',
    keywords: ['fund manager', 'portfolio manager', 'asset management', 'buy side', 'hedge fund', 'fixed income'],
  },
  {
    id: 'fintech-risk-compliance',
    ssocCode: '24133',
    title: 'Compliance & Risk Officer (MAS Regulations)',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Monitors AML/CFT compliance, MAS regulatory notices, and operational risk metrics.',
    keywords: ['compliance', 'aml', 'kyc', 'regulatory risk', 'mas guidelines', 'internal audit', 'risk manager'],
  },
  {
    id: 'quant-trader',
    ssocCode: '24134',
    title: 'Quantitative Trader / Financial Engineer',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Develops algorithmic execution strategies, statistical arbitrage models, and risk systems.',
    keywords: ['quant', 'algorithmic trading', 'c++', 'derivatives', 'market maker', 'hedge fund', 'hft'],
  },
  {
    id: 'equity-researcher',
    ssocCode: '24132',
    title: 'Equity Research Analyst (Sell-Side / Buy-Side)',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Publishes industry research reports, financial forecasting models, and target price recommendations.',
    keywords: ['equity research', 'securities analyst', 'financial analyst', 'research associate'],
  },
  {
    id: 'treasury-specialist',
    ssocCode: '24123',
    title: 'Corporate Treasurer / Treasury Operations Specialist',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Manages corporate cash liquidity, FX hedging, interest rate exposure, and bank relationships.',
    keywords: ['treasury', 'fx', 'hedging', 'cash management', 'liquidity', 'corporate finance'],
  },
  {
    id: 'credit-analyst',
    ssocCode: '24135',
    title: 'Credit Risk Analyst / Commercial Underwriter',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Assesses commercial corporate loan creditworthiness, collateral risk, and debt repayment capacity.',
    keywords: ['credit analyst', 'underwriter', 'loan assessment', 'risk analysis', 'commercial banking'],
  },
  {
    id: 'actuary',
    ssocCode: '21212',
    title: 'Actuary / Actuarial Pricing Specialist',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Models mortality, longevity, insurance pricing tables, and statutory reserving (IFRS 17).',
    keywords: ['actuary', 'actuarial', 'insurance', 'ifrs 17', 'reserving', 'underwriting'],
  },
  {
    id: 'bank-rm',
    ssocCode: '24124',
    title: 'Commercial / SME Banking Relationship Manager',
    category: 'Banking & Finance',
    industryId: 'finance',
    description: 'Manages loan facilities, trade financing, and treasury solutions for commercial enterprises.',
    keywords: ['relationship manager', 'sme banking', 'corporate banking', 'trade finance', 'commercial rm'],
  },

  // ==========================================
  // 3. Accounting, Audit & Corporate Finance
  // ==========================================
  {
    id: 'chartered-accountant',
    ssocCode: '24111',
    title: 'Chartered Accountant / Financial Controller',
    category: 'Accounting & Audit',
    industryId: 'professional',
    description: 'Prepares statutory financial statements, tax reporting, and cashflow management.',
    keywords: ['accountant', 'ca', 'cpa', 'auditor', 'controller', 'fp&a', 'financial analyst', 'finance manager'],
  },
  {
    id: 'auditor',
    ssocCode: '24112',
    title: 'Auditor (External Audit / Internal Audit)',
    category: 'Accounting & Audit',
    industryId: 'professional',
    description: 'Performs statutory audit assurance reviews, Sarbanes-Oxley testing, and financial controls audits.',
    keywords: ['auditor', 'audit', 'big 4', 'internal audit', 'assurance', 'cpa'],
  },
  {
    id: 'tax-specialist',
    ssocCode: '24113',
    title: 'Tax Consultant / Corporate Tax Specialist',
    category: 'Accounting & Audit',
    industryId: 'professional',
    description: 'Advises on Singapore IRAS corporate income tax, transfer pricing, GST, and international tax structuring.',
    keywords: ['tax', 'corporate tax', 'transfer pricing', 'gst', 'tax consultant', 'iras'],
  },
  {
    id: 'fpa-manager',
    ssocCode: '24114',
    title: 'FP&A Manager / Financial Planning Analyst',
    category: 'Accounting & Audit',
    industryId: 'professional',
    description: 'Drives annual budgeting, rolling forecasts, business unit variance analysis, and KPI dashboards.',
    keywords: ['fp&a', 'financial planning', 'budgeting', 'forecasting', 'variance analysis', 'financial analyst'],
  },
  {
    id: 'cfo',
    ssocCode: '11201',
    title: 'Chief Financial Officer (CFO) / Finance Director',
    category: 'Accounting & Audit',
    industryId: 'professional',
    description: 'Leads financial strategy, capital allocation, investor relations, and board governance.',
    keywords: ['cfo', 'finance director', 'head of finance', 'executive', 'vp finance'],
  },

  // ==========================================
  // 4. Legal & Compliance
  // ==========================================
  {
    id: 'corporate-lawyer',
    ssocCode: '26111',
    title: 'Corporate Legal Counsel / Law Firm Associate',
    category: 'Legal Services',
    industryId: 'professional',
    description: 'Drafts commercial contracts, guides cross-border M&A, and oversees corporate governance.',
    keywords: ['lawyer', 'legal counsel', 'in-house legal', 'attorney', 'solicitor', 'bar', 'advocate'],
  },
  {
    id: 'litigation-lawyer',
    ssocCode: '26112',
    title: 'Litigation & Dispute Resolution Lawyer',
    category: 'Legal Services',
    industryId: 'professional',
    description: 'Represents clients in Singapore courts, arbitration hearings (SIAC), and commercial mediation.',
    keywords: ['litigation', 'dispute resolution', 'arbitration', 'siac', 'court advocate', 'barrister'],
  },
  {
    id: 'paralegal',
    ssocCode: '34111',
    title: 'Legal Executive / Paralegal',
    category: 'Legal Services',
    industryId: 'professional',
    description: 'Conducts case research, contract administration, document discovery, and regulatory filings.',
    keywords: ['paralegal', 'legal executive', 'legal assistant', 'contract administrator'],
  },
  {
    id: 'dpo-specialist',
    ssocCode: '26113',
    title: 'Data Protection Officer (DPO) / Privacy Specialist',
    category: 'Legal Services',
    industryId: 'professional',
    description: 'Ensures enterprise compliance with Singapore PDPA, GDPR, cross-border data transfer, and privacy audits.',
    keywords: ['dpo', 'pdpa', 'data protection', 'privacy officer', 'gdpr', 'compliance'],
  },

  // ==========================================
  // 5. Healthcare, Clinical & Life Sciences
  // ==========================================
  {
    id: 'medical-doctor',
    ssocCode: '22111',
    title: 'Medical Practitioner / Specialist Doctor / Surgeon',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Diagnoses clinical ailments, manages patient treatment regimens, and performs procedures in hospitals.',
    keywords: ['doctor', 'physician', 'clinician', 'surgeon', 'specialist', 'consultant', 'medical'],
  },
  {
    id: 'gp-doctor',
    ssocCode: '22112',
    title: 'General Practitioner (GP / Clinic Doctor)',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Provides primary primary healthcare, outpatient consultation, chronic disease management, and triage.',
    keywords: ['gp', 'general practitioner', 'clinic doctor', 'family physician', 'primary care'],
  },
  {
    id: 'registered-nurse',
    ssocCode: '22211',
    title: 'Registered Nurse / Staff Nurse / Nurse Clinician',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Delivers specialized inpatient clinical care, patient triage, medication administration, and bedside nursing.',
    keywords: ['nurse', 'sn', 'nursing', 'clinical care', 'icu', 'staff nurse', 'healthcare practitioner'],
  },
  {
    id: 'pharmacist',
    ssocCode: '22621',
    title: 'Registered Pharmacist / Clinical Pharmacist',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Dispenses prescription pharmaceuticals, monitors drug interactions, and counsels patients.',
    keywords: ['pharmacist', 'pharmacy', 'dispensing', 'clinical pharmacy', 'medication'],
  },
  {
    id: 'physiotherapist',
    ssocCode: '22641',
    title: 'Physiotherapist / Allied Health Specialist',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Provides musculoskeletal rehabilitation, post-operative physical therapy, and mobility therapy.',
    keywords: ['physiotherapist', 'physio', 'allied health', 'occupational therapist', 'rehabilitation'],
  },
  {
    id: 'biomedical-scientist',
    ssocCode: '21312',
    title: 'Biomedical Scientist / Pharma R&D Specialist',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Conducts clinical trials, assays, biopharmaceutical formulation, and lab research.',
    keywords: ['pharma', 'biotech', 'clinical trials', 'research scientist', 'gmp', 'biomedical'],
  },
  {
    id: 'dentist',
    ssocCode: '22611',
    title: 'Dental Surgeon / General Dentist',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Performs dental examinations, oral surgeries, orthodontic procedures, and restorative dentistry.',
    keywords: ['dentist', 'dental surgeon', 'orthodontist', 'dental practitioner', 'oral health'],
  },
  {
    id: 'lab-technologist',
    ssocCode: '32121',
    title: 'Medical Laboratory Technologist / Pathologist Assistant',
    category: 'Healthcare & Medical',
    industryId: 'healthcare',
    description: 'Analyzes biological specimens, blood biochemistry, histology slides, and diagnostic assays.',
    keywords: ['lab tech', 'medical laboratory', 'pathology', 'diagnostics', 'phlebotomy'],
  },

  // ==========================================
  // 6. Engineering, Precision & Manufacturing
  // ==========================================
  {
    id: 'civil-structural-engineer',
    ssocCode: '21421',
    title: 'Civil & Structural Project Engineer',
    category: 'Engineering & Construction',
    industryId: 'construction',
    description: 'Oversees infrastructure construction, BCA regulatory compliance, and structural integrity.',
    keywords: ['civil engineer', 'structural', 'bca', 'project engineer', 'site manager', 'construction engineer'],
  },
  {
    id: 'mechanical-engineer',
    ssocCode: '21441',
    title: 'Mechanical Engineer (HVAC / ACMV / Precision)',
    category: 'Engineering & Construction',
    industryId: 'manufacturing',
    description: 'Designs mechanical thermal systems, industrial automation equipment, ACMV systems, and pumps.',
    keywords: ['mechanical engineer', 'acmv', 'hvac', 'cad', 'solidworks', 'precision engineering'],
  },
  {
    id: 'electrical-engineer',
    ssocCode: '21511',
    title: 'Electrical & Power Systems Engineer',
    category: 'Engineering & Construction',
    industryId: 'manufacturing',
    description: 'Designs electrical distribution, power switchboards, substation telemetry, and high-voltage grid systems.',
    keywords: ['electrical engineer', 'lew', 'power systems', 'substation', 'circuit design', 'plc'],
  },
  {
    id: 'chemical-engineer',
    ssocCode: '21451',
    title: 'Chemical / Petrochemical Process Engineer',
    category: 'Engineering & Construction',
    industryId: 'manufacturing',
    description: 'Optimizes Jurong Island chemical refining, pharmaceutical distillation, and continuous manufacturing.',
    keywords: ['chemical engineer', 'process engineer', 'refinery', 'jurong island', 'petrochemical'],
  },
  {
    id: 'semiconductor-engineer',
    ssocCode: '21521',
    title: 'Semiconductor IC Design / Process Integration Engineer',
    category: 'Engineering & Construction',
    industryId: 'manufacturing',
    description: 'Develops wafer fab lithography processes, IC packaging, yield optimization, and VLSI silicon design.',
    keywords: ['semiconductor', 'wafer fab', 'ic design', 'vlsi', 'cleanroom', 'yield engineer'],
  },
  {
    id: 'automation-engineer',
    ssocCode: '21491',
    title: 'Automation & Robotics Engineer (Industry 4.0)',
    category: 'Engineering & Construction',
    industryId: 'manufacturing',
    description: 'Programs robotic arms, SCADA monitoring systems, programmable logic controllers (PLC), and smart factories.',
    keywords: ['automation', 'robotics', 'plc', 'scada', 'smart factory', 'industry 4.0'],
  },
  {
    id: 'sustainability-engineer',
    ssocCode: '21431',
    title: 'Sustainability & ESG Environmental Engineer',
    category: 'Engineering & Construction',
    industryId: 'construction',
    description: 'Guides Green Mark BCA building certifications, carbon accounting, solar PV systems, and energy audits.',
    keywords: ['sustainability', 'green mark', 'esg', 'carbon accounting', 'energy auditor', 'environmental'],
  },
  {
    id: 'facilities-manager',
    ssocCode: '13243',
    title: 'Facilities & Plant Operations Manager',
    category: 'Engineering & Construction',
    industryId: 'manufacturing',
    description: 'Maintains commercial real estate plant infrastructure, fire safety compliance, and preventive maintenance.',
    keywords: ['facilities manager', 'building management', 'maintenance', 'fsm', 'fire safety manager'],
  },

  // ==========================================
  // 7. Human Resources & Talent
  // ==========================================
  {
    id: 'hr-business-partner',
    ssocCode: '12121',
    title: 'Human Resources Business Partner (HRBP)',
    category: 'Human Resources',
    industryId: 'admin_support',
    description: 'Manages talent acquisition, performance reviews, compensation planning, and employee relations.',
    keywords: ['hr', 'hrbp', 'talent partner', 'people operations', 'recruiter', 'people ops', 'human resources'],
  },
  {
    id: 'talent-recruiter',
    ssocCode: '24231',
    title: 'Talent Acquisition Specialist / Executive Recruiter',
    category: 'Human Resources',
    industryId: 'admin_support',
    description: 'Sources candidates, manages end-to-end hiring pipelines, headhunting, and employer branding.',
    keywords: ['recruiter', 'talent acquisition', 'headhunter', 'sourcing', 'hiring manager'],
  },
  {
    id: 'comp-benefits-manager',
    ssocCode: '12122',
    title: 'Compensation & Benefits (C&B) Manager / Total Rewards',
    category: 'Human Resources',
    industryId: 'admin_support',
    description: 'Designs compensation salary grids, bonus frameworks, equity grants, and employee benefit programs.',
    keywords: ['compensation', 'benefits', 'total rewards', 'c&b', 'salary grading', 'job evaluation'],
  },
  {
    id: 'learning-dev-manager',
    ssocCode: '12123',
    title: 'Learning & Organizational Development (L&D) Manager',
    category: 'Human Resources',
    industryId: 'admin_support',
    description: 'Oversees leadership development programs, SkillsFuture training grants, and organizational succession.',
    keywords: ['l&d', 'learning and development', 'training manager', 'skillsfuture', 'leadership development'],
  },

  // ==========================================
  // 8. Sales, Marketing & Business Development
  // ==========================================
  {
    id: 'enterprise-account-exec',
    ssocCode: '24331',
    title: 'Enterprise Account Executive / Sales Director',
    category: 'Sales & Marketing',
    industryId: 'infocomm',
    description: 'Drives B2B enterprise software pipeline, contract negotiations, and multi-million dollar revenue quotas.',
    keywords: ['sales', 'b2b', 'account executive', 'saas', 'business development', 'revenue', 'sales director'],
  },
  {
    id: 'biz-dev-manager',
    ssocCode: '24332',
    title: 'Business Development Manager (B2B / Strategic Partnerships)',
    category: 'Sales & Marketing',
    industryId: 'trade',
    description: 'Identifies commercial expansion opportunities, negotiates channel partnerships, and signs distributor deals.',
    keywords: ['business development', 'bd', 'partnerships', 'strategic sales', 'channel sales'],
  },
  {
    id: 'growth-digital-marketer',
    ssocCode: '24311',
    title: 'Digital Marketing & Growth Manager',
    category: 'Sales & Marketing',
    industryId: 'arts_media',
    description: 'Runs performance paid marketing, CAC/LTV optimization, SEO, and brand campaigns.',
    keywords: ['marketing', 'seo', 'sem', 'growth hacker', 'brand manager', 'performance marketing', 'digital marketing'],
  },
  {
    id: 'brand-manager',
    ssocCode: '24312',
    title: 'Brand & Product Marketing Manager',
    category: 'Sales & Marketing',
    industryId: 'arts_media',
    description: 'Leads go-to-market (GTM) launches, brand positioning, agency briefings, and consumer insights research.',
    keywords: ['brand manager', 'product marketing', 'gtm', 'marketing manager', 'consumer goods'],
  },
  {
    id: 'pr-manager',
    ssocCode: '24321',
    title: 'Public Relations (PR) & Corporate Communications Manager',
    category: 'Sales & Marketing',
    industryId: 'arts_media',
    description: 'Oversees media relations, press releases, crisis communications, and corporate spokesperson strategy.',
    keywords: ['pr', 'public relations', 'corporate communications', 'media relations', 'spokesperson'],
  },
  {
    id: 'ecommerce-manager',
    ssocCode: '24313',
    title: 'E-Commerce Operations & Merchandising Manager',
    category: 'Sales & Marketing',
    industryId: 'trade',
    description: 'Manages Shopee/Lazada/Shopify digital storefronts, conversion rate optimization, and online campaign promotions.',
    keywords: ['ecommerce', 'e-commerce', 'shopee', 'lazada', 'shopify', 'merchandising', 'digital commerce'],
  },

  // ==========================================
  // 9. Supply Chain, Logistics & Procurement
  // ==========================================
  {
    id: 'supply-chain-manager',
    ssocCode: '13241',
    title: 'Supply Chain & Logistics Operations Manager',
    category: 'Supply Chain & Logistics',
    industryId: 'transport',
    description: 'Coordinates end-to-end freight distribution, port logistics, demand forecasting, and warehouse hubs.',
    keywords: ['supply chain', 'logistics', 'procurement', 'freight', 'warehouse', 'operations', 'supply chain manager'],
  },
  {
    id: 'procurement-manager',
    ssocCode: '13242',
    title: 'Procurement & Strategic Sourcing Manager',
    category: 'Supply Chain & Logistics',
    industryId: 'trade',
    description: 'Negotiates vendor contracts, tender bids, supplier audits, cost reduction targets, and supply resiliency.',
    keywords: ['procurement', 'sourcing', 'vendor management', 'purchasing', 'tenders'],
  },
  {
    id: 'logistics-specialist',
    ssocCode: '33311',
    title: 'Freight Forwarding & Maritime Logistics Specialist',
    category: 'Supply Chain & Logistics',
    industryId: 'transport',
    description: 'Manages shipping documentation, bill of lading, customs clearance, and air/sea freight forwarding.',
    keywords: ['freight forwarding', 'maritime', 'shipping', 'customs', 'import export', 'cargo'],
  },

  // ==========================================
  // 10. Hospitality, Culinary & F&B
  // ==========================================
  {
    id: 'hotel-manager',
    ssocCode: '14111',
    title: 'Hotel Operations / Hotel General Manager',
    category: 'Hospitality & F&B',
    industryId: 'hospitality',
    description: 'Oversees luxury hotel guest experiences, RevPAR yield metrics, housekeeping, and front office operations.',
    keywords: ['hotel manager', 'general manager', 'hospitality', 'resort', 'front office', 'revpar'],
  },
  {
    id: 'executive-chef',
    ssocCode: '34341',
    title: 'Executive Chef / Head Chef',
    category: 'Hospitality & F&B',
    industryId: 'hospitality',
    description: 'Curates fine-dining menus, manages kitchen brigade food safety (HACCP), and maintains food cost margins.',
    keywords: ['chef', 'executive chef', 'head chef', 'culinary', 'kitchen manager', 'f&b'],
  },
  {
    id: 'restaurant-manager',
    ssocCode: '14121',
    title: 'Restaurant Operations General Manager',
    category: 'Hospitality & F&B',
    industryId: 'hospitality',
    description: 'Directs restaurant floor operations, service excellence, staff scheduling, and profitability.',
    keywords: ['restaurant manager', 'f&b manager', 'dining', 'hospitality manager'],
  },

  // ==========================================
  // 11. Education, Teaching & Training
  // ==========================================
  {
    id: 'university-lecturer',
    ssocCode: '23111',
    title: 'University Lecturer / Academic Professor',
    category: 'Education & Training',
    industryId: 'education',
    description: 'Conducts academic research, publishes peer-reviewed journals, and lectures undergraduate/postgraduate students.',
    keywords: ['lecturer', 'professor', 'academic', 'researcher', 'university faculty', 'postdoc'],
  },
  {
    id: 'school-teacher',
    ssocCode: '23311',
    title: 'MOE School Teacher / Secondary Educator',
    category: 'Education & Training',
    industryId: 'education',
    description: 'Teaches national curriculum subjects, prepares students for national examinations, and leads CCA programs.',
    keywords: ['teacher', 'moe', 'educator', 'school teacher', 'secondary school', 'primary school'],
  },
  {
    id: 'preschool-educator',
    ssocCode: '23421',
    title: 'Early Childhood Educator / Preschool Principal',
    category: 'Education & Training',
    industryId: 'education',
    description: 'Guides early developmental literacy, play-based pedagogical frameworks, and preschool center operations.',
    keywords: ['preschool', 'early childhood', 'kindergarten', 'childcare', 'preschool teacher'],
  },

  // ==========================================
  // 12. Real Estate, Architecture & Built Environment
  // ==========================================
  {
    id: 'architect',
    ssocCode: '21611',
    title: 'Registered Architect / Design Architect',
    category: 'Real Estate & Architecture',
    industryId: 'construction',
    description: 'Creates architectural building blueprints, leads URA master planning submissions, and coordinates consultants.',
    keywords: ['architect', 'architecture', 'ura', 'building design', 'revit', 'bim'],
  },
  {
    id: 'quantity-surveyor',
    ssocCode: '21492',
    title: 'Quantity Surveyor (QS / Construction Cost Consultant)',
    category: 'Real Estate & Architecture',
    industryId: 'construction',
    description: 'Prepares Bills of Quantities (BQ), cost estimation, contractor tender evaluations, and variation claims.',
    keywords: ['quantity surveyor', 'qs', 'cost estimator', 'tender', 'construction cost', 'contract manager'],
  },
  {
    id: 'reit-manager',
    ssocCode: '24125',
    title: 'Real Estate Investment / S-REIT Asset Manager',
    category: 'Real Estate & Architecture',
    industryId: 'realestate',
    description: 'Manages commercial, industrial, or retail REIT property portfolios, asset enhancement initiatives (AEI), and yields.',
    keywords: ['reit', 's-reit', 'asset manager', 'property investment', 'real estate finance', 'aei'],
  },

  // ==========================================
  // 13. Customer Success, Retail & Operations
  // ==========================================
  {
    id: 'customer-success-manager',
    ssocCode: '24333',
    title: 'Customer Success Manager (B2B SaaS / Enterprise)',
    category: 'Customer Experience',
    industryId: 'infocomm',
    description: 'Drives software client onboarding, product adoption, gross retention, and upsell expansions.',
    keywords: ['csm', 'customer success', 'account manager', 'client retention', 'saas adoption'],
  },
  {
    id: 'retail-store-manager',
    ssocCode: '14211',
    title: 'Retail Store Manager (Luxury Boutique / Flagship Store)',
    category: 'Customer Experience',
    industryId: 'trade',
    description: 'Manages luxury retail store sales quotas, visual merchandising, VIP clienteling, and store staff.',
    keywords: ['retail manager', 'store manager', 'boutique', 'luxury retail', 'clienteling'],
  },

  // ==========================================
  // 14. Creative Arts, Media & Design
  // ==========================================
  {
    id: 'creative-director',
    ssocCode: '21662',
    title: 'Creative Director / Head of Design',
    category: 'Creative & Media',
    industryId: 'arts_media',
    description: 'Leads advertising campaign concepts, visual brand storytelling, agency creative pitches, and art direction.',
    keywords: ['creative director', 'art director', 'advertising', 'branding', 'design lead'],
  },
  {
    id: 'video-producer',
    ssocCode: '26541',
    title: 'Video Producer / Motion Graphics Editor',
    category: 'Creative & Media',
    industryId: 'arts_media',
    description: 'Produces digital video commercials, post-production editing, motion graphics animations, and sound mixing.',
    keywords: ['video producer', 'video editor', 'motion graphics', 'premiere pro', 'after effects', 'cinematographer'],
  },

  // ==========================================
  // 15. Public Sector, Non-Profit & Social Services
  // ==========================================
  {
    id: 'policy-analyst',
    ssocCode: '24221',
    title: 'Public Policy Analyst / Civil Service Officer',
    category: 'Public Administration',
    industryId: 'public_admin',
    description: 'Conducts policy research, statutory regulatory reviews, public stakeholder engagement, and impact assessments.',
    keywords: ['policy analyst', 'civil service', 'ministry officer', 'statutory board', 'public administration'],
  },
  {
    id: 'social-worker',
    ssocCode: '26351',
    title: 'Medical Social Worker / Registered Social Worker',
    category: 'Public Administration',
    industryId: 'healthcare',
    description: 'Provides family casework, psychosocial counseling, crisis intervention, and community welfare aid.',
    keywords: ['social worker', 'msw', 'counselor', 'family service', 'community welfare'],
  }
];

export const AGE_BANDS: AgeBand[] = [
  '<25',
  '25–29',
  '30–34',
  '35–39',
  '40–44',
  '45–49',
  '50–54',
  '55+',
];

/**
 * IRAS Resident Individual Income Tax Brackets (Year of Assessment 2026/2027)
 */
export interface IrasTaxBand {
  min: number;
  max: number | null; // null for top open band
  rate: number;
  baseTax: number;
}

export const IRAS_TAX_BANDS: IrasTaxBand[] = [
  { min: 0, max: 20000, rate: 0.00, baseTax: 0 },
  { min: 20000, max: 30000, rate: 0.02, baseTax: 0 },
  { min: 30000, max: 40000, rate: 0.035, baseTax: 200 },
  { min: 40000, max: 80000, rate: 0.07, baseTax: 550 },
  { min: 80000, max: 120000, rate: 0.115, baseTax: 3350 },
  { min: 120000, max: 160000, rate: 0.15, baseTax: 7950 },
  { min: 160000, max: 200000, rate: 0.18, baseTax: 13950 },
  { min: 200000, max: 240000, rate: 0.19, baseTax: 21150 },
  { min: 240000, max: 280000, rate: 0.195, baseTax: 28750 },
  { min: 280000, max: 320000, rate: 0.20, baseTax: 36550 },
  { min: 320000, max: 500000, rate: 0.22, baseTax: 44550 },
  { min: 500000, max: 1000000, rate: 0.23, baseTax: 84150 },
  { min: 1000000, max: null, rate: 0.24, baseTax: 199150 },
];

/**
 * 2026 CPF Rates & Ceilings
 * Ordinary Wage Ceiling: S$8,000 / month ($96,000 / year)
 */
export const CPF_2026_OW_CEILING_MONTHLY = 8000;
export const CPF_2026_OW_CEILING_ANNUAL = 96000;

export interface CpfRateBand {
  minAge: number;
  maxAge: number;
  employeeRate: number;
  employerRate: number;
  totalRate: number;
}

export const CPF_RATE_BANDS: CpfRateBand[] = [
  { minAge: 0, maxAge: 55, employeeRate: 0.20, employerRate: 0.17, totalRate: 0.37 },
  { minAge: 56, maxAge: 60, employeeRate: 0.18, employerRate: 0.16, totalRate: 0.34 },
  { minAge: 61, maxAge: 65, employeeRate: 0.125, employerRate: 0.125, totalRate: 0.25 },
  { minAge: 66, maxAge: 70, employeeRate: 0.075, employerRate: 0.09, totalRate: 0.165 },
  { minAge: 71, maxAge: 120, employeeRate: 0.05, employerRate: 0.075, totalRate: 0.125 },
];

/**
 * Singapore Personal Income Tax Overall Relief Cap
 */
export const IRAS_PERSONAL_RELIEF_CAP = 80000;

/**
 * Monetary Authority of Singapore (MAS) / MTI Baseline Forecast CPI Inflation
 */
export const MAS_FORECAST_DEFAULT_INFLATION_RATE = 0.015; // 1.5%

/**
 * Singapore GST Rate (effective 2024-2026+)
 */
export const SG_GST_RATE = 0.09;
