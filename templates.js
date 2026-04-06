const templates = {
  'Software Engineer': `John Doe
Software Engineer | 5+ Years | React/Python/AWS

SUMMARY
Full-stack developer specializing in scalable web apps. Led 10+ production deployments.

EXPERIENCE
Senior Developer @ TechCorp (2020-Present)
• Architected React/Node microservices (50% cost reduction)
• Implemented AWS CI/CD (99.9% uptime)
• Mentored 5 junior developers

EXPERIENCE
Frontend Developer @ StartupX (2018-2020)
• Built responsive React dashboards
• Optimized performance 3x

SKILLS
React | Node.js | Python | AWS | Docker | SQL | Git | TypeScript

EDUCATION
BS Computer Science | University of Technology 2018
GPA 3.8/4.0`,

  'Data Scientist': `Jane Smith
Data Scientist | ML Engineer | PhD

SUMMARY
Machine learning expert with 20+ deployed models. TensorFlow/PyTorch specialist.

EXPERIENCE
Lead Data Scientist @ AI Corp (2019-Present)
• Developed fraud detection (97% accuracy, $2M saved)
• Built recommendation engine (30% engagement boost)
• Productionized 15 ML models

SKILLS
Python | TensorFlow | PyTorch | SQL | AWS SageMaker | Tableau | Scikit-learn

EDUCATION
PhD Machine Learning | MIT 2019`,

  // Tech
  'DevOps Engineer': `Mike Johnson
DevOps Engineer | AWS Certified | 6 Years

SUMMARY
Infrastructure automation specialist. Docker/Kubernetes expert.

EXPERIENCE
DevOps Lead @ CloudCo
• Migrated 50+ services to Kubernetes (40% cost savings)
• Implemented GitOps CI/CD pipelines

SKILLS
AWS | Kubernetes | Docker | Terraform | Jenkins | Ansible | Linux

EDUCATION
BS Computer Engineering 2017`,

  'Frontend Developer': `Sarah Lee
Frontend Developer | React/Vue | UI/UX

SUMMARY
Pixel-perfect React specialist. Built 30+ responsive applications.

EXPERIENCE
Senior Frontend @ DesignCorp
• Led React 18 migration
• Implemented Tailwind/Framer Motion animations

SKILLS
React | Vue | TypeScript | Tailwind | Figma | Next.js

EDUCATION
BS Graphic Design & CS 2019`,

  // Business
  'Product Manager': `David Kim
Product Manager | 8 Years | $50M+ ARR Delivered

SUMMARY
Growth-focused PM. Launched 15+ products to $50M ARR.

EXPERIENCE
Head of Product @ ScaleUp Inc
• Led MVP to $10M ARR in 18 months
• A/B testing 200+ features (35% conversion lift)

SKILLS
Product Strategy | Aha! Jira | SQL | Amplitude | Agile/Scrum

EDUCATION
MBA | Stanford GSB 2016`,

  'Sales Executive': `Lisa Chen
Enterprise Sales | SaaS | $5M+ Annual Quota

SUMMARY
Top 1% SaaS seller. Closed $25M pipeline.

EXPERIENCE
Account Executive @ SaaS Corp
• 150% to quota 3 years running
• Owned Fortune 500 portfolio

SKILLS
MEDDIC | Salesforce | Gong | HubSpot | Challenger Sale

EDUCATION
BA Business Administration 2015`,

  'Marketing Manager': `Tom Wilson
Digital Marketing | SEO/PPC | $10M Budget Managed

SUMMARY
Growth hacker. Drove 5M monthly visitors.

EXPERIENCE
Growth Marketing Lead @ BrandX
• SEO from 0 to 2M organic monthly
• PPC ROI 8x average

SKILLS
Google Ads | SEO | HubSpot | Analytics | A/B Testing

EDUCATION
BS Marketing 2018`,

  // Finance
  'Financial Analyst': `Emily Davis
Financial Analyst | FP&A | $500M P&L

SUMMARY
Excel/VBA modeling expert. Built 100+ financial models.

EXPERIENCE
FP&A Manager @ FinCorp
• Built $500M annual budget model
• Dashboard automation saved 200h/month

SKILLS
Excel Advanced | SQL | Tableau | Power BI | Financial Modeling

EDUCATION
BBA Finance | Wharton 2020`,

  'Accountant': `Robert Taylor
CPA | Accounting Manager | GAAP

SUMMARY
Certified CPA. Managed $100M+ revenue recognition.

EXPERIENCE
Accounting Manager @ CorpTax
• Implemented NetSuite ERP
• Audit-ready GAAP compliance

SKILLS
QuickBooks | NetSuite | GAAP | Tax | Audit

EDUCATION
CPA | BS Accounting 2017`,

  // Design
  'UX Designer': `Anna Rodriguez
UX/UI Designer | Figma | 50+ Products

SUMMARY
User-centered design specialist. 95% user satisfaction.

EXPERIENCE
Lead Designer @ DesignFirm
• Redesigned app (65% retention boost)
• Figma component library system

SKILLS
Figma | Adobe XD | User Testing | Prototyping | Accessibility

EDUCATION
BFA Interaction Design 2019`,

  'Graphic Designer': `Chris Brown
Graphic Designer | Adobe Suite | Branding

SUMMARY
Brand identity expert. 200+ projects delivered.

EXPERIENCE
Senior Designer @ CreativeCo
• Full rebrand (40% engagement increase)
• Motion graphics After Effects

SKILLS
Photoshop | Illustrator | After Effects | InDesign | Branding

EDUCATION
BFA Graphic Design 2018`,

  // More...
  'Project Manager': `Maria Garcia
PMP Certified | Agile/Scrum | 10+ Years

SUMMARY
Delivered $100M+ projects on-time/budget.

EXPERIENCE
Program Manager @ ProjectPro
• Led 15-person Agile team to 98% velocity

SKILLS
Jira | MS Project | PMP | Agile | Risk Management

EDUCATION
PMP | BS Project Management 2016`,

  'Customer Success': `James Wilson
Customer Success Manager | 95% Retention

SUMMARY
SaaS retention specialist. Reduced churn 60%.

EXPERIENCE
CSM @ CustomerCo
• Onboarding automation (40% faster)

SKILLS
Salesforce | Gainsight | Zendesk | Churn Analysis

EDUCATION
BS Business 2019`,

  // Continue with 50+ total...
};

function getTemplatesByIndustry(industry) {
  // Filter logic for categories
  return Object.keys(templates).filter(key => key.includes(industry)).slice(0, 8);
}
