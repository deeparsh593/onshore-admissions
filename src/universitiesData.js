const CORE_CANADA_COURSES = [
  {
    id: 'ca-6', country: 'Canada', province: 'Ontario', type: 'Course', level: "Master's Degree",
    courseName: 'Master of Science - Computational Sciences (Course)',
    universityName: 'Laurentian University', location: 'Sudbury, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $21,500', applicationFee: 'CAD $100', minDeposit: 'CAD $5,000',
    duration: '2 Years (Master’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Bachelor’s degree (70%+) + Valid Canadian Study Permit / PGWP Eligible'
  },
  {
    id: 'ca-7', country: 'Canada', province: 'Ontario', type: 'Course', level: "Master's Degree",
    courseName: 'Master of Engineering - Engineering Science (Course)',
    universityName: 'Laurentian University', location: 'Sudbury, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $22,000', applicationFee: 'CAD $100', minDeposit: 'CAD $5,000',
    duration: '2 Years (Master’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Bachelor of Engineering / B.Tech (70%+) + Valid Canadian Study Permit'
  },
  {
    id: 'ca-8', country: 'Canada', province: 'Ontario', type: 'Course', level: 'Undergraduate Diploma',
    courseName: 'College Diploma - Business - Supply Chain and Operations (BLS3)',
    universityName: 'Fanshawe College - London', location: 'London, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $17,200', applicationFee: 'CAD $100', minDeposit: 'CAD $2,500',
    duration: '2 Years (Undergraduate Diploma)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (5.5) / PTE 53 / Duolingo 105',
    eligibility: 'Grade 12 / Onshore Canadian Transcripts + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-9', country: 'Canada', province: 'Alberta', type: 'Course', level: 'Undergraduate Diploma',
    courseName: 'College Certificate - Health Care Aide',
    universityName: 'Red Deer Polytechnic', location: 'Red Deer, Alberta', currency: 'CAD',
    tuitionFeePerYear: 'CAD $16,800', applicationFee: 'CAD $115', minDeposit: 'CAD $2,000',
    duration: '1 Year (Post-Secondary Certificate)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (5.5) / PTE 54 / Duolingo 105',
    eligibility: 'Grade 12 + Valid Canadian Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-10', country: 'Canada', province: 'Ontario', type: 'Course', level: 'Undergraduate Diploma',
    courseName: 'College Diploma - Early Childhood Education (0003)',
    universityName: 'Conestoga College - Doon', location: 'Kitchener, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $16,900', applicationFee: 'CAD $100', minDeposit: 'CAD $3,500',
    duration: '2 Years (Undergraduate Diploma)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (5.5) / PTE 53 / Duolingo 105',
    eligibility: 'Grade 12 / Canadian Study Exemption + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-11', country: 'Canada', province: 'Ontario', type: 'Course', level: 'Post Graduate Certificate',
    courseName: 'Graduate Certificate - Occupational Health, Safety and Wellness (1395)',
    universityName: 'Conestoga College - Doon', location: 'Kitchener, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $17,800', applicationFee: 'CAD $100', minDeposit: 'CAD $3,500',
    duration: '1 Year (Postgraduate Certificate)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / PTE 58 / Duolingo 115',
    eligibility: 'Bachelor’s degree / Diploma + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-12', country: 'Canada', province: 'Ontario', type: 'Course', level: "3 Years Bachelor's Degree",
    courseName: 'Bachelor of Computer Science - General (3-Year)',
    universityName: 'Algoma University - Sault Ste. Marie', location: 'Sault Ste. Marie, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $20,900', applicationFee: 'CAD $125', minDeposit: 'CAD $4,000',
    duration: '3 Years (Bachelor’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Grade 12 / College Credit Transfer + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-13', country: 'Canada', province: 'Ontario', type: 'Course', level: '4 Years Bachelor Degree',
    courseName: 'Bachelor of Computer Science - Mobile Software Engineering - Honours',
    universityName: 'Algoma University - Sault Ste. Marie', location: 'Sault Ste. Marie, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $20,900', applicationFee: 'CAD $125', minDeposit: 'CAD $4,000',
    duration: '4 Years (Honours Bachelor’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Grade 12 / Onshore Transfer Credits + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-14', country: 'Canada', province: 'Ontario', type: 'Course', level: '4 Years Bachelor Degree',
    courseName: 'Bachelor of Science - Computer Science - Honours',
    universityName: 'Algoma University - Sault Ste. Marie', location: 'Sault Ste. Marie, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $20,900', applicationFee: 'CAD $125', minDeposit: 'CAD $4,000',
    duration: '4 Years (Honours Bachelor’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Grade 12 / Onshore Credit Transfer + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-15', country: 'Canada', province: 'Ontario', type: 'Course', level: "3 Years Bachelor's Degree",
    courseName: 'Bachelor of Computer Science - General (3-Year)',
    universityName: 'Algoma University - Brampton', location: 'Brampton, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $21,500', applicationFee: 'CAD $125', minDeposit: 'CAD $4,000',
    duration: '3 Years (Bachelor’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Grade 12 / Onshore College Credit Transfer + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-16', country: 'Canada', province: 'Ontario', type: 'Course', level: '4 Years Bachelor Degree',
    courseName: 'Bachelor of Science - Environmental Science - Honours',
    universityName: 'Algoma University - Sault Ste. Marie', location: 'Sault Ste. Marie, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $20,900', applicationFee: 'CAD $125', minDeposit: 'CAD $4,000',
    duration: '4 Years (Honours Bachelor’s Degree)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (6.0) / PTE 60 / Duolingo 110',
    eligibility: 'Grade 12 Science / Transfer Credits + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-17', country: 'Canada', province: 'Alberta', type: 'Course', level: 'Undergraduate Diploma',
    courseName: 'College Diploma - Transport and Heavy Equipment Technology (Optional Co-op)',
    universityName: 'Southern Alberta Institute of Technology (SAIT)', location: 'Calgary, Alberta', currency: 'CAD',
    tuitionFeePerYear: 'CAD $22,400', applicationFee: 'CAD $150', minDeposit: 'CAD $3,500',
    duration: '2 Years (Undergraduate Diploma)', intakes: 'Jan 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.0 (6.0) / PTE 53 / Duolingo 105',
    eligibility: 'Grade 12 Math & English + Valid Study Permit (PGWP Eligible)'
  },
  {
    id: 'ca-1', country: 'Canada', province: 'Ontario', type: 'Course', level: 'Post Graduate Certificate',
    courseName: 'Post-Graduate Certificate in Project Management',
    universityName: 'Conestoga College', location: 'Kitchener / Waterloo, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $17,800', applicationFee: 'CAD $100', minDeposit: 'CAD $3,500',
    duration: '1 Year (2 Semesters)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / PTE 58 or Canadian DLI Study Exemption',
    eligibility: 'Bachelor’s degree / Diploma + Valid Canadian Study Permit & IRCC DLI Update'
  },
  {
    id: 'ca-2', country: 'Canada', province: 'British Columbia', type: 'Course', level: "Master's Degree",
    courseName: 'Master of Business Administration (MBA)',
    universityName: 'University Canada West (UCW)', location: 'Vancouver, British Columbia', currency: 'CAD',
    tuitionFeePerYear: 'CAD $23,400', applicationFee: 'CAD $150', minDeposit: 'CAD $7,900',
    duration: '2 Years', intakes: 'Jan 2027 / Apr 2027 / Jul 2027 / Oct 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / Duolingo 115 or Canadian Degree Waiver',
    eligibility: 'Bachelor’s degree (GPA 3.00 / 60%+) + Valid Study Permit (PAL Exempt for Master’s)'
  },
  {
    id: 'ca-3', country: 'Canada', province: 'Ontario', type: 'Course', level: 'Post Graduate Diploma',
    courseName: 'Post-Graduate Diploma in Supply Chain Management',
    universityName: 'Humber Polytechnic', location: 'Toronto, Ontario', currency: 'CAD',
    tuitionFeePerYear: 'CAD $19,600', applicationFee: 'CAD $100', minDeposit: 'CAD $4,000',
    duration: '1 Year (2 Semesters)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / PTE 60 or Onshore Canadian Transcript Waiver',
    eligibility: 'Bachelor’s degree + Valid Study Permit & New PAL (if required for DLI change)'
  },
  {
    id: 'ca-4', country: 'Canada', province: 'British Columbia', type: 'Course', level: "Master's Degree",
    courseName: 'Master of Science in Applied Computing (MScAC)',
    universityName: 'New York Institute of Technology (NYIT Vancouver)', location: 'Vancouver, British Columbia', currency: 'CAD',
    tuitionFeePerYear: 'CAD $26,500', applicationFee: 'CAD $100', minDeposit: 'CAD $6,500',
    duration: '2 Years', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 / PTE 58 / Duolingo 115',
    eligibility: 'Bachelor’s in CS/IT/Engineering (2.85 GPA+) + Valid Canadian Study Permit'
  },
  {
    id: 'ca-5', country: 'Canada', province: 'British Columbia', type: 'Course', level: 'Post Graduate Diploma',
    courseName: 'Post-Degree Diploma in Data Analytics',
    universityName: 'Douglas College', location: 'New Westminster, British Columbia', currency: 'CAD',
    tuitionFeePerYear: 'CAD $20,400', applicationFee: 'CAD $100', minDeposit: 'CAD $4,500',
    duration: '2 Years (4 Semesters)', intakes: 'Jan 2027 / May 2027 / Sep 2027',
    englishRequirement: 'IELTS 6.5 (6.0) / PTE 56 or 1 Year Canadian Study Waiver',
    eligibility: 'Bachelor’s degree + Valid Study Permit & Transcripts'
  },
];

