export interface Slide {
  id: string;
  slideNumber: number;
  category: 'Overview' | 'HRMS' | 'SMS' | 'Integration' | 'ROI & Pricing' | 'Closing';
  title: string;
  subtitle: string;
  iconName: string;
  content: {
    heading: string;
    description: string;
    bullets: string[];
    metrics?: { label: string; value: string; badge?: string }[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  };
  interactiveDemoId?: 'hrms-salary' | 'hrms-onboarding' | 'sms-fees' | 'sms-exam' | 'sms-parent' | 'integration-flow' | 'roi-calculator';
  speakerNotes: {
    talkTrack: string;
    painPointSolved: string;
    salesTip: string;
    expectedQuestions: { q: string; a: string }[];
  };
}

export interface SchoolConfig {
  schoolName: string;
  presenterName: string;
  presenterRole: string;
  studentCount: number;
  staffCount: number;
  currency: string;
  academicYear: string;
  boardType: string; // e.g. CBSE, ICSE, State Board, IB
}

export interface SalaryBreakdown {
  basePay: number;
  hra: number;
  da: number;
  specialAllowance: number;
  grossPay: number;
  epfDeduction: number;
  tdsTax: number;
  professionalTax: number;
  netSalary: number;
}

export interface StudentFeeStructure {
  stream: 'Science' | 'Commerce' | 'Arts';
  tuitionFee: number;
  labFee: number;
  developmentFee: number;
  transportFee: number;
  hostelFee: number;
  scholarshipDiscount: number;
  totalAnnualFee: number;
  termInstallment: number;
}
