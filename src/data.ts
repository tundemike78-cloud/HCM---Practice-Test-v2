import { BookOpen, Layout, GraduationCap, MessageSquare, ClipboardList, Bookmark, BarChart3, Layers, Shield, Settings, FileSpreadsheet, Zap, Users, Briefcase } from 'lucide-react';

export interface Module {
  id: string;
  title: string;
  icon: any;
  summary: string;
  useCase: string;
  example: string;
  commonMistakes: string[];
  interviewTips: string[];
  quiz: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
}

export interface RolePrep {
  id: string;
  role: string;
  overview: string;
  knowledgeAreas: string[];
  questions: {
    question: string;
    answer: string;
    type: 'standard' | 'scenario';
  }[];
  consultingTips: string[];
}

export interface Flashcard {
  question: string;
  answer: string;
}

export const MODULES: Module[] = [
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    icon: Layers,
    summary: 'Workday is a cloud-based ERP. Unlike legacy systems, it uses an "Object-Oriented" model. Everything is an object (Worker, Organization, Position) and these objects have relationships.',
    useCase: 'Understanding how data flows. When you hire a worker, you aren\'t just adding a row in a table; you are creating a Worker object and linking it to an Org object.',
    example: 'A "Worker" object has attributes like Name, ID, and Hire Date, and links to a "Supervisory Organization" object.',
    commonMistakes: [
      'Thinking in terms of database tables instead of objects.',
      'Confusing "Effective Dating" with "Entry Dating".'
    ],
    interviewTips: [
      'Explain "Single Version of Truth" - everyone sees the same data at the same time.',
      'Mention that Workday is "Unified" - HR, Payroll, and Finance are in one system.'
    ],
    quiz: [
      {
        question: 'What does "Object-Oriented" mean in Workday?',
        options: [
          'It uses traditional SQL tables',
          'Data is stored as interconnected objects with attributes and relationships',
          'It only works for physical objects like computers',
          'It is a type of programming language'
        ],
        answer: 1,
        explanation: 'Workday uses an object-oriented data model where entities like Workers and Organizations are objects with properties and links to other objects.'
      }
    ]
  },
  {
    id: 'organizations',
    title: 'Organizations',
    icon: Users,
    summary: 'Supervisory Organizations (Sup Orgs) are the foundation. They define "Who reports to whom". Other org types include Cost Centers, Regions, and Companies.',
    useCase: 'A company wants to track spending by department. You create Cost Centers and link them to workers.',
    example: 'The "Sales Sup Org" is managed by John Doe. All sales reps are members of this org.',
    commonMistakes: [
      'Creating Sup Orgs based on location instead of reporting lines.',
      'Not understanding that workers are "Members" of Sup Orgs, not "Positions".'
    ],
    interviewTips: [
      'Always emphasize that Sup Orgs are for reporting hierarchies.',
      'Know the difference between "Subordinate" and "Superior" orgs.'
    ],
    quiz: [
      {
        question: 'Which organization type is primary for reporting relationships in Workday?',
        options: ['Cost Center', 'Region', 'Supervisory Organization', 'Company'],
        answer: 2,
        explanation: 'Supervisory Organizations define the management hierarchy and reporting lines.'
      }
    ]
  },
  {
    id: 'staffing-models',
    title: 'Staffing Models',
    icon: Layout,
    summary: 'Defines how you hire. Two types: Position Management (strict, one seat per person) and Job Management (flexible, hire as many as needed into a group).',
    useCase: 'A hospital needs exactly 5 Head Nurses (Position Management). A retail store needs "any number" of Cashiers (Job Management).',
    example: 'In Position Management, you must create a position before you can hire. In Job Management, you just hire into the Supervisory Org.',
    commonMistakes: [
      'Trying to use Job Management when you need tight headcount control.',
      'Forgetting that staffing models are set at the Supervisory Org level.'
    ],
    interviewTips: [
      'Be ready to compare the two models. Position = Control. Job = Flexibility.',
      'Mention that you can have different models in different parts of the same company.'
    ],
    quiz: [
      {
        question: 'Where is the Staffing Model defined?',
        options: ['At the Worker level', 'At the Supervisory Organization level', 'At the Tenant level', 'At the Country level'],
        answer: 1,
        explanation: 'Staffing models are configured on each Supervisory Organization.'
      }
    ]
  },
  {
    id: 'jobs-positions',
    title: 'Jobs and Positions',
    icon: Briefcase,
    summary: 'Job Profiles define the "What" (duties, pay grade). Positions are the "Where" (the specific chair in a Sup Org).',
    useCase: 'You have a "Software Engineer" Job Profile. You create 10 "Software Engineer" Positions in the IT department.',
    example: 'Job Profile: Senior Consultant. Position: Senior Consultant - Finance Team (Position ID: P-101).',
    commonMistakes: [
      'Confusing Job Profile with Position.',
      'Thinking a Job Profile can only belong to one Sup Org.'
    ],
    interviewTips: [
      'Explain that Job Profiles are reusable across the whole company.',
      'Positions are specific to a Supervisory Org and a Staffing Model.'
    ],
    quiz: [
      {
        question: 'Can multiple positions share the same Job Profile?',
        options: ['Yes', 'No', 'Only in Job Management', 'Only for Executives'],
        answer: 0,
        explanation: 'Yes, a Job Profile is a generic template used to define the characteristics of many specific positions.'
      }
    ]
  },
  {
    id: 'security',
    title: 'Security',
    icon: Shield,
    summary: 'Workday uses Role-Based Security. You don\'t give permissions to "John"; you give them to the "HR Partner" role, and John is assigned that role.',
    useCase: 'Ensuring only Payroll Partners can see bank details.',
    example: 'The "Manager" role is a "Constrained" role—they can only see data for their own direct reports.',
    commonMistakes: [
      'Giving too many permissions to a single user.',
      'Not understanding the difference between "User-Based" (Global) and "Role-Based" (Contextual) security.'
    ],
    interviewTips: [
      'Explain "Security Groups" and "Security Policies".',
      'Mention "Domain Security Policies" (Who can see/do what) vs "Business Process Security Policies" (Who can approve what).'
    ],
    quiz: [
      {
        question: 'What is a "Constrained" security group?',
        options: [
          'A group with limited features',
          'A group where access is limited to a specific organization/context',
          'A group that cannot be edited',
          'A group for temporary workers'
        ],
        answer: 1,
        explanation: 'Constrained security groups limit the user\'s access to a specific population (e.g., a Manager only seeing their own team).'
      }
    ]
  },
  {
    id: 'comp-plans',
    title: 'Comp Plans and Grades',
    icon: FileSpreadsheet,
    summary: 'Compensation is built using "Components": Grades (pay ranges), Plans (Salary, Hourly, Bonus), and Packages (groups of plans).',
    useCase: 'Setting up a new hire with a $100k salary and a 10% annual bonus.',
    example: 'Grade G05 has a range of $80k - $120k. A worker in this grade gets the "Standard Salary Plan".',
    commonMistakes: [
      'Forgetting to link a Compensation Grade to a Job Profile.',
      'Confusing "Base Pay" with "Total Compensation".'
    ],
    interviewTips: [
      'Explain "Compensation Eligibility Rules" - how Workday knows which plan to offer a worker.',
      'Mention "Defaulting" - how the system automatically picks the right grade based on the Job Profile.'
    ],
    quiz: [
      {
        question: 'What determines which workers are eligible for a specific Compensation Plan?',
        options: ['The CEO', 'Eligibility Rules', 'The Worker\'s Age', 'The Hire Date'],
        answer: 1,
        explanation: 'Eligibility Rules use criteria like Location, Job Level, or Management Level to assign comp plans.'
      }
    ]
  },
  {
    id: 'bp-framework',
    title: 'Business Process Framework',
    icon: Settings,
    summary: 'The "Engine" of Workday. It defines the steps (Action, Approval, Checklist) for tasks like Hire, Terminate, or Change Job.',
    useCase: 'When a manager hires someone, the request must go to HR for approval and IT for a checklist.',
    example: 'The "Hire" BP: Step A (Initiate) -> Step B (Approval by HR) -> Step C (Review by Payroll).',
    commonMistakes: [
      'Making a BP too complex with too many approvals.',
      'Not setting up "Security Policies" for the BP, so no one can initiate it.'
    ],
    interviewTips: [
      'Explain "Condition Rules" - e.g., "If Salary > $200k, require CFO approval".',
      'Know the difference between "Completion" and "Approval".'
    ],
    quiz: [
      {
        question: 'What is a "Condition Rule" in a Business Process?',
        options: [
          'A rule that stops the process',
          'Logic that determines if a step should run or be skipped',
          'A rule about office conditions',
          'A way to delete a process'
        ],
        answer: 1,
        explanation: 'Condition rules allow for branching logic, skipping steps if certain criteria aren\'t met.'
      }
    ]
  },
  {
    id: 'staffing-transactions',
    title: 'Staffing Transactions',
    icon: Zap,
    summary: 'The actual actions: Hire, Terminate, Move Workers, Promote. These are all controlled by Business Processes.',
    useCase: 'Promoting a high performer from Junior to Senior Analyst.',
    example: 'Performing a "Change Job" transaction to move a worker from the London office to the New York office.',
    commonMistakes: [
      'Not checking "Position Availability" before trying to hire.',
      'Using "Terminate" when you should have used "End Contingent Worker Contract".'
    ],
    interviewTips: [
      'Explain "Effective Dates" - you can schedule a promotion for next month.',
      'Mention "Rescind" vs "Correct" - how to fix mistakes in transactions.'
    ],
    quiz: [
      {
        question: 'What is the difference between "Correct" and "Rescind"?',
        options: [
          'They are the same',
          'Correct fixes a field; Rescind cancels the whole transaction',
          'Correct is for HR; Rescind is for Managers',
          'Correct is faster'
        ],
        answer: 1,
        explanation: 'Correction modifies a step in a completed process, while Rescind completely reverses the entire event.'
      }
    ]
  },
  {
    id: 'reporting-calc-fields',
    title: 'Reporting and Calc Fields',
    icon: BarChart3,
    summary: 'Custom Reports (Matrix, Advanced, Simple) and Calculated Fields (logic to transform data, like "If/Then" or "Date Difference").',
    useCase: 'Creating a report of all workers hired in the last 30 days with their starting salary.',
    example: 'A Calc Field that calculates "Years of Service" by comparing "Hire Date" to "Today".',
    commonMistakes: [
      'Using the wrong "Data Source" for a report.',
      'Creating too many complex Calc Fields which can slow down the system.'
    ],
    interviewTips: [
      'Explain "Business Object" and "Data Source". Every report starts with these.',
      'Mention "Filter" vs "Prompt".'
    ],
    quiz: [
      {
        question: 'What is the primary "Object" you select when starting a report?',
        options: ['Table', 'Data Source', 'Business Object', 'Column'],
        answer: 2,
        explanation: 'Reports are built on Business Objects (like Worker or Organization).'
      }
    ]
  },
  {
    id: 'eib',
    title: 'EIB (Enterprise Interface Builder)',
    icon: ClipboardList,
    summary: 'The simplest integration tool. Used for bulk uploads (Inbound) or simple data extracts (Outbound) using Excel/XML.',
    useCase: 'Uploading 500 new compensation increases at once using an Excel template.',
    example: 'An Inbound EIB to mass-update employee phone numbers.',
    commonMistakes: [
      'Not validating the Excel template before uploading.',
      'Using EIB for complex logic that requires Studio.'
    ],
    interviewTips: [
      'Explain the three steps of an EIB: Get Data, Transform, Deliver.',
      'Mention that EIBs are great for "one-time" mass updates.'
    ],
    quiz: [
      {
        question: 'Which format is most commonly used for Inbound EIB templates?',
        options: ['PDF', 'Excel', 'JPEG', 'TXT'],
        answer: 1,
        explanation: 'Workday provides Excel templates for Inbound EIBs to make bulk data entry easy.'
      }
    ]
  },
  {
    id: 'core-connectors',
    title: 'Core Connectors',
    icon: Zap,
    summary: 'Pre-built integration templates for common third-party systems (like Benefit providers or Payroll vendors).',
    useCase: 'Sending worker data to an external benefits provider every Friday.',
    example: 'Using "Core Connector: Worker" to track changes in employee data.',
    commonMistakes: [
      'Trying to build a custom integration when a Core Connector already exists.',
      'Not understanding "Change Detection" (only sending data that changed).'
    ],
    interviewTips: [
      'Explain "Change Detection" - it saves time by only processing updates.',
      'Mention "Integration System User" (ISU) for security.'
    ],
    quiz: [
      {
        question: 'What is the main advantage of Core Connectors?',
        options: [
          'They are free',
          'They are pre-built templates that handle complex Workday logic',
          'They don\'t require security',
          'They only work for Excel'
        ],
        answer: 1,
        explanation: 'Core Connectors are "productized" integrations that are maintained by Workday and handle the heavy lifting of data extraction.'
      }
    ]
  },
  {
    id: 'doc-transformation',
    title: 'Document Transformation',
    icon: FileSpreadsheet,
    summary: 'A tool used with Core Connectors to change the format of the output (e.g., changing XML to a specific Flat File format required by a vendor).',
    useCase: 'A payroll vendor needs a CSV file with very specific column headers.',
    example: 'Using XSLT within a Document Transformation to rename XML tags.',
    commonMistakes: [
      'Not testing the transformation with sample data.',
      'Complexity - sometimes it\'s better to use Studio for very heavy transformations.'
    ],
    interviewTips: [
      'Explain that DT is usually the "last step" in a Core Connector integration.',
      'Mention "ETV" (Element Transformation and Validation).'
    ],
    quiz: [
      {
        question: 'What is the purpose of Document Transformation?',
        options: [
          'To hire workers',
          'To change the format/structure of integration output data',
          'To delete reports',
          'To create new Supervisory Orgs'
        ],
        answer: 1,
        explanation: 'Document Transformation (DT) is used to format the raw XML from a connector into the specific format (CSV, Fixed Width, etc.) required by the external system.'
      }
    ]
  }
];

