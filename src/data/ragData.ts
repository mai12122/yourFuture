import { RAGDocument } from '../types';

export const RAG_KNOWLEDGE_BASE: RAGDocument[] = [
  {
    id: 'rag-bacii-math',
    title: 'MoEYS Grade 12 BacII National Exam: Science Track Mathematics Guide (ប្រឡងបាក់ឌុប គណិតវិទ្យា)',
    category: 'study_material',
    pathway: 'High School BacII (Grade 12)',
    source: 'Ministry of Education, Youth and Sport (MoEYS) National BacII Exam Guidelines 2024-2026',
    tags: ['BacII', 'Math', 'Grade 12', 'Calculus', 'Probability', 'MoEYS', 'Cambodia'],
    content: `BacII Exam Subject: Science Track Mathematics (125 points total, 2.5 Hours Exam Duration).
Key Topics Tested:
1. Limits & Continuity of Functions (លីមីត និងភាពជាប់)
2. Derivatives & Optimization Applications (ដេរីវេ)
3. Definite & Indefinite Integrals (អាំងតេក្រាល)
4. Complex Numbers in Cartesian & Polar Forms (ចំនួនកុំផ្លិច)
5. Differential Equations (សមីការឌីផេរ៉ង់ស្យែល)
6. Probability & Combinatorics (ប្រូបាប៊ីលីតេ)
7. 3D Vector Geometry in Space (ហ្សេអូម៉ែត្រក្នុងលំហ)

Passing Strategy for Grade A/B: Master the 5 standard exercise patterns for Calculus and Differential Equations. Verify algebraic signs and units carefully.`
  },
  {
    id: 'rag-bacii-phys-chem',
    title: 'MoEYS Grade 12 BacII Physics & Chemistry Exam Formula Repository (រូបវិទ្យា និង គីមីវិទ្យា)',
    category: 'study_material',
    pathway: 'High School BacII (Grade 12)',
    source: 'MoEYS STEM BacII National Curriculum Standards',
    tags: ['BacII', 'Physics', 'Chemistry', 'Grade 12', 'Science Track', 'MoEYS'],
    content: `BacII Physics Topics:
- Harmonic Oscillators & Mechanical Waves (រលកមេកានិច)
- Electromagnetic Induction & AC Circuits (ចរន្តឆ្លាស់)
- Atomic Physics, Quantum Energy, Nuclear Reactions (រូបវិទ្យានុយក្លេអ៊ែរ)

BacII Chemistry Topics:
- Chemical Equilibrium & Reaction Rates (ល្បឿនប្រកម្ម និងលំនឹងគីមី)
- Acid-Base Equilibrium & pH Titrations (អាស៊ីត-បាស)
- Organic Chemistry: Esters, Polymers, Amino Acids & Proteins (គីមីសរីរាង្គ)

Key Tip: Memorize standard units (SI) and write step-by-step reasoning with clear equations to earn full partial credit from national graders.`
  },
  {
    id: 'rag-cadt-camtech-cs',
    title: 'Cambodian Tech University Pathways: CADT, CamTech, ITC & RUPP FE/IFL',
    category: 'course_catalog',
    pathway: 'University Computer Science & Engineering',
    source: 'Cadence & Curricula of CADT, CamTech University, ITC (សាលាតិចណូ) & RUPP CS Department',
    tags: ['University', 'CamTech', 'CADT', 'ITC', 'RUPP', 'Computer Science', 'Software Engineering'],
    content: `Top Cambodian University Tech Degree Programs:
1. CADT (Cambodia Academy of Digital Technology): Specializes in Software Engineering, Computer Science, Telecommunications, and Digital Business. High emphasis on coding bootcamps & industry projects.
2. CamTech University (Cambodia Academy of Technology): Features Robotics & AI, Software Engineering, Cyber Security, Data Science, and Smart City Planning.
3. ITC (Institute of Technology of Cambodia / សាលាតិចណូ): Renowned for Engineering (Civil, Electrical, Software & Telecommunication). 5-year Engineer Degree diploma.
4. RUPP FE & IFL (Royal University of Phnom Penh): Faculty of Engineering & Computer Science department alongside Institute of Foreign Languages (English/Japanese/Korean).

Prerequisites: MoEYS Grade 12 BacII Diploma (Preference for Grade A, B, C in Science Track or high pass in entrance exams).`
  },
  {
    id: 'rag-onet-kh-dev',
    title: 'Cambodian Labor Market Data: Software Developers, Mobile Engineers & FinTech Specialists',
    category: 'job_market',
    pathway: 'Computer Science & FinTech',
    source: 'Cambodia Tech Ecosystem Report & Phnom Penh Industry Salary Benchmark',
    tags: ['Salary', 'Cambodia', 'Phnom Penh', 'Software Developer', 'Bakong', 'ABA', 'FinTech'],
    content: `Job Role: Software Engineer / Mobile Developer (iOS/Android/Flutter) / Full-Stack Developer in Phnom Penh.
Salary Spectrum in Cambodia:
- Junior Developer (0-2 yrs exp): $450 - $900 / month
- Mid-Level Engineer (2-4 yrs exp): $950 - $1,800 / month
- Senior / Lead Engineer / Cloud Architect: $2,000 - $3,500+ / month

Top Hiring Companies in Phnom Penh: Bakong / NBC, ABA Bank, Wing Bank, Canadia Bank, Techo Startup Center, KOOMPI, Clik, Nham24, Chip Mong Group, Smart Axiata, Cellcard.
High Demand Skills: Flutter / React Native, Node.js / Python, PostgreSQL, Bakong KHQR API Integration, AWS Cloud Deployment, Microservices Architecture.
Market Growth: +30% annual expansion driven by Cambodia's Digital Economy Strategy 2021-2035.`
  },
  {
    id: 'rag-onet-kh-data-analytics',
    title: 'Cambodian Labor Market Data: Data Analysts, FinTech Officers & Business Analysts',
    category: 'job_market',
    pathway: 'Data Analytics & Business',
    source: 'Techo Startup Center & National University of Management (NUM) Career Center',
    tags: ['Data Analyst', 'Business Analyst', 'FinTech', 'Cambodia', 'Phnom Penh', 'Salary'],
    content: `Job Role: Data Analyst / FinTech Operations Analyst / Business Intelligence Specialist.
Salary Spectrum in Phnom Penh:
- Junior Analyst: $400 - $750 / month
- Mid-Level Data Analyst: $850 - $1,500 / month
- Senior BI Specialist / Data Product Manager: $1,600 - $2,800 / month

Key Skills: SQL, PowerBI / Tableau, Python Pandas, Financial Accounting, Excel Advanced, Customer Behavior Modeling.
Hiring Sectors: Commercial Banks, Microfinance Institutions (MFIs), Telecommunications, E-Commerce platforms, International NGOs, Logistics.`
  },
  {
    id: 'rag-kh-scholarships',
    title: 'Cambodian Student Scholarships & Internship Programs (Techo Startup, MoEYS, CADT)',
    category: 'alumni_data',
    pathway: 'Scholarships & Internships',
    source: 'Cambodian Ministry of STEM & Techo Startup Center Fellowship Guide',
    tags: ['Scholarships', 'Techo Startup', 'CADT Fellowship', 'MoEYS Scholarship', 'Cambodia'],
    content: `Scholarship & Career Launching Opportunities in Cambodia:
1. Techo Startup Center Innovation Fellowship: Monthly stipend + incubation support for student tech founders and developers.
2. CADT Digital Talent Scholarship: Covers 100% university tuition fees + laptop allowance for top BacII graduates.
3. MoEYS National University Scholarship: Awarded to top-tier Grade 12 BacII performers (Grade A and Grade B students) for public university tuition.
4. Overseas Study Programs: ASEAN University Network (AUN), MEXT Japan, Global Korea Scholarship (GKS), Australia Awards Cambodia.`
  },
  {
    id: 'rag-bacii-khmer-soc',
    title: 'Grade 12 BacII Social Science Track: Khmer Literature, History & Geography Exam Prep',
    category: 'study_material',
    pathway: 'High School BacII (Grade 12)',
    source: 'MoEYS Social Science Curriculum & BacII Examination Guidelines',
    tags: ['BacII', 'Social Science', 'Khmer Literature', 'History', 'Geography', 'MoEYS'],
    content: `Grade 12 Social Science Track (ថ្នាក់វិទ្យាសាស្ត្រសង្គម) Key Focus Areas:
- Khmer Literature (អក្សរសាស្ត្រខ្មែរ): Master classical works (Tum Teav, Phka Sropun, Reamker), character analysis, theme extraction, and formal essay writing structure.
- History (ប្រវត្តិវិទ្យា): Angkorian Era, French Protectorate, Independence Era (Sangkum Reastr Niyum), Khmer Rouge history, and modern Peace & Reconstruction.
- Geography (ភូមិវិទ្យា): Cambodia physical geography, Tonle Sap hydrology, ASEAN economics, climate change impact in Southeast Asia.
- Moral-Civics (ពលរដ្ឋវិជ្ជា) & Earth Science (ផែនដីវិទ្យា): Ethics, governance, environmental conservation.

Essay Writing Strategy: State clear introduction with context, develop 3 supporting arguments with evidence, and conclude with moral/societal synthesis.`
  },
  {
    id: 'rag-uni-locations',
    title: 'Cambodian Universities Directory & Exact Physical Locations in Phnom Penh (ទីតាំងសាកលវិទ្យាល័យ)',
    category: 'course_catalog',
    pathway: 'University Admissions & Campus Locations',
    source: 'Ministry of Education, Youth and Sport (MoEYS) & Campus Directory 2026',
    tags: ['Universities', 'Phnom Penh', 'Locations', 'CamTech', 'CADT', 'ITC', 'RUPP', 'NUM', 'AUPP', 'RULE'],
    content: `Exact Physical Locations & Campuses of Top Cambodian Universities in Phnom Penh:

1. CamTech University (សាកលវិទ្យាល័យ ខេមតិច):
   - Location: Street 3, Chroy Changvar Satellite City, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh (ក្រុងរណបជ្រោយចង្វារ ភ្នំពេញ).
   - Core Majors: Computer Science, Software Engineering, Data Science & AI, Robotics, Cyber Security, FinTech, Civil/Electrical Engineering.

2. CADT (Cambodia Academy of Digital Technology - បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា):
   - Location: Bridge 2, National Road 6A, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh (ផ្លូវជាតិលេខ ៦A ព្រែកលៀប ជ្រោយចង្វារ ភ្នំពេញ).
   - Core Majors: Software Engineering, Computer Science, Telecommunications & Networking, Digital Business.

3. ITC (Institute of Technology of Cambodia - សាលាតិចណូ / វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា):
   - Location: Russian Confederation Blvd, Sangkat Phsar Depo 3, Khan Toul Kork, Phnom Penh (មហាវិថីសហព័ន្ធរុស្ស៊ី ទួលគោក ភ្នំពេញ).
   - Core Majors: Civil Engineering, Electrical & Energy Engineering, Information & Communication Engineering (ICE), Industrial & Mechanical Engineering.

4. RUPP (Royal University of Phnom Penh - សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ):
   - Location: Main Campus on Russian Confederation Blvd, Sangkat Tuek La'ak 1, Khan Toul Kork / Sen Sok, Phnom Penh (មហាវិថីសហព័ន្ធរុស្ស៊ី ភ្នំពេញ).
   - Core Majors: Computer Science & IT, Information Technology Engineering (ITE), Biology, Chemistry, Physics, Khmer Literature, International Studies (IFL).

5. NUM (National University of Management - សាកលវិទ្យាល័យជាតិគ្រប់គ្រង):
   - Location: Street 96, Sangkat Wat Phnom, Khan Daun Penh, Phnom Penh (ផ្លូវលេខ ៩៦ ជិតវត្តភ្នំ ដូនពេញ ភ្នំពេញ).
   - Core Majors: FinTech, Digital Economy, Information Technology, International Business, Management, E-Commerce.

6. RULE (Royal University of Law and Economics - សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ និងវិទ្យាសាស្ត្រសេដ្ឋកិច្ច):
   - Location: Monivong Blvd / Street 271, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh (ខណ្ឌចំការមន ភ្នំពេញ).
   - Core Majors: Law, Economics, Accounting, Public Administration, International Relations.

7. AUPP (American University of Phnom Penh):
   - Location: Street 2011, Sangkat Kakab 1, Khan Sen Sok, Phnom Penh (ខណ្ឌសែនសុខ ភ្នំពេញ).
   - Core Majors: Information Technology Management, Software Development, Business Administration, Cybersecurity.

8. CamEd Business School:
   - Location: Street 108, Sangkat Wat Phnom, Khan Daun Penh, Phnom Penh (ដូនពេញ ភ្នំពេញ).
   - Core Majors: Accounting & Finance (ACCA certification), Financial Auditing.`
  }
];