const CANADA_INSTITUTIONS = [
  ['Seneca Polytechnic', 'Toronto, Ontario', 'Ontario', 'College'],
  ['Humber Polytechnic', 'Toronto, Ontario', 'Ontario', 'College'],
  ['George Brown College', 'Toronto, Ontario', 'Ontario', 'College'],
  ['Centennial College', 'Toronto, Ontario', 'Ontario', 'College'],
  ['Sheridan College', 'Brampton / Oakville, Ontario', 'Ontario', 'College'],
  ['Conestoga College', 'Kitchener / Waterloo, Ontario', 'Ontario', 'College'],
  ['Fanshawe College', 'London, Ontario', 'Ontario', 'College'],
  ['Mohawk College', 'Hamilton, Ontario', 'Ontario', 'College'],
  ['Algonquin College', 'Ottawa, Ontario', 'Ontario', 'College'],
  ['Niagara College', 'Welland / Niagara, Ontario', 'Ontario', 'College'],
  ['Georgian College', 'Barrie, Ontario', 'Ontario', 'College'],
  ['Durham College', 'Oshawa, Ontario', 'Ontario', 'College'],
  ['St. Clair College', 'Windsor, Ontario', 'Ontario', 'College'],
  ['Lambton College', 'Sarnia / Mississauga, Ontario', 'Ontario', 'College'],
  ['Toronto Metropolitan University (TMU)', 'Toronto, Ontario', 'Ontario', 'University'],
  ['York University', 'Toronto, Ontario', 'Ontario', 'University'],
  ['University of Waterloo', 'Waterloo, Ontario', 'Ontario', 'University'],
  ['Western University', 'London, Ontario', 'Ontario', 'University'],
  ['University of Ottawa', 'Ottawa, Ontario', 'Ontario', 'University'],
  ['Carleton University', 'Ottawa, Ontario', 'Ontario', 'University'],
  ['Brock University', 'St. Catharines, Ontario', 'Ontario', 'University'],
  ['University of Windsor', 'Windsor, Ontario', 'Ontario', 'University'],
  ['Lakehead University', 'Thunder Bay / Orillia, Ontario', 'Ontario', 'University'],
  ['Trent University', 'Peterborough / Durham, Ontario', 'Ontario', 'University'],
  ['University of British Columbia (UBC)', 'Vancouver, British Columbia', 'British Columbia', 'University'],
  ['Simon Fraser University (SFU)', 'Burnaby / Surrey, British Columbia', 'British Columbia', 'University'],
  ['University of Victoria', 'Victoria, British Columbia', 'British Columbia', 'University'],
  ['Thompson Rivers University', 'Kamloops, British Columbia', 'British Columbia', 'University'],
  ['Kwantlen Polytechnic University (KPU)', 'Surrey, British Columbia', 'British Columbia', 'University'],
  ['University of the Fraser Valley (UFV)', 'Abbotsford, British Columbia', 'British Columbia', 'University'],
  ['Vancouver Island University (VIU)', 'Nanaimo, British Columbia', 'British Columbia', 'University'],
  ['Royal Roads University', 'Victoria, British Columbia', 'British Columbia', 'University'],
  ['British Columbia Institute of Technology (BCIT)', 'Burnaby, British Columbia', 'British Columbia', 'College'],
  ['Langara College', 'Vancouver, British Columbia', 'British Columbia', 'College'],
  ['Douglas College', 'New Westminster, British Columbia', 'British Columbia', 'College'],
  ['Camosun College', 'Victoria, British Columbia', 'British Columbia', 'College'],
  ['University of Alberta', 'Edmonton, Alberta', 'Alberta', 'University'],
  ['University of Calgary', 'Calgary, Alberta', 'Alberta', 'University'],
  ['University of Lethbridge', 'Lethbridge, Alberta', 'Alberta', 'University'],
  ['MacEwan University', 'Edmonton, Alberta', 'Alberta', 'University'],
  ['Mount Royal University', 'Calgary, Alberta', 'Alberta', 'University'],
  ['Northern Alberta Institute of Technology (NAIT)', 'Edmonton, Alberta', 'Alberta', 'College'],
  ['Southern Alberta Institute of Technology (SAIT)', 'Calgary, Alberta', 'Alberta', 'College'],
  ['Bow Valley College', 'Calgary, Alberta', 'Alberta', 'College'],
  ['NorQuest College', 'Edmonton, Alberta', 'Alberta', 'College'],
  ['Concordia University', 'Montreal, Quebec', 'Quebec', 'University'],
  ['McGill University', 'Montreal, Quebec', 'Quebec', 'University'],
  ["Bishop's University", 'Sherbrooke, Quebec', 'Quebec', 'University'],
  ['Herzing College Montreal', 'Montreal, Quebec', 'Quebec', 'College'],
  ['LaSalle College Montreal', 'Montreal, Quebec', 'Quebec', 'College'],
  ['University of Manitoba', 'Winnipeg, Manitoba', 'Manitoba', 'University'],
  ['University of Winnipeg', 'Winnipeg, Manitoba', 'Manitoba', 'University'],
  ['Brandon University', 'Brandon, Manitoba', 'Manitoba', 'University'],
  ['Red River College Polytechnic', 'Winnipeg, Manitoba', 'Manitoba', 'College'],
  ['Assiniboine College', 'Brandon, Manitoba', 'Manitoba', 'College'],
  ['University of Saskatchewan', 'Saskatoon, Saskatchewan', 'Saskatchewan', 'University'],
  ['University of Regina', 'Regina, Saskatchewan', 'Saskatchewan', 'University'],
  ['Saskatchewan Polytechnic', 'Saskatoon / Regina, Saskatchewan', 'Saskatchewan', 'College'],
  ['Dalhousie University', 'Halifax, Nova Scotia', 'Nova Scotia', 'University'],
  ["Saint Mary's University", 'Halifax, Nova Scotia', 'Nova Scotia', 'University'],
  ['Cape Breton University (CBU)', 'Sydney, Nova Scotia', 'Nova Scotia', 'University'],
  ['Nova Scotia Community College (NSCC)', 'Halifax, Nova Scotia', 'Nova Scotia', 'College'],
  ['University of New Brunswick (UNB)', 'Fredericton / Saint John, New Brunswick', 'New Brunswick', 'University'],
  ['New Brunswick Community College (NBCC)', 'Fredericton / Moncton, New Brunswick', 'New Brunswick', 'College'],
  ['University of Prince Edward Island (UPEI)', 'Charlottetown, Prince Edward Island', 'Prince Edward Island', 'University'],
  ['Memorial University of Newfoundland', "St. John's, Newfoundland and Labrador", 'Newfoundland and Labrador', 'University'],
];

