import { Slide } from '../types';

export const slidesData: Slide[] = [
  {
    id: 'slide-1',
    slideNumber: 1,
    category: 'Overview',
    title: 'Transforming Higher Secondary School Governance',
    subtitle: 'Integrated HRMS & School Management System (SMS) Executive Portfolio Pitch',
    iconName: 'GraduationCap',
    content: {
      heading: 'Unified Digital Infrastructure for Modern Higher Secondary Institutions',
      description: 'An end-to-end Enterprise Solution combining Human Resource Management (HRMS) and Student Operations (SMS) tailored specifically for Class 11-12 Higher Secondary Institutions.',
      bullets: [
        'Complete HR lifecycle: Onboarding to Exit, Automated Payroll, and Tax Compliance.',
        'Seamless Student Journey: Online Admissions, Stream Allocation, Fee Engines, and Exam Analytics.',
        'Unified Data Bridge: Automatic linking of teacher schedules, payroll expense ledgers, and student fee revenues.',
        'Designed with executive Blue & Orange presentation aesthetics for institutional board review.'
      ],
      metrics: [
        { label: 'Administrative Efficiency', value: '+65%', badge: 'Proven ROI' },
        { label: 'Payroll Processing Time', value: '10 Mins', badge: '100% Automated' },
        { label: 'Parent Engagement Rate', value: '98.4%', badge: 'Via Mobile App' },
        { label: 'Compliance Accuracy', value: '100%', badge: 'Tax & CBSE/State' }
      ]
    },
    speakerNotes: {
      talkTrack: "Good morning respected Chairman, Principal, and Management Board. As Sales Manager, I am thrilled to present our Unified Higher Secondary School Enterprise Platform. Higher secondary institutions face dual complexity: managing specialized faculty across Science, Commerce, and Arts streams while operating high-volume student fee structures, board exams, and regulatory tax compliance. Today we show you how uniting HRMS and SMS transforms your administrative operational stack.",
      painPointSolved: "Eliminates fragmented software silos where staff payroll is disconnected from timetable allocation and student fee collection is separated from school accounting.",
      salesTip: "Emphasize that this is not two separate tools glued together, but a single database architecture built specifically for K-12 and Higher Secondary Boards.",
      expectedQuestions: [
        { q: "Is this platform cloud-hosted or on-premise?", a: "It is a secure, cloud-native SaaS platform with offline biometric sync capabilities, zero server maintenance costs, and enterprise-grade encryption." }
      ]
    }
  },
  {
    id: 'slide-2',
    slideNumber: 2,
    category: 'HRMS',
    title: 'HRMS: Digital Onboarding & Staff Lifecycle',
    subtitle: 'Streamlining Faculty Acquisition, Verification & Smart ID Assignment',
    iconName: 'UserPlus',
    content: {
      heading: 'Paperless Faculty & Non-Teaching Staff Onboarding',
      description: 'Accelerate teacher acquisition and staff management with standardized digital document submission, automated background check workflows, and instant ID card generation.',
      bullets: [
        'Digital Self-Service Portal: New teachers upload academic degrees, B.Ed certificates, and ID proofs before Day 1.',
        'Multi-Level Verification Workflow: Department Head -> HR Manager -> Principal approval pipeline.',
        'Automatic Biometric & RFID Mapping: Instant staff ID generation linked to access control and attendance terminals.',
        'Stream & Subject Mapping: Assign faculty directly to Science, Commerce, or Arts departments upon hiring.'
      ],
      metrics: [
        { label: 'Paperless Onboarding', value: '100%', badge: 'Zero Physical Forms' },
        { label: 'Time-to-Onboard', value: '2 Days', badge: 'Down from 14 Days' },
        { label: 'Document Security', value: '256-Bit', badge: 'Encrypted Vault' }
      ],
      table: {
        headers: ['Onboarding Stage', 'Manual Process Time', 'Our HRMS Platform', 'Key Automation'],
        rows: [
          ['Document Verification', '5 - 7 Days', '30 Minutes', 'AI OCR & Govt ID Check'],
          ['Department Allocation', '2 Days', 'Instant', 'Auto-sync with Subject Timetable'],
          ['Bank & Tax Setup', '3 Days', 'Self-Service', 'Direct IFSC & PAN Validation'],
          ['Biometric Enrollment', '1 Day', '5 Minutes', 'Auto-pushed to Device Fleet']
        ]
      }
    },
    speakerNotes: {
      talkTrack: "Faculty recruitment in Higher Secondary schools is critical — especially hiring experienced physics, chemistry, mathematics, or accountancy educators. Our HRMS onboarding workflow ensures that from the moment an offer letter is accepted, the candidate completes digital verification, uploads certifications, and receives their staff ID automatically without HR chasing paper files.",
      painPointSolved: "Lost faculty credentials, delayed start dates, and tedious manual paperwork during peak hiring season before the academic session starts.",
      salesTip: "Highlight the OCR verification for B.Ed degrees and teacher accreditation documents to show institutional compliance readiness.",
      expectedQuestions: [
        { q: "Can we customize the onboarding checklist for guest lecturers or visiting faculty?", a: "Yes! You can define distinct onboarding templates for permanent PGT/TGT teachers, contract lab assistants, and visiting guest speakers." }
      ]
    }
  },
  {
    id: 'slide-3',
    slideNumber: 3,
    category: 'HRMS',
    title: 'HRMS: Automated Payroll & Salary Calculation',
    subtitle: 'Attendance-Linked Salary Engine with Scale Grades & Dynamic Allowances',
    iconName: 'Calculator',
    interactiveDemoId: 'hrms-salary',
    content: {
      heading: 'Precision Payroll Built for Higher Secondary Scale Structures',
      description: 'Process hundreds of staff salaries in minutes with accurate attendance linking, grade pay scales, leave proration, and multi-allowance computation.',
      bullets: [
        'Dynamic Salary Formula Engine: Base Pay + HRA + DA + Special Duty Allowance (e.g., Board Exam Invigilation) - Deductions.',
        'Biometric Attendance Integration: Automatically prorate salary for unpaid leaves, late marks, and half-days.',
        'One-Click Salary Slips: Automated WhatsApp & Email distribution of digitized, password-protected pay slips.',
        'Direct Bank Direct Debit (NEFT/RTGS): Generate standardized bank disbursement text/CSV files for bulk payouts.'
      ],
      metrics: [
        { label: 'Payroll Processing Speed', value: '< 10 Mins', badge: 'For 250+ Staff' },
        { label: 'Salary Calculation Accuracy', value: '100%', badge: 'Zero Formula Errors' },
        { label: 'Payslip Delivery', value: 'Instant', badge: 'PDF via Email/App' }
      ]
    },
    speakerNotes: {
      talkTrack: "Let us look at Payroll. In schools, teachers often have complex pay structures — basic pay according to pay commission grades, House Rent Allowance (HRA), Dearness Allowance (DA), lab supervision perks, and exam evaluation honorariums. Our automated calculator handles all these parameters seamlessly with one click.",
      painPointSolved: "Manual Excel spreadsheet payroll calculations prone to formula corruption, delayed salary disbursals, and disgruntled staff.",
      salesTip: "Click the 'Try Interactive Salary Calculator' button directly on this slide during the presentation to demonstrate live calculations to the Finance Director!",
      expectedQuestions: [
        { q: "Does the system support different pay scales for Senior Secondary vs Junior Secondary teachers?", a: "Absolutely. Unlimited grade levels, custom allowance rules, and variable invigilation pay codes can be configured per designation." }
      ]
    }
  },
  {
    id: 'slide-4',
    slideNumber: 4,
    category: 'HRMS',
    title: 'HRMS: Taxation & Statutory Compliance',
    subtitle: 'Automated TDS Slabs, Income Tax Declarations & Form 16 Generation',
    iconName: 'ReceiptPercent',
    content: {
      heading: 'Hassle-Free Tax Deductions (TDS) & Government Compliance',
      description: 'Stay 100% compliant with evolving tax regulations, dual tax regimes, EPF, ESI, and Professional Tax calculations without hiring external auditors.',
      bullets: [
        'Dual Regime Optimizer: Automatic comparative tax calculation (Old Tax Regime vs. New Tax Regime 115BAC) to guide staff.',
        'Investment Declaration Portal: Teachers submit 80C, 80D, HRA rent receipts, and home loan proofs online with approval tracking.',
        'Automated TDS Monthly Deductions: System calculates projected annual tax and deducts monthly TDS smoothly.',
        'One-Click Form 16 Part A & B: Batch generate and digitally sign Form 16 certificates at financial year-end.'
      ],
      metrics: [
        { label: 'Compliance Readiness', value: '100%', badge: 'Statutory Compliant' },
        { label: 'Audit Preparation Time', value: 'Zero', badge: 'Real-time Reports' },
        { label: 'Tax Declaration Errors', value: '0%', badge: 'Validation Rules' }
      ],
      table: {
        headers: ['Tax Component', 'System Handling', 'Staff Benefit', 'School Finance Impact'],
        rows: [
          ['TDS Calculation', 'Automated monthly proration', 'No end-of-year tax shock', 'Zero penalty for under-deduction'],
          ['Tax Declaration Proofs', 'Digital upload & HR audit', 'Easy mobile submission', 'Audit trail for IT department'],
          ['EPF / ESI Filing', 'ECR file export standard', 'Transparent pension log', 'Instant PF portal upload'],
          ['Form 16 Generation', 'Mass PDF export with signature', 'Instant download on portal', 'Saves 30+ auditor hours']
        ]
      }
    },
    speakerNotes: {
      talkTrack: "Tax compliance is a huge headache for school accounts teams every February and March. Our HRMS includes an intelligent Tax Engine. Faculty members can compare the Old Regime versus the New Regime on their portal, upload 80C investment proofs, and download Form 16 directly. This saves your accounts department weeks of manual calculation.",
      painPointSolved: "Panicked year-end tax calculations, erroneous TDS deductions, and time-consuming manual Form 16 distribution.",
      salesTip: "Point out the automatic generation of ECR files for Provident Fund portal uploading.",
      expectedQuestions: [
        { q: "How are mid-year tax regime changes handled?", a: "Staff can update investment declarations up to the cutoff date, and the system automatically recalculates remaining monthly TDS installments." }
      ]
    }
  },
  {
    id: 'slide-5',
    slideNumber: 5,
    category: 'HRMS',
    title: 'HRMS: Asset Management & Offboarding / Exit',
    subtitle: 'Institutional Asset Allocation, Ledger Accounts & No-Dues Clearance',
    iconName: 'Briefcase',
    content: {
      heading: 'Complete Control Over School Assets & Smooth Employee Exits',
      description: 'Track high-value school assets like science lab instruments, laptops, smartboards, and sports equipment while executing systematic offboarding.',
      bullets: [
        'Asset Allocation Registry: Tag smartboards, lab kits, laptops, keys, and uniforms to specific faculty members.',
        'Depreciation & Maintenance Tracking: Schedule preventive maintenance for physics/chemistry lab gear and IT hardware.',
        'Digital No-Dues Exit Clearance: Multi-department approval pipeline (Library, Science Labs, IT, Sports, Accounts, Principal).',
        'Gratuity & Final Settlement: Auto-calculate leave encashment, gratuity eligibility, relieving letter, and experience certificate.'
      ],
      metrics: [
        { label: 'Asset Recoverability', value: '100%', badge: 'Zero Lost Hardware' },
        { label: 'Exit Settlement Speed', value: '24 Hours', badge: 'Full Clearance' },
        { label: 'Depreciation Accuracy', value: '100%', badge: 'Fixed Asset Ledger' }
      ]
    },
    speakerNotes: {
      talkTrack: "Higher Secondary schools possess expensive infrastructure — computer labs, physics apparatus, projector equipment, and library books. Our Asset module maps every item to responsible staff. When a teacher leaves or resigns, our Offboarding module enforces a 6-tier 'No Dues' clearance before generating their relieving certificate and final settlement.",
      painPointSolved: "Unreturned school assets, uncollected lab keys or library books when faculty members depart, and delayed exit settlements.",
      salesTip: "Show how the accounts ledger automatically posts final settlement figures to the school accounting ledger.",
      expectedQuestions: [
        { q: "Can we print Experience Certificates and Relieving Letters directly from the platform?", a: "Yes! Customizable letterhead templates allow one-click generation of experience letters, relieving orders, and conduct certificates." }
      ]
    }
  },
  {
    id: 'slide-6',
    slideNumber: 6,
    category: 'SMS',
    title: 'SMS: Student Registration & Stream Admission',
    subtitle: 'Digital Enquiries, Merit Lists, Stream Selection (Science, Commerce, Arts)',
    iconName: 'UserCheck',
    content: {
      heading: 'Next-Gen Admissions Engine for Higher Secondary Aspirants',
      description: 'Manage high-volume Class 11 & 12 admissions, stream selection, cut-off merit criteria, and automated document verification.',
      bullets: [
        'Online Prospectus & Application Portal: Custom branded application forms with online registration fee collection.',
        'Higher Secondary Stream Allocation: Intelligent rule engine for Science (MPC/BiPC), Commerce (Accounts/Maths), and Arts streams based on Class 10 scores.',
        'Merit List & Quota Engine: Auto-generate cutoff lists, category quotas (RTE/Management/Merit), and waitlists.',
        'Roll Number & Section Auto-Assignment: Balance section strength and language electives automatically.'
      ],
      metrics: [
        { label: 'Admissions Efficiency', value: '3x Faster', badge: 'High Volume' },
        { label: 'Data Entry Errors', value: 'Zero', badge: 'Student Direct Input' },
        { label: 'Registration Conversion', value: '+42%', badge: 'Mobile Ready' }
      ],
      table: {
        headers: ['Stream Option', 'Core Subjects', 'Elective Options', 'Lab / Facility Allocation'],
        rows: [
          ['Science (PCM/PCB)', 'Physics, Chemistry, Math/Bio', 'Computer Science / PE', 'Physics, Chem & CS Labs'],
          ['Commerce', 'Accountancy, Business, Eco', 'Maths / Informatics Practice', 'Computer Lab & Tally Sim'],
          ['Humanities / Arts', 'History, Political Sci, Psych', 'Sociology / Fine Arts', 'Psychology & Media Lab']
        ]
      }
    },
    speakerNotes: {
      talkTrack: "Transitioning into Class 11 is a crucial milestone for students and parents. Thousands of applicants compete for limited seats in Science, Commerce, and Arts streams. Our SMS module handles online registration, evaluates Class 10 marks against your cut-off criteria, publishes merit lists, and admits students with zero administrative friction.",
      painPointSolved: "Long physical queues during admission season, manual mark aggregation errors, and chaotic stream allotment.",
      salesTip: "Point out the stream allocation rule builder — the school can set cutoffs like 'Minimum 85% in Science/Math for PCM stream'.",
      expectedQuestions: [
        { q: "Can parents pay the registration fee online during application?", a: "Yes, integrated payment gateways (UPI, Cards, NetBanking) collect registration fees instantly with auto-generated digital receipts." }
      ]
    }
  },
  {
    id: 'slide-7',
    slideNumber: 7,
    category: 'SMS',
    title: 'SMS: Flexible Fees Calculation & Payment Hub',
    subtitle: 'Stream-based Tuition, Lab Fees, Transport Routes, Term Installments',
    iconName: 'CreditCard',
    interactiveDemoId: 'sms-fees',
    content: {
      heading: 'Automated Fee Engine for Complex Higher Secondary Structures',
      description: 'Configure multi-tier fee plans, lab charges, transport distance matrix, scholarship discounts, and automated late fee rules.',
      bullets: [
        'Dynamic Stream Fee Components: Differential pricing for Science (with Lab fees) vs Commerce/Arts.',
        'Term & Installment Scheduler: Flexible 2-term, 4-quarter, or 10-monthly installment breakdown with reminder triggers.',
        'Automated Concessions & Scholarships: Merit discounts, sibling concessions, and staff children fee waivers.',
        'Instant Reconciliation & Automated Receipts: Instant SMS/WhatsApp receipt delivery upon payment completion.'
      ],
      metrics: [
        { label: 'On-Time Fee Collection', value: '94%', badge: 'Up from 68%' },
        { label: 'Counter Queue Time', value: 'Reduced 85%', badge: 'Digital Payments' },
        { label: 'Defaulter Recovery', value: '2x Faster', badge: 'Auto Reminders' }
      ]
    },
    speakerNotes: {
      talkTrack: "Fee calculation in Higher Secondary is dynamic — a Class 11 Science student with Computer Science lab and Bus Route 4 has a completely different fee structure than a Class 12 Humanities day scholar. Let us try the interactive Fee Calculator on screen right now to see how instantaneous and clear fee calculation becomes.",
      painPointSolved: "Manual receipt book writing, human calculation mistakes on lab/bus fees, and tedious reconciliation with bank statements.",
      salesTip: "Demo the interactive fee breakdown tool live to demonstrate how parents can select optional fees like hostel or bus transport.",
      expectedQuestions: [
        { q: "How are late payment fines handled?", a: "You can set grace periods (e.g., 10 days) after which a daily or flat late fee is automatically appended to the student balance." }
      ]
    }
  },
  {
    id: 'slide-8',
    slideNumber: 8,
    category: 'SMS',
    title: 'SMS: Exam & Result Management',
    subtitle: 'Board Exam Alignment, Grading Scales, Report Cards & Topper Analytics',
    iconName: 'FileSpreadsheet',
    interactiveDemoId: 'sms-exam',
    content: {
      heading: 'Comprehensive Evaluation & Report Card Generation',
      description: 'Manage Unit Tests, Term Midterms, Pre-Board Examinations, and Practical/Theory mark splits with CBSE/ICSE/State Board compliance.',
      bullets: [
        'Theory & Practical Split Marks: Dedicated entry columns for 70/30 or 80/20 theory and practical exam formats.',
        'Teacher Marksheet Entry Portal: Secure web portal for subject teachers to enter marks with validation guards.',
        'CBSE/State Board Report Cards: Professional 1-click PDF report card printing with school logo, principal signature, and grades.',
        'Class & Stream Performance Analytics: Identify top performers, subject-wise weakness trends, and pass/fail distribution.'
      ],
      metrics: [
        { label: 'Report Card Prep Time', value: '1 Hour', badge: 'Down from 2 Weeks' },
        { label: 'Grading Calculation', value: '100% Error-Free', badge: 'Auto GPA / SGP' },
        { label: 'Result Publishing', value: '1-Click', badge: 'Parent Portal' }
      ]
    },
    speakerNotes: {
      talkTrack: "Class 11 and 12 results carry immense weight for college entrance exams and board achievements. Our Exam Module manages practical marks, theory papers, grace mark allocations, and percentile ranks. Teachers enter marks securely, and the system compiles elegant report cards in seconds.",
      painPointSolved: "Late night report card entry, manual percentage calculation errors, and physical report card printing bottlenecks.",
      salesTip: "Show the subject teacher entry portal where teachers can only view and edit their assigned subject marks.",
      expectedQuestions: [
        { q: "Can we analyze subject-wise pass percentages across multiple sections?", a: "Yes, interactive dashboards highlight section comparisons, subject averages, and students needing academic intervention." }
      ]
    }
  },
  {
    id: 'slide-9',
    slideNumber: 9,
    category: 'SMS',
    title: 'SMS: Parent Portal & Mobile App',
    subtitle: 'Real-Time Academic Updates, Mobile Fee Payment & Instant Circulars',
    iconName: 'Smartphone',
    interactiveDemoId: 'sms-parent',
    content: {
      heading: 'Direct 24/7 Digital Bridge Between School & Parents',
      description: 'Empower parents with instant access to attendance, exam marks, fee dues, homework, bus tracking, and direct teacher messaging.',
      bullets: [
        'Real-Time Biometric Attendance Alerts: Push notification sent to parent mobile when student enters school gate.',
        'Instant Online Fee Payment: 1-Tap payment via UPI, Credit/Debit cards, or NetBanking inside the mobile app.',
        'Digital Noticeboard & Circulars: Emergency announcements, exam timetables, and event photos published instantly.',
        'Direct Parent-Teacher Communication: Controlled, recorded communication channel between parents and Class Teachers.'
      ],
      metrics: [
        { label: 'App Rating', value: '4.8 / 5', badge: 'iOS & Android' },
        { label: 'Parent Engagement', value: '98.5%', badge: 'Daily Active Users' },
        { label: 'SMS Cost Reduction', value: '80%', badge: 'Via Push Alerts' }
      ]
    },
    speakerNotes: {
      talkTrack: "Modern parents expect transparency and real-time updates on their smartphone. Our custom Parent App provides instant attendance alerts, fee reminders, digital report card downloads, and school circulars. It dramatically improves parent satisfaction and builds school brand prestige.",
      painPointSolved: "Lost paper circulars, uncommunicated student absences, and friction in parent-teacher communication.",
      salesTip: "Interactive demo available: Click to view the simulated smartphone screen showing real-time parent notifications!",
      expectedQuestions: [
        { q: "Can parents view multiple siblings under a single app login?", a: "Yes! Single sign-on allows parents with two or more children in the school to switch student profiles effortlessly." }
      ]
    }
  },
  {
    id: 'slide-10',
    slideNumber: 10,
    category: 'Integration',
    title: 'Unified Architecture: HRMS + SMS Integration',
    subtitle: 'The Power of One Connected Engine — Uniting Faculty, Finance & Students',
    iconName: 'Workflow',
    interactiveDemoId: 'integration-flow',
    content: {
      heading: 'Eliminating Operational Silos for Higher Secondary Excellence',
      description: 'Where traditional schools run isolated tools, our integrated suite shares live data across human resources, timetables, fee accounts, and assets.',
      bullets: [
        'Teacher Allocation to Class Timetable: HRMS faculty profiles drive SMS subject schedules and substitution management.',
        'Staff Child Fee Concession to Payroll Sync: Fee waivers for staff children automatically factor into HRMS tax & payroll ledgers.',
        'Unified Financial Dashboard: Real-time alignment between Student Fee Revenue (SMS) and Staff Salary Expense (HRMS).',
        'Integrated Asset & Lab Management: Science lab equipment assigned to teachers in HRMS linked to SMS practical exam rosters.'
      ],
      metrics: [
        { label: 'Data Duplication', value: '0%', badge: 'Single Master Database' },
        { label: 'Cross-Dept Sync Speed', value: 'Real-time', badge: 'Instant Updates' },
        { label: 'Admin Cost Savings', value: '35%', badge: 'Annual Reduction' }
      ]
    },
    speakerNotes: {
      talkTrack: "Here is our core competitive advantage: The Integration Bridge between HRMS and SMS. When a Physics teacher takes leave in HRMS, SMS automatically alerts the Academic Coordinator to assign a substitute teacher for Class 12 Science. When a staff member gets a fee discount for their child, HRMS and SMS reconcile the ledger instantly. That is true enterprise intelligence.",
      painPointSolved: "Manual re-entry of data across disparate tools, accounting mismatches between fee income and payroll outflow, and uncoordinated staff absences.",
      salesTip: "Click the interactive integration nodes on the diagram below to show live data-flow simulation between departments!",
      expectedQuestions: [
        { q: "Is role-based security maintained between HRMS and SMS data?", a: "Strictly! Subject teachers cannot see payroll data, and accounts officers cannot alter student marks without academic approval." }
      ]
    }
  },
  {
    id: 'slide-11',
    slideNumber: 11,
    category: 'ROI & Pricing',
    title: 'School Board ROI & Financial Cost Savings',
    subtitle: 'Quantifiable Returns, Paperless Efficiency & Administrative Time Reclaimed',
    iconName: 'TrendingUp',
    interactiveDemoId: 'roi-calculator',
    content: {
      heading: 'Compelling Financial & Operational Returns for Management',
      description: 'Calculate the concrete economic impact of replacing manual processes and legacy software with our unified HRMS + SMS suite.',
      bullets: [
        'Paper & Printing Cost Elimination: Save over 150,000 pages of paper annually across admissions, fee receipts, and report cards.',
        'Staff Hours Reclaimed: Save 1,200+ administrative hours per year previously spent on manual data entry and reconciliation.',
        'Accelerated Fee Cashflow: Achieve 94% on-time fee recovery with automated payment gateways and reminder triggers.',
        'Zero IT Infrastructure Overhead: Eliminates local server purchases, dedicated IT staff maintenance, and manual database backups.'
      ],
      metrics: [
        { label: 'Average Payback Period', value: '4 Months', badge: 'Rapid ROI' },
        { label: 'Annual Admin Savings', value: '$24,500+', badge: 'For 1,000 Students' },
        { label: 'Paper Savings', value: '150k Sheets', badge: 'Eco-Friendly' }
      ]
    },
    speakerNotes: {
      talkTrack: "To our esteemed Treasurer and Finance Board members: This software is not an expense — it is an investment with a 4-month payback period. By automating fee collection reminders, eliminating printing costs, and reclaiming staff hours, your institution saves tens of thousands of dollars every year while improving school reputation.",
      painPointSolved: "High operational expenses, uncalculated administrative waste, and delayed fee realizations.",
      salesTip: "Use the custom ROI calculator on this slide to input the exact student and staff count of the prospect school during the sales pitch!",
      expectedQuestions: [
        { q: "What is the implementation timeline and training support?", a: "Full deployment takes just 2 to 3 weeks, including historic data migration, biometric integration, and hands-on staff training." }
      ]
    }
  },
  {
    id: 'slide-12',
    slideNumber: 12,
    category: 'Closing',
    title: 'Next Steps & Implementation Strategy',
    subtitle: 'Smooth 3-Phase Onboarding, Data Migration & Executive Commitment',
    iconName: 'ShieldCheck',
    content: {
      heading: 'Partnering for Higher Secondary Operational Excellence',
      description: 'We ensure zero disruption to your active academic calendar with our proven implementation methodology and 24/7 priority support.',
      bullets: [
        'Phase 1 (Week 1): Data Migration & Customization — Import existing staff & student records, configure fee templates.',
        'Phase 2 (Week 2): Hardware & Biometric Sync — Connect gate terminals, setup payment gateways, deploy Parent App.',
        'Phase 3 (Week 3): Staff Training & Go-Live — Role-based training for teachers, accounts, admin, and management.',
        'Dedicated Success Manager: Named Account Executive and 99.9% Uptime Service Level Agreement (SLA).'
      ],
      metrics: [
        { label: 'System Uptime SLA', value: '99.9%', badge: 'Guaranteed' },
        { label: 'Data Security', value: 'ISO 27001', badge: 'Certified Cloud' },
        { label: 'Support Response', value: '< 15 Mins', badge: 'Priority SLA' }
      ],
      table: {
        headers: ['Implementation Milestone', 'Timeline', 'Deliverables', 'School Stakeholder'],
        rows: [
          ['Requirement Mapping & Data Scrub', 'Days 1 - 3', 'Master database template setup', 'IT Head & Principal'],
          ['HRMS & SMS Configuration', 'Days 4 - 8', 'Payroll rules, fee plans, stream allocation', 'Accounts & Admissions'],
          ['Integration & Biometric Testing', 'Days 9 - 14', 'Gate sync, payment gateway live test', 'Admin Manager'],
          ['Staff Training & Go-Live', 'Days 15 - 21', 'Hands-on workshops & Mobile app release', 'All Faculty & Parents']
        ]
      }
    },
    speakerNotes: {
      talkTrack: "Thank you for your time today. We invite the Chairman, Principal, and Board to approve Phase 1 implementation. Our dedicated onboarding engineering team handles all historic data migration from your current spreadsheets or legacy systems so your staff experiences zero stress. Let us bring your Higher Secondary school into the digital future.",
      painPointSolved: "Fear of migration downtime, complex software adoption curve, and inadequate vendor support.",
      salesTip: "Offer a pilot trial or immediate demo sandbox credential access to the Principal and Financial Trustee.",
      expectedQuestions: [
        { q: "What hardware is required for staff biometrics and student gate entry?", a: "Our software integrates out-of-the-box with standard ZK-Teco, Essl, Hikvision biometric devices, or smartphones with QR/RFID scanners." }
      ]
    }
  }
];
