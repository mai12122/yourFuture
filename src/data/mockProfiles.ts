import { StudentProfile } from '../types';

export const SAMPLE_PROFILES: StudentProfile[] = [
  {
    id: 'profile-kh-g12',
    name: 'Sothea Chan (ចាន់ សុធា)',
    educationLevel: 'high_school',
    gradeOrYear: 'Grade 12 (BacII Exam Year)',
    majorOrTrack: 'Science Track (ថ្នាក់វិទ្យាសាស្ត្រ)',
    institutionName: 'Hun Sen High School, Phnom Penh',
    gpa: 3.80,
    completedCourses: ['Grade 11 Mathematics', 'Grade 11 Physics', 'Grade 11 Chemistry', 'Khmer Literature', 'English Language'],
    currentCourses: ['Advanced Calculus & Probability (BacII)', 'Physics Mechanics & Waves', 'Organic Chemistry', 'Biology & Genetics', 'Khmer Literature & Essay Composition'],
    weaknesses: ['Complex logarithmic integrals in BacII Math', 'Organic chemistry synthesis equations', 'Time management for 2.5-hour BacII exam papers'],
    interests: ['Artificial Intelligence', 'Software Engineering at CADT/CamTech', 'Robotics Competitions', 'Tech Scholarships'],
    targetCareers: ['Software / AI Engineer', 'Cybersecurity Specialist', 'Data Scientist'],
    learningStyle: 'visual',
    studyHoursPerWeek: 18,
    preferredPace: 'balanced'
  },
  {
    id: 'profile-kh-uni-cs',
    name: 'Bora Pich (ពេជ្រ បូរ៉ា)',
    educationLevel: 'undergrad',
    gradeOrYear: 'University Year 2 (Sophomore)',
    majorOrTrack: 'Computer Science & Software Dev',
    institutionName: 'CamTech / CADT Institute',
    gpa: 3.65,
    completedCourses: ['Programming Foundations (C++)', 'Discrete Mathematics', 'Web Development (HTML/CSS/JS)', 'Linear Algebra'],
    currentCourses: ['Data Structures & Algorithms (Python/TypeScript)', 'Database Systems (PostgreSQL & SQL)', 'Mobile App Development (Flutter/React Native)', 'Bakong KHQR API Integration'],
    weaknesses: ['Dynamic Programming & Graph Algorithms', 'Database Normalization & SQL JOINs', 'Technical Portfolio Building for Internships'],
    interests: ['FinTech Solutions (Bakong / ABA App ecosystem)', 'Cloud Architecture', 'E-commerce Platforms', 'Startup Hackathons'],
    targetCareers: ['Full-Stack Developer', 'FinTech Mobile App Developer', 'Cloud & DevOps Engineer'],
    learningStyle: 'kinesthetic',
    studyHoursPerWeek: 20,
    preferredPace: 'fast_paced'
  },
  {
    id: 'profile-kh-g11-soc',
    name: 'Dara Kim (គឹម ដារ៉ា)',
    educationLevel: 'high_school',
    gradeOrYear: 'Grade 11',
    majorOrTrack: 'Social Science Track (ថ្នាក់វិទ្យាសាស្ត្រសង្គម)',
    institutionName: 'Preah Sisowath High School, Phnom Penh',
    gpa: 3.55,
    completedCourses: ['Grade 10 General Mathematics', 'World & Cambodian History', 'Geography', 'Moral-Civics', 'English'],
    currentCourses: ['Cambodian & ASEAN History', 'Economic Geography', 'Khmer Literature & Critical Analysis', 'Applied Statistics', 'English for Business'],
    weaknesses: ['Statistical formula memorization', 'Structured essay writing for Khmer Literature', 'Choosing between RULE and NUM for university'],
    interests: ['Digital Marketing & E-Commerce', 'International Relations & ASEAN Tech', 'Law & Economics', 'Tourism Tech'],
    targetCareers: ['Digital Business Analyst', 'International Trade Specialist', 'FinTech Product Marketing'],
    learningStyle: 'reading_writing',
    studyHoursPerWeek: 14,
    preferredPace: 'balanced'
  }
];