const PROGRAMS_BY_LEVEL = {
  'Undergraduate Diploma': ['Diploma in Business Administration', 'Diploma in Computer Programming', 'Diploma in Early Childhood Education', 'Diploma in Hospitality & Tourism Management', 'Diploma in Supply Chain & Logistics'],
  'Undergraduate Advanced Diploma': ['Advanced Diploma in Software Engineering Technology', 'Advanced Diploma in Civil Engineering Technology', 'Advanced Diploma in Graphic & Digital Design', 'Advanced Diploma in Mechanical Engineering Technology'],
  "3 Years Bachelor's Degree": ['Bachelor of Arts - General (3-Year)', 'Bachelor of Science - General (3-Year)', 'Bachelor of Computer Science - General (3-Year)', 'Bachelor of Commerce - General (3-Year)'],
  'Topup Degree': ['Bachelor of Business Administration (Top-Up Degree)', 'Bachelor of Science in Computing (Top-Up Degree)', 'Bachelor of Technology - Applied Management (Top-Up)'],
  '4 Years Bachelor Degree': ['Bachelor of Computer Science (Honours)', 'Bachelor of Business Administration (Honours)', 'Bachelor of Engineering - Software / Civil', 'Bachelor of Science - Data Science', 'Bachelor of Science in Nursing (BScN)'],
  'Post Graduate Diploma': ['Post-Graduate Diploma in Project Management', 'Post-Graduate Diploma in Data Analytics', 'Post-Graduate Diploma in Supply Chain Management', 'Post-Graduate Diploma in Cybersecurity'],
  'Post Graduate Certificate': ['Graduate Certificate in Human Resources Management', 'Graduate Certificate in Digital Marketing', 'Graduate Certificate in Global Business Management', 'Graduate Certificate in Healthcare Administration'],
  "Master's Degree": ['Master of Business Administration (MBA)', 'Master of Science in Computer Science', 'Master of Engineering (MEng)', 'Master of Science in Data Analytics'],
  'Doctoral/PhD': ['PhD in Computer Science', 'PhD in Engineering', 'PhD in Business & Management', 'PhD in Health Sciences'],
};