export const ROLES: RolePrep[] = [
  {
    id: 'functional-consultant',
    role: 'Workday HCM Functional Consultant',
    overview: 'The "Architect". You talk to clients, understand their business needs, and configure Workday to match. You bridge the gap between business and technology.',
    knowledgeAreas: [
      'Core HCM Configuration',
      'Business Process Design',
      'Security Modeling',
      'Compensation Setup',
      'Client Workshop Facilitation'
    ],
    questions: [
      {
        question: 'What is a supervisory organization in Workday?',
        answer: 'A supervisory organization is a group of employees who report to one manager. Its purpose is to show the reporting structure in the company. For example, all sales employees can report to a Sales Manager in one org.',
        type: 'standard'
      },
      {
        question: 'Explain the difference between job and position',
        answer: 'A job is a general role, like "HR Analyst." A position is a specific slot for one person. For example, John can hold Position #1001 for the HR Analyst job.',
        type: 'standard'
      },
      {
        question: 'Explain job management vs position management',
        answer: 'Job management allows you to hire people anytime without creating positions. Position management requires you to create and approve a position before hiring. For example, in position management, you must open a position before hiring someone.',
        type: 'standard'
      },
      {
        question: 'What is a business process in Workday?',
        answer: 'A business process is a workflow that controls how tasks happen. Its purpose is to make sure steps and approvals are followed. For example, a hire must go through manager and HR approval.',
        type: 'standard'
      },
      {
        question: 'How do approvals work in Workday?',
        answer: 'Approvals happen as steps inside a business process. Each step goes to the right person for approval. For example, a transfer request goes to a manager first, then HR.',
        type: 'standard'
      },
      {
        question: 'How would you design a hire business process?',
        answer: 'I would add steps like manager approval, HR review, and final approval. The purpose is to make sure hiring is correct and controlled. For example, senior roles may need extra approval.',
        type: 'scenario'
      },
      {
        question: 'What is the role of security in Workday?',
        answer: 'Security controls who can see or change data. Its purpose is to protect sensitive information. For example, only HR can see employee salary.',
        type: 'standard'
      },
      {
        question: 'What is the difference between a security group and a domain?',
        answer: 'A security group is a role, like HR or Manager. A domain is the type of data, like salary or personal data. So, group = who, domain = what.',
        type: 'standard'
      },
      {
        question: 'What are staffing transactions?',
        answer: 'Staffing transactions are actions taken on employees. They include hire, transfer, promotion, and termination. For example, moving an employee to a new department.',
        type: 'standard'
      },
      {
        question: 'What are compensation grades used for?',
        answer: 'Compensation grades define salary ranges. They help keep pay fair and consistent. For example, Grade 5 may have a salary range of $70k–$90k.',
        type: 'standard'
      },
      {
        question: 'How do you gather requirements for a Workday implementation?',
        answer: 'I talk to stakeholders and ask questions about their needs. The purpose is to understand their business process. For example, asking how their current hiring process works.',
        type: 'standard'
      },
      {
        question: 'How do you handle client change requests?',
        answer: 'I review the request and check impact on the system. Then I discuss options and confirm before making changes. For example, adding an extra approval step.',
        type: 'scenario'
      },
      {
        question: 'What is the difference between configuration and customization?',
        answer: 'Configuration uses Workday tools to set up features. Customization means changing the system code, which Workday avoids. So, Workday mainly uses configuration.',
        type: 'standard'
      },
      {
        question: 'What steps would you take during UAT?',
        answer: 'I help users test the system with real scenarios. The purpose is to make sure everything works correctly. For example, testing hire and termination processes.',
        type: 'standard'
      },
      {
        question: 'How do you support go-live?',
        answer: 'I make sure everything is ready before launch. Then I support users and fix issues after go-live. For example, helping users with login or process errors.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Always ask "Why?" before "How?". Understand the business reason for a request.',
      'Focus on "Standard Features" first before suggesting custom workarounds.'
    ]
  },
  {
    id: 'business-analyst',
    role: 'Workday Business Analyst',
    overview: 'The "Translator". You gather requirements, write functional specs, and perform UAT (User Acceptance Testing). You ensure the system meets the users\' needs.',
    knowledgeAreas: [
      'Requirement Gathering',
      'UAT Testing',
      'Process Mapping',
      'Data Analysis',
      'Stakeholder Management'
    ],
    questions: [
      {
        question: 'What is your approach to requirement gathering?',
        answer: 'I meet with stakeholders and ask clear questions. I focus on understanding their needs and processes. For example, how they hire or manage employees.',
        type: 'standard'
      },
      {
        question: 'How do you handle conflicting stakeholder requirements?',
        answer: 'I listen to both sides and compare business needs. Then I help find the best solution. For example, choosing the most important requirement.',
        type: 'scenario'
      },
      {
        question: 'How do you document current-state and future-state processes?',
        answer: 'I write down how things work now and how they should work later. This helps everyone understand the changes. For example, using process flow diagrams.',
        type: 'standard'
      },
      {
        question: 'How do you translate a business need into Workday solution?',
        answer: 'I take the business need and map it to Workday features. For example, using business process for approvals.',
        type: 'standard'
      },
      {
        question: 'How do you identify gaps?',
        answer: 'I compare current process with Workday capability. Any missing feature is a gap. For example, manual approvals not supported.',
        type: 'standard'
      },
      {
        question: 'How do you support testing?',
        answer: 'I help create test cases and guide users. Then I check results and fix issues.',
        type: 'standard'
      },
      {
        question: 'How do you prioritize requirements?',
        answer: 'I rank them based on business importance and urgency. Critical items come first.',
        type: 'standard'
      },
      {
        question: 'How do you validate a solution?',
        answer: 'I test it with real scenarios and confirm with users. If it works as expected, it is validated.',
        type: 'standard'
      },
      {
        question: 'What Workday concepts should a BA understand?',
        answer: 'Organizations, business process, security, staffing, and reporting.',
        type: 'standard'
      },
      {
        question: 'How do you explain security to non-technical users?',
        answer: 'I say it controls who can see or change data. For example, only HR sees salary.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Document everything. Clear requirements prevent "Scope Creep".',
      'Be the voice of the end-user during configuration.'
    ]
  },
  {
    id: 'hcm-analyst',
    role: 'Workday HCM Analyst',
    overview: 'The "Operator". You manage the day-to-day data, troubleshoot issues, and support HR users. You are the first line of support for the HCM module.',
    knowledgeAreas: [
      'Data Entry & Quality',
      'Troubleshooting BPs',
      'Basic Reporting',
      'End-user Training',
      'Mass Data Updates (EIB)'
    ],
    questions: [
      {
        question: 'What are core components of Workday HCM?',
        answer: 'Organizations, workers, jobs, business processes, and security.',
        type: 'standard'
      },
      {
        question: 'How do you support employee lifecycle?',
        answer: 'I help with hire, transfer, promotion, and termination.',
        type: 'standard'
      },
      {
        question: 'What is the importance of supervisory org?',
        answer: 'It defines reporting structure and approvals.',
        type: 'standard'
      },
      {
        question: 'How do you troubleshoot a failed business process?',
        answer: 'I check the error message and step where it failed. Then I fix the issue.',
        type: 'scenario'
      },
      {
        question: 'What is a calculated field?',
        answer: 'It is a field that uses logic to create a value. For example, total pay = salary + bonus.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Learn to use the "View Security for Securable Item" report—it\'s a lifesaver for troubleshooting.',
      'Always test mass updates in a Sandbox tenant first.'
    ]
  },
  {
    id: 'reporting-analyst',
    role: 'Workday Reporting Analyst',
    overview: 'The "Insights Expert". You build complex reports, dashboards, and calculated fields to help leadership make data-driven decisions.',
    knowledgeAreas: [
      'Advanced & Matrix Reports',
      'Calculated Fields',
      'Dashboards & Worklets',
      'Discovery Boards',
      'Data Privacy'
    ],
    questions: [
      {
        question: 'Standard vs custom reports',
        answer: 'Standard reports are built by Workday. Custom reports are created by users.',
        type: 'standard'
      },
      {
        question: 'What are business objects?',
        answer: 'They are data sources in Workday. For example, Worker or Position.',
        type: 'standard'
      },
      {
        question: 'What are calculated fields?',
        answer: 'Fields that use logic to create new values.',
        type: 'standard'
      },
      {
        question: 'How does security affect reports?',
        answer: 'Users only see data they have access to.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Keep reports simple. If a report has 50 columns, no one will read it.',
      'Always consider security—ensure users only see the data they are authorized to see in the report.'
    ]
  },
  {
    id: 'security-analyst',
    role: 'Workday Security Analyst',
    overview: 'The "Gatekeeper". You design and maintain the security groups, policies, and access levels. You ensure data privacy and compliance.',
    knowledgeAreas: [
      'Security Group Types',
      'Domain Security Policies',
      'BP Security Policies',
      'Audit & Compliance',
      'Role Assignments'
    ],
    questions: [
      {
        question: 'How does security work in Workday?',
        answer: 'Security controls access using roles and domains.',
        type: 'standard'
      },
      {
        question: 'What is a security group?',
        answer: 'A role given to users.',
        type: 'standard'
      },
      {
        question: 'What is a domain?',
        answer: 'A type of data or action.',
        type: 'standard'
      },
      {
        question: 'How do you restrict compensation data?',
        answer: 'By limiting domain access to HR roles only.',
        type: 'scenario'
      }
    ],
    consultingTips: [
      'Regularly run the "Security Health Check" report.',
      'Never assign security directly to a person if a role-based option exists.'
    ]
  },
  {
    id: 'integration-analyst',
    role: 'Workday Integration Analyst',
    overview: 'The "Connector". You build and maintain the data flows between Workday and other systems (Payroll, Benefits, Active Directory).',
    knowledgeAreas: [
      'EIB Inbound/Outbound',
      'Core Connectors',
      'Document Transformation',
      'Workday Studio (Basic)',
      'API/Web Services'
    ],
    questions: [
      {
        question: 'What is EIB?',
        answer: 'A tool to load or extract data using files.',
        type: 'standard'
      },
      {
        question: 'Inbound vs outbound',
        answer: 'Inbound brings data into Workday. Outbound sends data out.',
        type: 'standard'
      },
      {
        question: 'What is data mapping?',
        answer: 'Matching fields between systems.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Always use an Integration System User (ISU) with "Least Privilege".',
      'Monitor the "Integration Events" dashboard daily.'
    ]
  },
  {
    id: 'support-ams',
    role: 'Workday Support / AMS Consultant',
    overview: 'The "Fixer". You work in Application Management Services (AMS), solving tickets, fixing bugs, and helping clients with post-go-live updates.',
    knowledgeAreas: [
      'Ticket Management',
      'Root Cause Analysis',
      'Regression Testing',
      'Workday Releases',
      'Customer Service'
    ],
    questions: [
      {
        question: 'How do you approach a support issue?',
        answer: 'I understand the issue, check logs, and fix the root cause.',
        type: 'standard'
      },
      {
        question: 'How do you prioritize issues?',
        answer: 'Based on impact and urgency.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Don\'t just fix the symptom; find the root cause in the configuration.',
      'Keep the client updated. Communication is as important as the fix.'
    ]
  },
  {
    id: 'implementation-consultant',
    role: 'Workday Implementation Consultant',
    overview: 'The "Builder". You are part of the team that sets up Workday for a brand-new client. You work through the "Plan, Design, Configure, Test, Deploy" stages.',
    knowledgeAreas: [
      'Workday Methodology',
      'Data Conversion (iLoad)',
      'Configuration Workshops',
      'Testing Cycles (Unit, E2E, UAT)',
      'Cutover Planning'
    ],
    questions: [
      {
        question: 'Implementation lifecycle',
        answer: 'Discovery → Design → Build → Test → Go-live → Support',
        type: 'standard'
      },
      {
        question: 'What is discovery?',
        answer: 'Understanding client needs.',
        type: 'standard'
      },
      {
        question: 'What is cutover?',
        answer: 'Moving from old system to Workday.',
        type: 'standard'
      }
    ],
    consultingTips: [
      'Data cleansing is the biggest hurdle. Start it early!',
      'Focus on "Knowledge Transfer" so the client can manage the system after you leave.'
    ]
  }
];

export const FLASHCARDS: Flashcard[] = [
  {
    "question": "What is a Supervisory Organization?",
    "answer": "A Supervisory Organization is a group of employees who report to one manager. It is the foundation of Workday HCM."
  },
  {
    "question": "What is the difference between a Job Profile and a Position?",
    "answer": "A Job Profile is a general description of a role. A Position is a specific seat for one person to fill."
  },
  {
    "question": "What is Position Management?",
    "answer": "A staffing model where you must create and approve a position before you can hire someone into it."
  },
  {
    "question": "What is Job Management?",
    "answer": "A staffing model that lets you hire people into an organization without needing a pre-approved position."
  },
  {
    "question": "What is a Business Process (BP)?",
    "answer": "A workflow that defines the steps, tasks, and approvals needed to complete a specific action in Workday."
  },
  {
    "question": "What is an Approval Step in a BP?",
    "answer": "A step where a specific person (like a manager) must review and say 'Yes' before the process can move forward."
  },
  {
    "question": "What is a Security Group?",
    "answer": "A collection of users who are given the same permissions to see or do things in the system."
  },
  {
    "question": "What is a Domain in Workday Security?",
    "answer": "A specific area of data or a task (like 'Personal Data' or 'Hire Employee') that is protected by security."
  },
  {
    "question": "What is a Staffing Transaction?",
    "answer": "Any action that changes an employee's status, such as hiring, promoting, transferring, or terminating."
  },
  {
    "question": "What is a Compensation Grade?",
    "answer": "A pay range with a minimum and maximum salary amount defined for a specific set of jobs."
  },
  {
    "question": "What is an EIB (Enterprise Interface Builder)?",
    "answer": "A simple tool used to upload or download large amounts of data into Workday using Excel templates."
  },
  {
    "question": "What is a Calculated Field?",
    "answer": "A custom field created by an admin that uses logic or math to transform and display data in reports."
  },
  {
    "question": "What is the 'Hire' Business Process?",
    "answer": "The specific workflow used to bring a new person into a Supervisory Organization as an employee."
  },
  {
    "question": "What is a Cost Center?",
    "answer": "An organization type used to track financial spending and budgets for a specific department."
  },
  {
    "question": "What is a Company Organization?",
    "answer": "The primary legal entity in Workday used for financial reporting and balancing the books."
  },
  {
    "question": "What is a Location in Workday?",
    "answer": "The physical workplace address where an employee is assigned to perform their job."
  },
  {
    "question": "What is a Functional Area?",
    "answer": "A group of related features, domains, and business processes (e.g., 'Core HR' or 'Benefits')."
  },
  {
    "question": "What is Role-Based Security?",
    "answer": "Security permissions that are automatically given to a person based on the role they hold (e.g., Manager)."
  },
  {
    "question": "What is User-Based Security?",
    "answer": "Security permissions given directly to a specific person, regardless of their job or role."
  },
  {
    "question": "What is 'Proxy' in Workday?",
    "answer": "A tool for admins to act as another user to test security or help them complete a task."
  },
  {
    "question": "What is a Reorganization?",
    "answer": "An event in Workday used to group and track changes to organizations over time."
  },
  {
    "question": "What is a Custom Organization?",
    "answer": "A user-defined organization type used to group employees for reporting (e.g., 'Project Team')."
  },
  {
    "question": "What is the difference between a Worker and an Employee?",
    "answer": "A Worker is anyone in the system. An Employee is a worker on the company payroll (not a contractor)."
  },
  {
    "question": "Interview: How would you explain Workday to a new user?",
    "answer": "Workday is a single, cloud-based system that handles HR, Finance, and Payroll all in one place."
  },
  {
    "question": "Interview: Why is the Supervisory Org the most important org?",
    "answer": "Because it defines who reports to whom and controls how business processes and security flow."
  },
  {
    "question": "Interview: What are the main benefits of using EIBs?",
    "answer": "They save time, reduce manual errors, and allow you to update thousands of records at once."
  },
  {
    "question": "Interview: What happens if a manager rejects a BP step?",
    "answer": "The entire process stops, the transaction is not saved, and the initiator is usually notified."
  },
  {
    "question": "Interview: How does Workday keep data safe?",
    "answer": "It uses Security Groups to decide exactly which users can see specific 'Domains' of data."
  },
  {
    "question": "Scenario: A manager needs to hire 10 seasonal workers quickly without positions. What model should they use?",
    "answer": "Job Management, because it doesn't require pre-approved positions for every hire."
  },
  {
    "question": "Scenario: A user says they can't see the 'Salary' field on a report. What is the first thing you check?",
    "answer": "Check if their Security Group has 'View' access to the 'Compensation Data' Domain."
  },
  {
    "question": "Scenario: You need to give a 3% cost-of-living raise to 2,000 employees. What tool do you use?",
    "answer": "An EIB (Enterprise Interface Builder) using an Excel template to upload the new pay rates."
  },
  {
    "question": "Scenario: A Hire process has been sitting for 3 days. How do you find out who is holding it up?",
    "answer": "Go to the 'Process History' tab of the transaction to see the 'Awaiting Action' step."
  },
  {
    "question": "Scenario: You need a report to show 'Total Compensation' (Salary + Bonus). How do you get this?",
    "answer": "Create a 'Calculated Field' that adds the Salary and Bonus fields together."
  }
];
