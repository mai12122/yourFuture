export type Language = 'km' | 'en';

export const TRANSLATIONS = {
  en: {
    // Header & Navigation
    appTitle: 'EduPath AI',
    tagline: 'Grades 10–12 (BacII) & Cambodian University Guidance',
    cambodiaBadge: '🇰🇭 Cambodia',
    navChat: 'AI Chatbot',
    navPlanner: 'Study Schedule',
    navCareers: 'Career Pathways',
    navTutor: 'AI Tutor',
    navRag: 'RAG Knowledge',
    studentProfileBtn: 'Student Profile',

    // Quick Actions in Chat
    quickActions: 'Quick Actions:',
    studyPlanBtn: '7-Day Study Plan',
    careersBtn: 'Cambodian Careers ($/mo)',
    baciiBtn: 'BacII Exam Strategy',
    uniAdmissionBtn: 'Cambodian Uni Admissions',
    inputPlaceholder: 'Ask about BacII prep, CamTech/CADT/ITC admissions, study schedules, or major locations in Cambodia...',

    // Profile Modal
    modalTitle: 'Cambodian Student Academic Profile Setup 🇰🇭',
    modalSubtitle: 'High School (Grade 10–12 / BacII Exam) & University Student Setup',
    tabEdit: 'Edit Student Info',
    tabPresets: 'Sample Cambodian Personas',
    lblFullName: 'Student Full Name (ឈ្មោះសិស្ស/និស្សិត)',
    lblEducationLevel: 'Education Level',
    lblSchoolName: 'School or University Name',
    lblGradeOrYear: 'Grade Level / University Year',
    lblTrackOrMajor: 'High School Class Track / University Major',
    lblGPA: 'GPA / Academic Grade',
    lblCurrentCourses: 'Current Subjects/Courses (comma separated)',
    lblWeaknesses: 'Key Weaknesses / Exam Challenges (comma separated)',
    lblInterests: 'Interests & Target Careers (comma separated)',
    lblLearningStyle: 'Learning Style Assessment',
    lblStudyHours: 'Weekly Study Hours Available',
    btnCancel: 'Cancel',
    btnSaveProfile: 'Save Profile & Update Context',

    // Track Names
    scienceTrack: 'High School Science Class (ថ្នាក់វិទ្យាសាស្ត្រ: Math, Physics, Chemistry, Biology)',
    socialTrack: 'High School Social Science Class (ថ្នាក់វិទ្យាសាស្ត្រសង្គម: Khmer Lit, History, Geography, Civics, Earth Sci)',

    // Education Levels
    levelHighSchool: 'High School (Grade 10, 11, 12 BacII)',
    levelUndergrad: 'University Student (Years 1–4)',

    // Grade options
    grade10: 'Grade 10 (ថ្នាក់ទី១០)',
    grade11: 'Grade 11 (ថ្នាក់ទី១១)',
    grade12BacII: 'Grade 12 (BacII Exam Year - ថ្នាក់ទី១២ បាក់ឌុប)',

    // Study Schedule
    plannerTitle: '7-Day Personalized Study Schedule',
    plannerSubtitle: 'MoEYS BacII High School National Exam & University Semester Prep',
    btnGenerateSchedule: 'Generate 7-Day Study Schedule',
    loadingSchedule: 'Generating schedule tailored for Cambodian curriculum...',
    weeklyGoal: 'Weekly Goal:',
    dailyFocus: 'Daily Schedule',

    // Career Engine
    careerTitle: 'Cambodian Career Pathways & Labor Market Engine',
    careerSubtitle: 'Matched with Phnom Penh tech, banking, and digital economy growth ($ USD/mo)',
    btnMatchCareers: 'Analyze Career Match Pathways',

    // Tutor
    tutorTitle: 'Grade 10–12 (BacII) & University Tutoring Desk',
    tutorSubtitle: 'Step-by-step reasoning for Cambodian high school & university subjects',
    lblSubject: 'Select Subject',
    lblDifficulty: 'Grade / Difficulty Level',
    lblTopic: 'Topic / Exam Concept',
    lblQuestion: 'Your Question or Problem',
    btnAskTutor: 'Ask AI Tutor',

    // RAG Knowledge
    ragTitle: 'Cambodian Educational RAG Knowledge Base',
    ragSubtitle: 'MoEYS National Exam Repositories, University Catalogs (CamTech, CADT, ITC, RUPP, NUM) & Labor Data'
  },
  km: {
    // Header & Navigation
    appTitle: 'EduPath AI',
    tagline: 'ណែនាំការសិក្សាថ្នាក់ទី១០–១២ (បាក់ឌុប) និងឧត្តមសិក្សានៅកម្ពុជា',
    cambodiaBadge: '🇰🇭 កម្ពុជា',
    navChat: 'ឆាត AI',
    navPlanner: 'កាលវិភាគសិក្សា',
    navCareers: 'តម្រង់ទិសអាជីព',
    navTutor: 'គ្រូបង្រៀន AI',
    navRag: 'ទិន្នន័យ RAG',
    studentProfileBtn: 'ប្រវត្តិរូបសិស្ស',

    // Quick Actions in Chat
    quickActions: 'សកម្មភាពរហ័ស:',
    studyPlanBtn: 'កាលវិភាគសិក្សា ៧ថ្ងៃ',
    careersBtn: 'អាជីពនៅកម្ពុជា ($/ខែ)',
    baciiBtn: 'យុទ្ធសាស្ត្រប្រឡងបាក់ឌុប',
    uniAdmissionBtn: 'ការចុះឈ្មោះចូលរៀនសាកលវិទ្យាល័យ',
    inputPlaceholder: 'សួរអំពីការត្រៀមបាក់ឌុប ទីតាំងសាកលវិទ្យាល័យ (CamTech, CADT, ITC, RUPP...) ឬកាលវិភាគសិក្សា...',

    // Profile Modal
    modalTitle: 'រៀបចំប្រវត្តិរូបសិក្សាសិស្ស/និស្សិតកម្ពុជា 🇰🇭',
    modalSubtitle: 'កម្រិតវិទ្យាល័យ (ថ្នាក់ទី១០-១២ / ប្រឡងបាក់ឌុប) និងកម្រិតឧត្តមសិក្សា',
    tabEdit: 'កែប្រែព័ត៌មានសិស្ស',
    tabPresets: 'គំរូប្រវត្តិរូបសិស្សកម្ពុជា',
    lblFullName: 'ឈ្មោះពេញសិស្ស/និស្សិត (ជាភាសាខ្មែរ/អង់គ្លេស)',
    lblEducationLevel: 'កម្រិតសិក្សា',
    lblSchoolName: 'ឈ្មោះវិទ្យាល័យ ឬសាកលវិទ្យាល័យ',
    lblGradeOrYear: 'កម្រិតថ្នាក់ / ឆ្នាំសិក្សា',
    lblTrackOrMajor: 'ថ្នាក់ជំនាញវិទ្យាល័យ / ជំនាញឧត្តមសិក្សា',
    lblGPA: 'ពិន្ទុមធ្យមភាគ / និទ្ទេសសិក្សា',
    lblCurrentCourses: 'មុខវិជ្ជាកំពុងរៀន (បំបែកដោយសញ្ញាក្បៀស ,)',
    lblWeaknesses: 'ចំណុចខ្វះខាត / ប្រឈមក្នុងការប្រឡង (បំបែកដោយសញ្ញាក្បៀស ,)',
    lblInterests: 'ចំណង់ចំណូលចិត្ត និងគោលដៅអាជីព',
    lblLearningStyle: 'របៀបសិក្សាដែលចូលចិត្ត',
    lblStudyHours: 'ម៉ោងសិក្សាទំនេរក្នុងមួយសប្តាហ៍',
    btnCancel: 'បោះបង់',
    btnSaveProfile: 'រក្សាទុកប្រវត្តិរូប និងធ្វើបច្ចុប្បន្នភាព',

    // Track Names
    scienceTrack: 'ថ្នាក់វិទ្យាសាស្ត្រ (Science Class: គណិតវិទ្យា, រូបវិទ្យា, គីមីវិទ្យា, ជីវវិទ្យា)',
    socialTrack: 'ថ្នាក់វិទ្យាសាស្ត្រសង្គម (Social Science Class: អក្សរសាស្ត្រខ្មែរ, ប្រវត្តិ, ភូមិ, ពលរដ្ឋ)',

    // Education Levels
    levelHighSchool: 'វិទ្យាល័យ (ថ្នាក់ទី១០, ទី១១, ទី១២ បាក់ឌុប)',
    levelUndergrad: 'និស្សិតឧត្តមសិក្សា (ឆ្នាំទី១ ដល់ ទី៤)',

    // Grade options
    grade10: 'ថ្នាក់ទី១០ (Grade 10)',
    grade11: 'ថ្នាក់ទី១១ (Grade 11)',
    grade12BacII: 'ថ្នាក់ទី១២ បាក់ឌុប (Grade 12 BacII Exam Year)',

    // Study Schedule
    plannerTitle: 'កាលវិភាគសិក្សាផ្ទាល់ខ្លួន ៧ថ្ងៃ',
    plannerSubtitle: 'ត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប) និងប្រឡងឆមាស',
    btnGenerateSchedule: 'បង្កើតកាលវិភាគសិក្សា ៧ថ្ងៃ',
    loadingSchedule: 'កំពុងបង្កើតកាលវិភាគសិក្សាស្របតាមកម្មវិធីសិក្សាក្រសួងអប់រំ...',
    weeklyGoal: 'គោលដៅប្រចាំសប្តាហ៍:',
    dailyFocus: 'កាលវិភាគប្រចាំថ្ងៃ',

    // Career Engine
    careerTitle: 'ប្រព័ន្ធតម្រង់ទិសអាជីព និងទីផ្សារការងារនៅកម្ពុជា',
    careerSubtitle: 'វិភាគស្របតាមទីផ្សារបច្ចេកវិទ្យា ធនាគារ និងសេដ្ឋកិច្ចឌីជីថលនៅភ្នំពេញ ($ USD/ខែ)',
    btnMatchCareers: 'វិភាគអាជីពដែលសមស្រប',

    // Tutor
    tutorTitle: 'តុជំនួយការសិក្សា AI ថ្នាក់ទី១០-១២ (បាក់ឌុប) និងឧត្តមសិក្សា',
    tutorSubtitle: 'ពន្យល់ជំហានៗសម្រាប់មុខវិជ្ជាវិទ្យាល័យ និងសាកលវិទ្យាល័យនៅកម្ពុជា',
    lblSubject: 'ជ្រើសរើសមុខវិជ្ជា',
    lblDifficulty: 'កម្រិតថ្នាក់ / កម្រិតលំបាក',
    lblTopic: 'ប្រធានបទ / មេរៀនប្រឡង',
    lblQuestion: 'សំណួរ ឬលំហាត់របស់អ្នក',
    btnAskTutor: 'សួរគ្រូ AI',

    // RAG Knowledge
    ragTitle: 'មូលដ្ឋានទិន្នន័យអប់រំ និងទីផ្សារការងារកម្ពុជា (RAG)',
    ragSubtitle: 'ប្រភពឯកសារក្រសួងអប់រំ កាតាឡុកសាកលវិទ្យាល័យ (CamTech, CADT, ITC, RUPP, NUM) និងប្រាក់ខែ'
  }
};