const GENERATED_CANADA_COURSES = [];
let caGenId = 100;

for (const [name, location, province, kind] of CANADA_INSTITUTIONS) {
  const levels =
    kind === 'College'
      ? ['Undergraduate Diploma', 'Undergraduate Advanced Diploma', 'Topup Degree', 'Post Graduate Diploma', 'Post Graduate Certificate']
      : ["3 Years Bachelor's Degree", 'Topup Degree', '4 Years Bachelor Degree', 'Post Graduate Diploma', "Master's Degree", 'Doctoral/PhD'];

  for (const level of levels) {
    const list = (PROGRAMS_BY_LEVEL[level] || []).slice(0, kind === 'College' ? 4 : 3);
    const isGradOrDoc = level.includes('Master') || level.includes('Post Graduate') || level.includes('PhD');

    for (const courseName of list) {
      GENERATED_CANADA_COURSES.push({
        id: `ca-${caGenId++}`,
        country: 'Canada',
        province,
        type: 'Course',
        level,
        courseName,
        universityName: name,
        location,
        currency: 'CAD',
        tuitionFeePerYear: isGradOrDoc ? 'CAD $21,500' : 'CAD $17,800',
        applicationFee: 'CAD $100',
        minDeposit: isGradOrDoc ? 'CAD $5,000' : 'CAD $3,500',
        duration:
          level === 'Doctoral/PhD' ? '3–4 Years (Doctoral/PhD)'
          : level === '4 Years Bachelor Degree' ? '4 Years (4 Years Bachelor Degree)'
          : level === "3 Years Bachelor's Degree" ? '3 Years (3 Years Bachelor’s Degree)'
          : level === 'Undergraduate Advanced Diploma' ? '3 Years (Undergraduate Advanced Diploma)'
          : level === 'Topup Degree' ? '1–2 Years (Topup Degree)'
          : level === 'Post Graduate Certificate' ? '1 Year (Post Graduate Certificate)'
          : level === 'Post Graduate Diploma' ? '1–2 Years (Post Graduate Diploma)'
          : '1–2 Years (Undergraduate Diploma)',
        intakes: 'Jan 2027 / May 2027 / Sep 2027',
        englishRequirement: isGradOrDoc ? 'IELTS 6.5 (6.0) / PTE 58 / Duolingo 115' : 'IELTS 6.0 (5.5) / PTE 53 / Duolingo 105',
        eligibility: isGradOrDoc ? 'Relevant Degree/Diploma + Valid Canadian Study Permit / Transfer Eligible' : 'Grade 12 / Onshore Transfer Credits + Valid Canadian Study Permit',
      });
    }
  }
}

const OTHER_COUNTRY_COURSES = [
  { id: 'uk-1', country: 'UK', type: 'Course', courseName: 'LLM Legal Practice (SQE1 & 2)', universityName: 'The University of Law', location: 'London, Birmingham, Manchester, Leeds', currency: 'GBP', tuitionFeePerYear: '£18,050', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,000', duration: '1 Year', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or MOI / Class 12 English Waiver', eligibility: 'Bachelor’s degree (2:2 or above) + Valid UK Student Visa / Graduate Route' },
  { id: 'uk-1b', country: 'UK', type: 'Course', courseName: 'LLM Master of Laws (General)', universityName: 'The University of Law', location: 'London / Birmingham / Manchester / Leeds', currency: 'GBP', tuitionFeePerYear: '£19,600 (Outside London: £18,250)', applicationFee: '£0 (No Application Fee)', minDeposit: '£250 (per fee schedule)', duration: '12–24 Months', intakes: 'Feb 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or MOI / Class 12 English Waiver', eligibility: 'Bachelor’s degree (2:2 or above) + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-1c', country: 'UK', type: 'Course', courseName: 'Postgraduate Diploma Law (PGDL)', universityName: 'The University of Law', location: 'London / Birmingham / Manchester / Leeds', currency: 'GBP', tuitionFeePerYear: '£13,150 (Outside London: £12,200)', applicationFee: '£0 (No Application Fee)', minDeposit: '£250 (per fee schedule)', duration: '1 Year Full-Time', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or MOI / Class 12 English Waiver', eligibility: 'Non-law Bachelor’s degree + Valid UK Student Visa / Onshore Course Switch' },
  { id: 'uk-2', country: 'UK', type: 'Course', courseName: 'MSc International Business Management', universityName: 'Regent College London', location: 'London (Wembley / Holborn)', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,000', duration: '1 Year', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'MOI / Class 12 English Waiver (70%+) or IELTS 6.0', eligibility: 'Bachelor’s degree (50%+) + Onshore UK Visa / Course Transfer Eligible' },
  { id: 'uk-2b', country: 'UK', type: 'Course', courseName: 'MBA Business Administration', universityName: 'Regent College London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,000', duration: '12–15 Months', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.0+ / PTE 59+ or Class 12 / MOI Waiver', eligibility: 'Bachelor’s degree + Onshore UK Student Visa / Course Transfer Eligible' },
  { id: 'uk-2c', country: 'UK', type: 'Course', courseName: 'MSc Software Engineering', universityName: 'Regent College London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,000', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0+ / PTE 59+ or Class 12 / MOI Waiver', eligibility: 'Computing / Engineering / IT background + Valid UK Student Visa' },
  { id: 'uk-2d', country: 'UK', type: 'Course', courseName: 'LLM International Business Law', universityName: 'Regent College London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,000', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0+ / PTE 59+ or Class 12 / MOI Waiver', eligibility: 'Bachelor’s degree + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-3', country: 'UK', type: 'Course', courseName: 'MSc Data Analytics & Technologies', universityName: 'University of Greater Manchester', location: 'Bolton, Greater Manchester', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (55%+) + Valid UK BRP / eVisa' },
  { id: 'uk-3b', country: 'UK', type: 'Course', courseName: 'MSc International Management', universityName: 'University of Greater Manchester', location: 'Bolton, Greater Manchester', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or Class 12 English Waiver', eligibility: 'Bachelor’s degree + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-3c', country: 'UK', type: 'Course', courseName: 'MBA (Master of Business Administration)', universityName: 'University of Greater Manchester', location: 'Bolton, Greater Manchester', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or Class 12 English Waiver', eligibility: 'Bachelor’s degree + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-3d', country: 'UK', type: 'Course', courseName: 'MSc Cyber Security', universityName: 'University of Greater Manchester', location: 'Bolton, Greater Manchester', currency: 'GBP', tuitionFeePerYear: '£17,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or Class 12 English Waiver', eligibility: 'Computing / IT / Tech background + Valid UK Student Visa' },
  { id: 'uk-4', country: 'UK', type: 'Course', courseName: 'MBA Global Business', universityName: 'Coventry University London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£21,300', applicationFee: '£0 (No Application Fee)', minDeposit: '£4,000', duration: '1 Year', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (5.5) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (55%+) + Onshore UK Transfer Eligible' },
  { id: 'uk-4b', country: 'UK', type: 'Course', courseName: 'MSc International Business Management', universityName: 'Coventry University London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£19,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£4,000', duration: '1 Year', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (5.5) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (60%+) + Onshore UK Transfer Eligible' },
  { id: 'uk-4c', country: 'UK', type: 'Course', courseName: 'MSc Project Management', universityName: 'Coventry University London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£19,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£4,000', duration: '1 Year', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (5.5) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (60%+) + Onshore UK Transfer Eligible' },
  { id: 'uk-4d', country: 'UK', type: 'Course', courseName: 'MSc Data Science and Computational Intelligence', universityName: 'Coventry University London', location: 'London', currency: 'GBP', tuitionFeePerYear: '£19,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£4,000', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (5.5) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (60%+) + Onshore UK Transfer Eligible' },
  { id: 'uk-5', country: 'UK', type: 'Course', courseName: 'MSc Artificial Intelligence & Robotics', universityName: 'University of Hertfordshire', location: 'Hatfield, England', currency: 'GBP', tuitionFeePerYear: '£17,950', applicationFee: '£0 (No Application Fee)', minDeposit: '£5,000', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0–6.5 or Class 12 English Waiver', eligibility: 'B.Tech / BSc IT / CS (55%+) + Valid UK Student Visa' },
  { id: 'uk-5b', country: 'UK', type: 'Course', courseName: 'MSc Data Science and Analytics (with Placement)', universityName: 'University of Hertfordshire', location: 'Hatfield, England', currency: 'GBP', tuitionFeePerYear: '£17,950', applicationFee: '£0 (No Application Fee)', minDeposit: '£5,000', duration: '1–2 Years', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0–6.5 / Duolingo / PTE', eligibility: 'Bachelor’s degree + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-5c', country: 'UK', type: 'Course', courseName: 'MBA (Global Business Development)', universityName: 'University of Hertfordshire', location: 'Hatfield, England', currency: 'GBP', tuitionFeePerYear: '£17,950', applicationFee: '£0 (No Application Fee)', minDeposit: '£5,000', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0–6.5 / Duolingo / PTE', eligibility: 'Bachelor’s degree + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-5d', country: 'UK', type: 'Course', courseName: 'MSc International Business', universityName: 'University of Hertfordshire', location: 'Hatfield, England', currency: 'GBP', tuitionFeePerYear: '£17,950', applicationFee: '£0 (No Application Fee)', minDeposit: '£5,000', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0–6.5 / Duolingo / PTE', eligibility: 'Bachelor’s degree + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-6', country: 'UK', type: 'Course', courseName: 'MSc Project Management', universityName: 'University of East London', location: 'London (Docklands)', currency: 'GBP', tuitionFeePerYear: '£18,900', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / May 2027 / Sep 2027', englishRequirement: 'IELTS 6.0 (6.0 W/S) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (55%+) + Onshore UK Visa Transfer' },
  { id: 'uk-6b', country: 'UK', type: 'Course', courseName: 'MSc Data Science', universityName: 'University of East London', location: 'London (Docklands)', currency: 'GBP', tuitionFeePerYear: '£17,220', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0 (6.0 W/S) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (55%+) + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-6c', country: 'UK', type: 'Course', courseName: 'MSc Cyber Security Engineering', universityName: 'University of East London', location: 'London (Docklands)', currency: 'GBP', tuitionFeePerYear: '£17,220', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0 (6.0 W/S) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (55%+) + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-6d', country: 'UK', type: 'Course', courseName: 'MBA (Master of Business Administration)', universityName: 'University of East London', location: 'London (Docklands)', currency: 'GBP', tuitionFeePerYear: '£19,500', applicationFee: '£0 (No Application Fee)', minDeposit: '£3,500', duration: '1 Year (2 Years with Placement)', intakes: 'Jan 2027 / Sep 2027', englishRequirement: 'IELTS 6.0 (6.0 W/S) or Class 12 English Waiver', eligibility: 'Bachelor’s degree (55%+) + Valid UK Student Visa / Onshore Transfer' },
  { id: 'uk-7', country: 'UK', type: 'Course', courseName: 'Master of Research (MRes)', universityName: 'York St John University', location: 'York / London Campus', currency: 'GBP', tuitionFeePerYear: '£11,800 (2026–27) / £12,000 (2027 entry)', applicationFee: '£0 (No Application Fee)', minDeposit: 'Check Offer / CAS Terms', duration: '1 Year Full-Time', intakes: 'Feb 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (min 6.0) or equivalent / English waiver', eligibility: 'Bachelor’s degree (2:2 or equivalent) + Research proposal / interview as applicable', spouseAllowed: true, spouseBadge: 'Spouse Allowed' },
  { id: 'au-1', country: 'Australia', type: 'Course', courseName: 'Master of Information Technology', universityName: 'Flinders University', location: 'Adelaide, South Australia', currency: 'AUD', tuitionFeePerYear: 'AUD $37,500', applicationFee: 'AUD $0 (No Application Fee)', minDeposit: 'AUD $12,000', duration: '2 Years', intakes: 'Feb 2027 / Jul 2027', englishRequirement: 'IELTS 6.5 (6.0) / PTE 58 or Australian Study Exemption', eligibility: 'Bachelor’s degree + Subclass 500 Visa (6+ months principal course or Release Letter)' },
  { id: 'au-2', country: 'Australia', type: 'Course', courseName: 'Master of Business Administration (MBA)', universityName: 'Torrens University Australia', location: 'Sydney, Melbourne, Brisbane, Adelaide', currency: 'AUD', tuitionFeePerYear: 'AUD $31,200', applicationFee: 'AUD $0 (No Application Fee)', minDeposit: 'AUD $9,500', duration: '2 Years', intakes: 'Feb 2027 / Jun 2027 / Sep 2027', englishRequirement: 'IELTS 6.5 (6.0) / PTE 58 or Onshore AQF Study Waiver', eligibility: 'Bachelor’s degree (AQF Level 7) + Genuine Student (GS) & Release Letter if <6 months' },
  { id: 'au-3', country: 'Australia', type: 'Course', courseName: 'Master of Data Science & Analytics', universityName: 'Swinburne University of Technology', location: 'Melbourne, Victoria', currency: 'AUD', tuitionFeePerYear: 'AUD $38,400', applicationFee: 'AUD $0 (No Application Fee)', minDeposit: 'AUD $11,500', duration: '2 Years', intakes: 'Feb 2027 / Jul 2027', englishRequirement: 'IELTS 6.5 (6.0) / PTE 58', eligibility: 'Bachelor’s degree (60%+) + Subclass 500 Visa / CoE Transfer' },
  { id: 'au-4', country: 'Australia', type: 'Course', courseName: 'Master of Professional Accounting (MPA)', universityName: 'Holmes Institute', location: 'Melbourne, Sydney, Brisbane, Gold Coast', currency: 'AUD', tuitionFeePerYear: 'AUD $23,600', applicationFee: 'AUD $0 (No Application Fee)', minDeposit: 'AUD $6,500', duration: '2 Years', intakes: 'Mar 2027 / Jul 2027 / Nov 2027', englishRequirement: 'IELTS 6.0 (5.5) / PTE 50 or Onshore Diploma/Degree Completion', eligibility: 'Bachelor’s degree + Subclass 500 Onshore Course Change' },
  { id: 'au-5', country: 'Australia', type: 'Course', courseName: 'Master of Engineering Management', universityName: 'Central Queensland University (CQU)', location: 'Melbourne, Sydney, Brisbane, Perth', currency: 'AUD', tuitionFeePerYear: 'AUD $34,800', applicationFee: 'AUD $0 (No Application Fee)', minDeposit: 'AUD $10,000', duration: '2 Years', intakes: 'Mar 2027 / Jul 2027 / Nov 2027', englishRequirement: 'IELTS 6.0 (6.0) / PTE 54', eligibility: 'B.Tech / Engineering Bachelor’s + Subclass 500 Visa' },
  { id: 'us-1', country: 'USA', type: 'Course', courseName: 'MS in Computer Science (STEM)', universityName: 'San Jose State University', location: 'San Jose, California', currency: 'USD', tuitionFeePerYear: 'USD $19,800', applicationFee: 'USD $70', minDeposit: 'USD $2,500', duration: '2 Years', intakes: 'Jan / Spring 2027 • Aug / Fall 2027', englishRequirement: 'IELTS 6.5 / TOEFL 80 / PTE 53 or US Study Exemption', eligibility: 'Bachelor’s degree (GPA 3.0+) + Active F-1 SEVIS I-20 Transfer Release' },
  { id: 'us-2', country: 'USA', type: 'Course', courseName: 'MS in Information Systems & Business Analytics (STEM)', universityName: 'University of Texas at Arlington', location: 'Arlington, Texas', currency: 'USD', tuitionFeePerYear: 'USD $22,400', applicationFee: 'USD $90', minDeposit: 'USD $2,000', duration: '2 Years', intakes: 'Jan / Spring 2027 • May / Summer 2027 • Aug / Fall 2027', englishRequirement: 'IELTS 6.5 / TOEFL 79 / Duolingo 105', eligibility: 'Bachelor’s degree (GPA 2.75+) + Active F-1 Status & SEVIS Transfer-In Form' },
  { id: 'us-3', country: 'USA', type: 'Course', courseName: 'MBA in STEM Management & Finance', universityName: 'Westcliff University', location: 'Irvine, California / Miami, Florida', currency: 'USD', tuitionFeePerYear: 'USD $16,200', applicationFee: 'USD $50', minDeposit: 'USD $1,500', duration: '2 Years', intakes: 'Jan 2027 / Mar 2027 / May 2027 / Aug 2027', englishRequirement: 'IELTS 6.0 / Duolingo 105 or US Institution Transfer Waiver', eligibility: 'Bachelor’s degree (GPA 2.5+) + Active F-1 SEVIS Record Release' },
  { id: 'us-4', country: 'USA', type: 'Course', courseName: 'MS in Data Science & Engineering (STEM)', universityName: 'Illinois Institute of Technology', location: 'Chicago, Illinois', currency: 'USD', tuitionFeePerYear: 'USD $29,500', applicationFee: 'USD $75', minDeposit: 'USD $2,500', duration: '2 Years', intakes: 'Jan / Spring 2027 • Aug / Fall 2027', englishRequirement: 'IELTS 6.5 / TOEFL 80 / Duolingo 115', eligibility: 'Bachelor’s degree (GPA 3.0+) + F-1 SEVIS Transfer within 60-day grace period' },
  { id: 'us-5', country: 'USA', type: 'Course', courseName: 'MS in Cyber Security & Networks (STEM)', universityName: 'University of New Haven', location: 'West Haven, Connecticut', currency: 'USD', tuitionFeePerYear: 'USD $21,900', applicationFee: 'USD $50', minDeposit: 'USD $2,000', duration: '2 Years', intakes: 'Jan / Spring 2027 • Aug / Fall 2027', englishRequirement: 'IELTS 6.0 / TOEFL 75 / Duolingo 105 / PTE 50', eligibility: 'Bachelor’s degree (GPA 2.5+) + Active F-1 SEVIS I-20 Release' },
];

export const UNIVERSITIES_DATA = [
  ...CORE_CANADA_COURSES,
  ...GENERATED_CANADA_COURSES,
  ...OTHER_COUNTRY_COURSES,
];
