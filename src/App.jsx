import React, { useState, useEffect, useMemo } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Upload,
  Download,
  CheckCircle2,
  Building2,
  ArrowRight,
  Lock,
  LogOut,
  Briefcase,
  Search,
  ChevronRight,
  AlertCircle,
  Sparkles,
  Check,
  X,
  Plus,
  Send,
} from 'lucide-react';
import { UNIVERSITIES_DATA } from './universitiesData';

// ============================================================================
// SUPABASE CONFIGURATION
// ============================================================================
const SUPABASE_URL = 'https://ikuagovkynpbjyieeacu.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrdWFnb3ZreW5wYmp5aWVlYWN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNzQ2NjUsImV4cCI6MjA5MTk1MDY2NX0.8T_0hN29t-0k2N1uT2F5sU1t_oN0L2nE5X1yP0tQ4Y0';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================================
// EMAIL NOTIFICATION HELPER (FORMSUBMIT)
// ============================================================================
const ADMIN_NOTIFICATION_EMAIL = 'help@onshoreadmissions.com';

async function sendFormSubmitEmail(payload) {
  try {
    await fetch(`https://formsubmit.co/ajax/${ADMIN_NOTIFICATION_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _captcha: 'false',
        _template: 'table',
        ...payload,
      }),
    });
  } catch (err) {
    console.error('FormSubmit email error:', err);
  }
}

// ============================================================================
// SUPABASE STORAGE HELPER
// ============================================================================
async function uploadFileToSupabaseStorage(file, folderPath = 'student-docs') {
  if (!file) return null;
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${folderPath}/${Date.now()}_${safeName}`;

  const { error } = await supabase.storage
    .from('portal-documents')
    .upload(filePath, file, { upsert: true });

  if (error) {
    console.error('Supabase storage upload error:', error);
    return null;
  }

  const { data } = supabase.storage
    .from('portal-documents')
    .getPublicUrl(filePath);

  return data?.publicUrl || null;
}

// ============================================================================
// LOCAL STORAGE HELPERS
// ============================================================================
function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Storage write error:', err);
  }
}

// ============================================================================
// FALLBACK COURSES (IF NOT PRESENT IN UNIVERSITIES_DATA)
// ============================================================================
const DEFAULT_COURSES_BY_COUNTRY = {
  Canada: [
    'Post-Graduate Diploma in Project Management',
    'Post-Graduate Diploma in Global Business Management',
    'Post-Graduate Certificate in Supply Chain Management',
    'Post-Graduate Certificate in Human Resources Management',
    'Post-Graduate Certificate in Cybersecurity & Threat Management',
    'Diploma in Computer Programming & Analysis',
    'Master of Business Administration (MBA)',
    'Master of Engineering (MEng)',
  ],
  USA: [
    'MS in Computer Science (STEM)',
    'MS in Data Science & Business Analytics (STEM)',
    'MS in Information Systems & Management (STEM)',
    'MS in Artificial Intelligence & Machine Learning (STEM)',
    'MS in Cybersecurity & Information Assurance (STEM)',
    'BS in Computer Science (Transfer / Freshman)',
    'Associate of Science (Community College Transfer)',
  ],
  Australia: [
    'Master of Information Technology (MIT)',
    'Master of Data Science & Analytics',
    'Master of Cybersecurity',
    'Master of Business Information Systems (MBIS)',
    'Master of Professional Accounting (MPA)',
    'Bachelor of Information Technology (BIT)',
    'Diploma of Leadership and Management (VET)',
  ],
  UK: [
    'MSc in International Business Management (with Placement)',
    'MSc in Data Science & Artificial Intelligence',
    'MSc in Cyber Security & Digital Forensics',
    'MSc in Project Management',
    'MSc in Supply Chain Management & Global Logistics',
    'BSc (Hons) Computer Science',
    'BA (Hons) Business Management',
  ],
};

const INITIAL_EMPLOYEES = [
  {
    id: 'EMP-101',
    name: 'Simranjeet Kaur',
    email: 'simran@onshoreadmissions.com',
    region: 'Canada & USA Desk',
    activeCases: 12,
  },
  {
    id: 'EMP-102',
    name: 'Rohan Malhotra',
    email: 'rohan@onshoreadmissions.com',
    region: 'Australia & UK Desk',
    activeCases: 9,
  },
];

const INITIAL_APPLICATIONS = [];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [toast, setToast] = useState(null);

  // Student Auth State
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(() =>
    safeReadJson('onshore_current_user_v1', null)
  );
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'Canada',
    password: '',
  });
  const [authLoading] = useState(false);

  // Student Profile State
  const [profileUpdated, setProfileUpdated] = useState(() =>
    safeReadJson('onshore_profile_updated_v1', false)
  );
  const [profileForm, setProfileForm] = useState(() =>
    safeReadJson('onshore_profile_form_v1', {
      fullNamePassport: '',
      dob: '',
      passportNumber: '',
      passportExpiry: '',
      nationality: 'Indian',
      altPhone: '',
      currentAddress: '',
      currentVisaType: 'Study Permit / Student Visa',
      visaExpiryDate: '',
      highestQualification: 'Bachelor Degree',
      gpaPercentage: '',
      englishExamType: 'IELTS',
      overallScore: '',
    })
  );

  // Application Form State
  const [appForm, setAppForm] = useState({
    currentCountry: 'Canada',
    targetCountry: 'Canada',
    applicationPurpose: 'College / University Change (Onshore)',
    currentInstitution: '',
    targetUniversity: '',
    course: '',
    intake: 'September 2026',
  });
  const [submittingApp] = useState(false);

  // Applications & Staff State
  const [applications, setApplications] = useState(() =>
    safeReadJson('onshore_applications_v1', INITIAL_APPLICATIONS)
  );
  const [employees, setEmployees] = useState(() =>
    safeReadJson('onshore_employees_v1', INITIAL_EMPLOYEES)
  );
  const [newEmployeeForm, setNewEmployeeForm] = useState({
    name: '',
    email: '',
    region: 'Canada & USA Desk',
  });

  // Documents & Messages State
  const [studentDocs, setStudentDocs] = useState(() =>
    safeReadJson('onshore_student_docs_v1', {})
  );
  const [offerLetters, setOfferLetters] = useState(() =>
    safeReadJson('onshore_offer_letters_v1', {})
  );
  const [docRequests, setDocRequests] = useState(() =>
    safeReadJson('onshore_doc_requests_v1', {})
  );
  const [requestNoteDrafts, setRequestNoteDrafts] = useState({});

  // Staff / Admin Portal Login & Filter State
  const [staffUnlocked, setStaffUnlocked] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [staffPasscode, setStaffPasscode] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [selectedStaffId, setSelectedStaffId] = useState('EMP-101');
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [selectedAppForDocs, setSelectedAppForDocs] = useState(null);

  const showToast = (title, message) => {
    setToast({ title, message });
    setTimeout(() => {
      setToast((prev) => (prev?.title === title ? null : prev));
    }, 4500);
  };

  // Sync applications from Supabase on mount
  useEffect(() => {
    async function loadRemoteApplications() {
      try {
        const { data, error } = await supabase
          .from('applications')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data) && data.length > 0) {
          setApplications((prev) => {
            const existingIds = new Set(prev.map((a) => a.id));
            const merged = [...prev];
            data.forEach((row) => {
              if (!existingIds.has(row.id)) {
                merged.push({
                  id: row.id,
                  student_name: row.student_name || 'Student',
                  student_email: row.student_email || '',
                  current_country: row.current_country || 'Canada',
                  target_country:
                    row.target_country || row.current_country || 'Canada',
                  application_purpose:
                    row.application_purpose || 'Onshore Transfer / Extension',
                  current_institution: row.current_institution || 'N/A',
                  target_university:
                    row.target_university ||
                    row.target_institution ||
                    'Partner Institution',
                  course: row.course || row.target_course || 'General Program',
                  intake: row.intake || 'Upcoming Intake',
                  status: row.status || 'Application Submitted',
                  assigned_to: row.assigned_to || '',
                  offer_ready: Boolean(row.offer_ready),
                  created_at:
                    row.created_at || new Date().toISOString().slice(0, 10),
                  profile: row.profile || {},
                });
              }
            });
            safeWriteJson('onshore_applications_v1', merged);
            return merged;
          });
        }
      } catch (err) {
        console.error('Supabase fetch error:', err);
      }
    }
    loadRemoteApplications();
  }, []);

  // Build Institutions & Courses map from UNIVERSITIES_DATA safely
  const { institutionsByCountry, coursesByCountry } = useMemo(() => {
    const instMap = {
      Canada: [],
      USA: [],
      Australia: [],
      UK: [],
    };
    const courseMap = {
      Canada: [...DEFAULT_COURSES_BY_COUNTRY.Canada],
      USA: [...DEFAULT_COURSES_BY_COUNTRY.USA],
      Australia: [...DEFAULT_COURSES_BY_COUNTRY.Australia],
      UK: [...DEFAULT_COURSES_BY_COUNTRY.UK],
    };

    const rawList = Array.isArray(UNIVERSITIES_DATA) ? UNIVERSITIES_DATA : [];
    rawList.forEach((item) => {
      const country = item?.country;
      if (!country || !instMap[country]) return;

      const uniName = item.universityName || item.name;
      if (uniName && !instMap[country].includes(uniName)) {
        instMap[country].push(uniName);
      }

      if (item.courseName && !courseMap[country].includes(item.courseName)) {
        courseMap[country].push(item.courseName);
      }
      if (Array.isArray(item.courses)) {
        item.courses.forEach((c) => {
          if (c && !courseMap[country].includes(c)) {
            courseMap[country].push(c);
          }
        });
      }
    });

    return { institutionsByCountry: instMap, coursesByCountry: courseMap };
  }, []);

  // Derived Country / Purpose Logic
  const isCountryChange =
    appForm.applicationPurpose === 'Country Change (Study in Another Country)' ||
    appForm.currentCountry === 'India';

  const effectiveTargetCountry = useMemo(() => {
    if (appForm.currentCountry === 'India') {
      return appForm.targetCountry === 'India'
        ? 'Canada'
        : appForm.targetCountry || 'Canada';
    }
    if (
      appForm.applicationPurpose ===
      'Country Change (Study in Another Country)'
    ) {
      return appForm.targetCountry || 'USA';
    }
    return appForm.currentCountry;
  }, [appForm.currentCountry, appForm.targetCountry, appForm.applicationPurpose]);

  const showCurrentInstitutionField =
    appForm.currentCountry !== 'India' &&
    appForm.applicationPurpose !== 'Country Change (Study in Another Country)';

  const uniqueTargetCountryInstitutions = useMemo(() => {
    const list = institutionsByCountry[effectiveTargetCountry] || [];
    return Array.from(new Set(list));
  }, [institutionsByCountry, effectiveTargetCountry]);

  const availableCoursesForSelectedUni = useMemo(() => {
    return coursesByCountry[effectiveTargetCountry] || [];
  }, [coursesByCountry, effectiveTargetCountry]);

  useEffect(() => {
    const instList = institutionsByCountry[effectiveTargetCountry] || [];
    const courseList = coursesByCountry[effectiveTargetCountry] || [];
    setAppForm((prev) => ({
      ...prev,
      targetCountry: effectiveTargetCountry,
      targetUniversity: instList.includes(prev.targetUniversity)
        ? prev.targetUniversity
        : instList[0] || '',
      course: courseList.includes(prev.course)
        ? prev.course
        : courseList[0] || '',
    }));
  }, [effectiveTargetCountry, institutionsByCountry, coursesByCountry]);

  // ============================================================================
  // HANDLERS: INSTANT AUTH (ZERO WAIT)
  // ============================================================================
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authLoading) return;

    const cleanEmail = (authForm.email || '').trim().toLowerCase();
    const derivedName =
      authMode === 'signup'
        ? (authForm.name || '').trim() || 'Student'
        : cleanEmail.split('@')[0] || 'Student';

    const userObj = {
      name: derivedName,
      email: cleanEmail,
      phone: (authForm.phone || '').trim(),
      country: authForm.country || 'Canada',
    };

    setCurrentUser(userObj);
    safeWriteJson('onshore_current_user_v1', userObj);
    setAppForm((prev) => ({
      ...prev,
      currentCountry: userObj.country,
      targetCountry: userObj.country === 'India' ? 'Canada' : userObj.country,
      applicationPurpose:
        userObj.country === 'India'
          ? 'Country Change (Study in Another Country)'
          : 'College / University Change (Onshore)',
    }));

    showToast(
      authMode === 'signup' ? 'Account Created' : 'Signed In',
      `Welcome, ${userObj.name}`
    );

    if (authMode === 'signup') {
      if (authForm.password) {
        supabase.auth
          .signUp({
            email: cleanEmail,
            password: authForm.password,
            options: {
              data: {
                full_name: userObj.name,
                phone: userObj.phone,
                country: userObj.country,
              },
            },
          })
          .catch(() => {});
      }

      supabase
        .from('student_signups')
        .insert([
          {
            full_name: userObj.name,
            name: userObj.name,
            email: userObj.email,
            phone: userObj.phone,
            country: userObj.country,
            signup_mode: 'signup',
          },
        ])
        .then(({ error }) => {
          if (error) console.error('student_signups insert error:', error);
        })
        .catch(() => {});

      sendFormSubmitEmail({
        _subject: `New Student Registration: ${userObj.name}`,
        Event_Type: 'Student Sign Up',
        Full_Name: userObj.name,
        Email: userObj.email,
        Phone: userObj.phone || 'N/A',
        Current_Country: userObj.country,
      }).catch(() => {});
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('onshore_current_user_v1');
    showToast('Signed Out', 'You have been logged out of the Student Portal.');
  };

  // ============================================================================
  // HANDLERS: PROFILE & APPLICATION (ZERO WAIT)
  // ============================================================================
  const handleProfileSave = (e) => {
    e.preventDefault();
    setProfileUpdated(true);
    safeWriteJson('onshore_profile_updated_v1', true);
    safeWriteJson('onshore_profile_form_v1', profileForm);
    showToast(
      'Profile Verified',
      'Your academic and passport details are saved. You can now submit applications.'
    );
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    if (!currentUser || submittingApp) return;
    if (!profileUpdated) {
      showToast('Profile Required', 'Please update your profile form first.');
      return;
    }

    const uniqueSuffix = `${Date.now().toString().slice(-4)}`;
    const resolvedTargetCountry = effectiveTargetCountry;
    const resolvedTargetUni =
      appForm.targetUniversity ||
      uniqueTargetCountryInstitutions[0] ||
      'Partner Institution';
    const resolvedCourse =
      appForm.course || availableCoursesForSelectedUni[0] || 'General Program';
    const resolvedCurrentInst = showCurrentInstitutionField
      ? (appForm.currentInstitution || '').trim()
      : `${appForm.currentCountry} (${appForm.applicationPurpose})`;

    const newApp = {
      id: `APP-${uniqueSuffix}`,
      student_name: profileForm.fullNamePassport || currentUser.name,
      student_email: currentUser.email,
      current_country: appForm.currentCountry,
      target_country: resolvedTargetCountry,
      application_purpose: appForm.applicationPurpose,
      current_institution: resolvedCurrentInst,
      target_university: resolvedTargetUni,
      course: resolvedCourse,
      intake: appForm.intake,
      status: 'Application Submitted',
      assigned_to: '',
      offer_ready: false,
      created_at: new Date().toISOString().slice(0, 10),
      profile: {
        ...profileForm,
        currentCountry: appForm.currentCountry,
        targetCountry: resolvedTargetCountry,
        applicationPurpose: appForm.applicationPurpose,
      },
    };

    setApplications((prev) => {
      const nextList = [newApp, ...prev];
      safeWriteJson('onshore_applications_v1', nextList);
      return nextList;
    });
    showToast('Application Submitted', `Reference ID: ${newApp.id}`);

    supabase
      .from('applications')
      .insert([
        {
          id: newApp.id,
          student_name: newApp.student_name,
          student_email: newApp.student_email,
          student_phone: profileForm.altPhone || currentUser.phone || '',
          current_country: newApp.current_country,
          current_institution: newApp.current_institution,
          target_country: resolvedTargetCountry,
          target_institution: newApp.target_university,
          target_course: newApp.course,
          target_university: newApp.target_university,
          course: newApp.course,
          intake: newApp.intake,
          status: newApp.status,
          offer_ready: false,
          profile: newApp.profile,
        },
      ])
      .then(({ error }) => {
        if (error) console.error('applications insert error:', error);
      })
      .catch(() => {});

    sendFormSubmitEmail({
      _subject: `New Application Submitted: ${newApp.id} - ${newApp.student_name}`,
      Event_Type: 'Application Submitted',
      Reference_ID: newApp.id,
      Student_Name: newApp.student_name,
      Student_Email: newApp.student_email,
      Phone: profileForm.altPhone || currentUser.phone || 'N/A',
      Current_Country: newApp.current_country,
      Target_Country: resolvedTargetCountry,
      Purpose: appForm.applicationPurpose,
      Current_Institution: showCurrentInstitutionField
        ? appForm.currentInstitution || 'N/A'
        : 'Not Applicable (Country Change / Offshore)',
      Target_Institution: newApp.target_university,
      Course: newApp.course,
      Intake: newApp.intake,
      Passport_Number: profileForm.passportNumber || 'N/A',
      English_Test: `${profileForm.englishExamType} (${profileForm.overallScore || 'N/A'})`,
    }).catch(() => {});
  };

  // ============================================================================
  // HANDLERS: DOCUMENT UPLOADS, ADMIN & EMPLOYEE ACTIONS
  // ============================================================================
  const handleStudentDocUpload = async (appId, docType, file) => {
    if (!file) return;
    showToast('Uploading Document...', `Uploading ${file.name}...`);

    const publicUrl = await uploadFileToSupabaseStorage(
      file,
      `student-docs/${appId}`
    );

    const fileRecord = {
      name: file.name,
      url: publicUrl || URL.createObjectURL(file),
      uploadedAt: new Date().toLocaleDateString(),
    };

    setStudentDocs((prev) => {
      const updated = {
        ...prev,
        [appId]: {
          ...(prev[appId] || {}),
          [docType]: fileRecord,
        },
      };
      safeWriteJson('onshore_student_docs_v1', updated);
      return updated;
    });

    showToast(
      'Document Uploaded',
      `${docType} (${file.name}) saved to cloud storage.`
    );
  };

  const handleOfferLetterUpload = async (appId, file) => {
    if (!file) return;
    showToast('Uploading Offer Letter...', `Uploading ${file.name}...`);

    const publicUrl = await uploadFileToSupabaseStorage(
      file,
      `offer-letters/${appId}`
    );

    const offerRecord = {
      name: file.name,
      url: publicUrl || URL.createObjectURL(file),
      uploadedAt: new Date().toLocaleDateString(),
    };

    setOfferLetters((prev) => {
      const updated = { ...prev, [appId]: offerRecord };
      safeWriteJson('onshore_offer_letters_v1', updated);
      return updated;
    });

    setApplications((prev) => {
      const updated = prev.map((app) =>
        app.id === appId
          ? { ...app, status: 'Offer Letter Issued', offer_ready: true }
          : app
      );
      safeWriteJson('onshore_applications_v1', updated);
      return updated;
    });

    supabase
      .from('applications')
      .update({ status: 'Offer Letter Issued', offer_ready: true })
      .eq('id', appId)
      .catch(() => {});

    showToast(
      'Offer Letter Published',
      `Student can now download ${file.name} from their portal.`
    );
  };

  const handleStatusChange = (appId, newStatus) => {
    setApplications((prev) => {
      const updated = prev.map((app) =>
        app.id === appId ? { ...app, status: newStatus } : app
      );
      safeWriteJson('onshore_applications_v1', updated);
      return updated;
    });

    supabase
      .from('applications')
      .update({ status: newStatus })
      .eq('id', appId)
      .catch(() => {});

    showToast('Status Updated', `${appId} marked as "${newStatus}".`);
  };

  const handleAssignEmployee = (appId, employeeId) => {
    setApplications((prev) => {
      const updated = prev.map((app) =>
        app.id === appId ? { ...app, assigned_to: employeeId } : app
      );
      safeWriteJson('onshore_applications_v1', updated);
      return updated;
    });

    supabase
      .from('applications')
      .update({ assigned_to: employeeId })
      .eq('id', appId)
      .catch(() => {});

    const emp = employees.find((e) => e.id === employeeId);
    showToast(
      'Case Assigned',
      `Assigned ${appId} to ${emp ? emp.name : employeeId}.`
    );
  };

  const handleSendDocRequest = (appId) => {
    const note = (requestNoteDrafts[appId] || '').trim();
    if (!note) return;

    setDocRequests((prev) => {
      const updated = {
        ...prev,
        [appId]: [
          ...(prev[appId] || []),
          {
            id: Date.now(),
            text: note,
            date: new Date().toLocaleDateString(),
          },
        ],
      };
      safeWriteJson('onshore_doc_requests_v1', updated);
      return updated;
    });

    setRequestNoteDrafts((prev) => ({ ...prev, [appId]: '' }));
    showToast('Request Sent', 'Message posted to Student Dashboard.');
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!newEmployeeForm.name.trim() || !newEmployeeForm.email.trim()) return;
    const newEmp = {
      id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
      name: newEmployeeForm.name.trim(),
      email: newEmployeeForm.email.trim(),
      region: newEmployeeForm.region,
      activeCases: 0,
    };
    setEmployees((prev) => {
      const updated = [...prev, newEmp];
      safeWriteJson('onshore_employees_v1', updated);
      return updated;
    });
    setNewEmployeeForm({ name: '', email: '', region: 'Canada & USA Desk' });
    showToast('Counsellor Added', `${newEmp.name} added to staff directory.`);
  };

  const myStudentApplications = useMemo(() => {
    if (!currentUser) return [];
    return applications.filter(
      (a) =>
        a.student_email?.toLowerCase() === currentUser.email?.toLowerCase()
    );
  }, [applications, currentUser]);

  const filteredAllApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesCountry =
        countryFilter === 'All' ||
        app.current_country === countryFilter ||
        app.target_country === countryFilter;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        !q ||
        app.student_name?.toLowerCase().includes(q) ||
        app.id?.toLowerCase().includes(q) ||
        app.target_university?.toLowerCase().includes(q);
      return matchesCountry && matchesQuery;
    });
  }, [applications, countryFilter, searchQuery]);

  const assignedStaffApplications = useMemo(() => {
    return applications.filter((a) => a.assigned_to === selectedStaffId);
  }, [applications, selectedStaffId]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 flex flex-col font-sans">
      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-50 sm:max-w-sm bg-slate-900 text-white px-4 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-sm min-w-0">
            <p className="font-semibold text-white break-words">{toast.title}</p>
            <p className="text-slate-300 text-xs mt-0.5 break-words">{toast.message}</p>
          </div>
        </div>
      )}

      {/* MOBILE-FRIENDLY STICKY HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:h-16 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2 text-left group shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-lg block leading-none">
                Onshore Admissions
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium">
                Canada • USA • Aus • UK
              </span>
            </div>
          </button>

          <nav className="flex items-center gap-1 overflow-x-auto max-w-full py-0.5">
            <button
              onClick={() => setActiveView('home')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                activeView === 'home'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveView('student')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                activeView === 'student'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => setActiveView('employee')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                activeView === 'employee'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Staff
            </button>
            <button
              onClick={() => setActiveView('admin')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                activeView === 'admin'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Admin
            </button>
          </nav>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* HOME VIEW                                                            */}
      {/* ==================================================================== */}
      {activeView === 'home' && (
        <main className="flex-1">
          <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-12 sm:py-24 px-4">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 sm:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 text-[11px] sm:text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Onshore Transfers, Extensions & Country Changes</span>
                </div>
                <h1 className="text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  College & University Admissions Across{' '}
                  <span className="text-blue-400">
                    Canada, USA, Australia & UK
                  </span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-lg max-w-2xl leading-relaxed">
                  Apply onshore or from India to switch institutions, extend
                  studies, or change countries with fast digital processing.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    onClick={() => setActiveView('student')}
                    className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-blue-600/25 transition"
                  >
                    Launch Student Portal
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setAuthMode('signup');
                      setActiveView('student');
                    }}
                    className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition"
                  >
                    Create Free Account
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-5 sm:p-8 space-y-4 sm:space-y-5">
                <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  Why Students Apply With Us
                </h2>
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Onshore College & University Transfers
                      </p>
                      <p className="text-slate-300 text-xs mt-0.5">
                        Switch institutions in Canada, USA, Australia, or UK
                        smoothly.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Study Permit & Visa Extensions
                      </p>
                      <p className="text-slate-300 text-xs mt-0.5">
                        Enroll in next-level diplomas, Master’s, or degree
                        programs on time.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Country Change & Offshore Applications
                      </p>
                      <p className="text-slate-300 text-xs mt-0.5">
                        Apply from India or move between destinations in one
                        portal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 py-12">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-xl sm:text-3xl font-bold text-slate-900">
                Partner Colleges & Universities
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1.5">
                Browse verified institutions inside the Student Portal.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {[
                {
                  country: 'Canada',
                  count: `${institutionsByCountry.Canada.length} Institutions`,
                  desc: 'Public colleges, polytechnics & universities across Canada.',
                },
                {
                  country: 'USA',
                  count: `${institutionsByCountry.USA.length} Institutions`,
                  desc: 'STEM Master’s universities & community colleges.',
                },
                {
                  country: 'Australia',
                  count: `${institutionsByCountry.Australia.length} Institutions`,
                  desc: 'Universities & VET diploma providers across Australia.',
                },
                {
                  country: 'UK',
                  count: `${institutionsByCountry.UK.length} Institutions`,
                  desc: 'UK universities & career-focused degree programs.',
                },
              ].map((item) => (
                <div
                  key={item.country}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-bold text-base text-slate-900">
                        {item.country}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        {item.count}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveView('student')}
                    className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    Apply for {item.country}{' '}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* ==================================================================== */}
      {/* STUDENT PORTAL                                                       */}
      {/* ==================================================================== */}
      {activeView === 'student' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-6 sm:py-10">
          {!currentUser ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8">
              <div className="flex p-1 bg-slate-100 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                    authMode === 'login'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  Student Login
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('signup')}
                  className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition ${
                    authMode === 'signup'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                {authMode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sahib Singh"
                        value={authForm.name}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, name: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +1 416 555 0199"
                        value={authForm.phone}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, phone: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Current Study Country
                      </label>
                      <select
                        value={authForm.country}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, country: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        <option value="Canada">Canada</option>
                        <option value="USA">USA</option>
                        <option value="Australia">Australia</option>
                        <option value="UK">UK</option>
                        <option value="India">India (Offshore)</option>
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="student@email.com"
                    value={authForm.email}
                    onChange={(e) =>
                      setAuthForm({ ...authForm, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Password (Min. 6 characters)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={authForm.password}
                    onChange={(e) =>
                      setAuthForm({ ...authForm, password: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition shadow-sm"
                >
                  {authMode === 'signup' ? 'Create Student Account' : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    Student Dashboard
                  </span>
                  <h1 className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
                    Welcome, {currentUser.name}
                  </h1>
                  <p className="text-xs text-slate-500 truncate">
                    {currentUser.email} • {currentUser.country}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full sm:w-auto justify-center px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>

              {/* STEP 1: PROFILE */}
              <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-blue-600 shrink-0" />
                      <span>Step 1: Student Profile</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Save your details before submitting an application.
                    </p>
                  </div>
                  {profileUpdated && (
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>

                <form
                  onSubmit={handleProfileSave}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name (As per Passport) *
                    </label>
                    <input
                      type="text"
                      required
                      value={profileForm.fullNamePassport}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          fullNamePassport: e.target.value,
                        })
                      }
                      placeholder="Full legal name"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={profileForm.dob}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, dob: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Passport Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={profileForm.passportNumber}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          passportNumber: e.target.value,
                        })
                      }
                      placeholder="e.g. Z1234567"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Passport Expiry Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={profileForm.passportExpiry}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          passportExpiry: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      WhatsApp / Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={profileForm.altPhone}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          altPhone: e.target.value,
                        })
                      }
                      placeholder="+1 647 000 0000"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Current Visa / Permit Status
                    </label>
                    <select
                      value={profileForm.currentVisaType}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          currentVisaType: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option>Study Permit / Student Visa</option>
                      <option>Post-Graduation Work Permit (PGWP / OPT)</option>
                      <option>Visitor / Tourist Visa</option>
                      <option>Offshore Applicant (No Foreign Visa Yet)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Highest Qualification *
                    </label>
                    <select
                      value={profileForm.highestQualification}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          highestQualification: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option>Grade 12 / High School</option>
                      <option>Undergraduate Diploma</option>
                      <option>Bachelor Degree</option>
                      <option>Post-Graduate Diploma / Master’s</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      English Proficiency Test
                    </label>
                    <select
                      value={profileForm.englishExamType}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          englishExamType: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option>IELTS</option>
                      <option>PTE Academic</option>
                      <option>TOEFL iBT</option>
                      <option>Duolingo English Test</option>
                      <option>Medium of Instruction (MOI) Waiver</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Overall Score / Percentage
                    </label>
                    <input
                      type="text"
                      value={profileForm.overallScore}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          overallScore: e.target.value,
                        })
                      }
                      placeholder="e.g. 6.5 Overall / 78%"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3 flex justify-end pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition"
                    >
                      Save & Verify Profile
                    </button>
                  </div>
                </form>
              </section>

              {/* STEP 2: APPLICATION FORM */}
              <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <span>Step 2: Submit Admission Application</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select country, purpose, target institution, course, and
                    intake.
                  </p>
                </div>

                <form
                  onSubmit={handleApplicationSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Current Country *
                    </label>
                    <select
                      value={appForm.currentCountry}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAppForm((prev) => ({
                          ...prev,
                          currentCountry: val,
                          applicationPurpose:
                            val === 'India'
                              ? 'Country Change (Study in Another Country)'
                              : prev.applicationPurpose,
                          targetCountry: val === 'India' ? 'Canada' : val,
                        }));
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="Canada">Canada</option>
                      <option value="USA">USA</option>
                      <option value="Australia">Australia</option>
                      <option value="UK">UK</option>
                      <option value="India">India</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Application Purpose *
                    </label>
                    <select
                      value={appForm.applicationPurpose}
                      onChange={(e) =>
                        setAppForm({
                          ...appForm,
                          applicationPurpose: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      {appForm.currentCountry !== 'India' && (
                        <>
                          <option value="College / University Change (Onshore)">
                            College / University Change (Onshore)
                          </option>
                          <option value="Study Extension / Next Program">
                            Study Extension / Next Program
                          </option>
                        </>
                      )}
                      <option value="Country Change (Study in Another Country)">
                        Country Change / Study Abroad
                      </option>
                    </select>
                  </div>

                  {(isCountryChange || appForm.currentCountry === 'India') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Target Study Country *
                      </label>
                      <select
                        value={effectiveTargetCountry}
                        onChange={(e) =>
                          setAppForm({
                            ...appForm,
                            targetCountry: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                      >
                        <option value="Canada">Canada</option>
                        <option value="USA">USA</option>
                        <option value="Australia">Australia</option>
                        <option value="UK">UK</option>
                      </select>
                    </div>
                  )}

                  {showCurrentInstitutionField && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Current College / University Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={appForm.currentInstitution}
                        onChange={(e) =>
                          setAppForm({
                            ...appForm,
                            currentInstitution: e.target.value,
                          })
                        }
                        placeholder="e.g. Conestoga College"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Target Institution ({effectiveTargetCountry}) *
                    </label>
                    <select
                      value={appForm.targetUniversity}
                      onChange={(e) =>
                        setAppForm({
                          ...appForm,
                          targetUniversity: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      {uniqueTargetCountryInstitutions.map((uni) => (
                        <option key={uni} value={uni}>
                          {uni}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Program / Course *
                    </label>
                    <select
                      value={appForm.course}
                      onChange={(e) =>
                        setAppForm({ ...appForm, course: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      {availableCoursesForSelectedUni.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Intake *
                    </label>
                    <select
                      value={appForm.intake}
                      onChange={(e) =>
                        setAppForm({ ...appForm, intake: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option>May 2026</option>
                      <option>July / August 2026</option>
                      <option>September 2026</option>
                      <option>January 2027</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    {!profileUpdated ? (
                      <p className="text-xs text-amber-700 font-medium flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Save Step 1 (Profile) above before submitting.</span>
                      </p>
                    ) : (
                      <span className="text-xs text-slate-500">
                        Instant submission • Saved to Supabase & Admin email
                      </span>
                    )}
                    <button
                      type="submit"
                      disabled={!profileUpdated}
                      className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                        profileUpdated
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              </section>

              {/* STEP 3: MY APPLICATIONS & DOCUMENTS */}
              <section className="space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Step 3: My Applications & Documents (
                  {myStudentApplications.length})
                </h2>

                {myStudentApplications.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center text-xs sm:text-sm text-slate-500">
                    No applications submitted yet. Complete Step 1 and Step 2
                    above.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myStudentApplications.map((app) => {
                      const docsForApp = studentDocs[app.id] || {};
                      const offerForApp = offerLetters[app.id];
                      const notesForApp = docRequests[app.id] || [];
                      const isOffshoreOrCountryChange =
                        app.current_country === 'India' ||
                        app.application_purpose ===
                          'Country Change (Study in Another Country)';

                      const docList = isOffshoreOrCountryChange
                        ? [
                            'Passport Copy',
                            'Academic Transcripts (10th, 12th & Last Qualification)',
                            'English Test / IELTS / PTE',
                            'Refusal Letter (If Any)',
                          ]
                        : [
                            'Passport Copy',
                            'Academic Transcripts',
                            'English Test / MOI',
                            'Current Visa / Study Permit',
                          ];

                      return (
                        <div
                          key={app.id}
                          className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                                  {app.id}
                                </span>
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                                  {app.status}
                                </span>
                              </div>
                              <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-2 break-words">
                                {app.target_university}
                              </h3>
                              <p className="text-xs text-slate-600 mt-0.5 break-words">
                                {app.course} • {app.intake} •{' '}
                                {app.current_country} → {app.target_country}
                              </p>
                            </div>

                            {offerForApp && (
                              <a
                                href={offerForApp.url}
                                target="_blank"
                                rel="noreferrer"
                                download={offerForApp.name}
                                className="w-full sm:w-auto justify-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-2 shadow-sm shrink-0"
                              >
                                <Download className="w-4 h-4 shrink-0" />
                                <span className="truncate">
                                  Offer Letter ({offerForApp.name})
                                </span>
                              </a>
                            )}
                          </div>

                          {notesForApp.length > 0 && (
                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-1">
                              <p className="text-xs font-bold text-amber-900">
                                Counsellor Notes:
                              </p>
                              {notesForApp.map((n) => (
                                <p
                                  key={n.id}
                                  className="text-xs text-amber-800 break-words"
                                >
                                  • {n.text} ({n.date})
                                </p>
                              ))}
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            {docList.map((docLabel) => {
                              const uploaded = docsForApp[docLabel];
                              return (
                                <div
                                  key={docLabel}
                                  className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex flex-col justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-slate-800 break-words">
                                      {docLabel}
                                    </p>
                                    {uploaded ? (
                                      <p className="text-[11px] text-emerald-700 font-medium mt-1 truncate">
                                        ✓ {uploaded.name}
                                      </p>
                                    ) : (
                                      <p className="text-[11px] text-slate-400 mt-1">
                                        Not uploaded
                                      </p>
                                    )}
                                  </div>
                                  <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-medium text-slate-700">
                                    <Upload className="w-3.5 h-3.5 shrink-0" />
                                    <span>{uploaded ? 'Replace' : 'Upload'}</span>
                                    <input
                                      type="file"
                                      className="hidden"
                                      onChange={(e) =>
                                        handleStudentDocUpload(
                                          app.id,
                                          docLabel,
                                          e.target.files?.[0]
                                        )
                                      }
                                    />
                                  </label>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* EMPLOYEE / STAFF PORTAL                                              */}
      {/* ==================================================================== */}
      {activeView === 'employee' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-6 sm:py-8">
          {!staffUnlocked ? (
            <div className="max-w-sm mx-auto bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
                <Briefcase className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Admissions Staff Login
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (staffPasscode === 'STAFF2026') {
                    setStaffUnlocked(true);
                  } else {
                    showToast('Invalid Passcode', 'Please check staff PIN.');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="password"
                  placeholder="Enter Staff Passcode"
                  value={staffPasscode}
                  onChange={(e) => setStaffPasscode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-center"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                >
                  Unlock Staff Desk
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                    Counsellor Workspace
                  </h1>
                  <p className="text-xs text-slate-500">
                    Manage assigned applications & offer letters.
                  </p>
                </div>
                <select
                  value={selectedStaffId}
                  onChange={(e) => setSelectedStaffId(e.target.value)}
                  className="w-full sm:w-auto px-3.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white font-medium"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.region})
                    </option>
                  ))}
                </select>
              </div>

              {assignedStaffApplications.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs sm:text-sm text-slate-500">
                  No applications assigned to this counsellor yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {assignedStaffApplications.map((app) => (
                    <div
                      key={app.id}
                      className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-blue-600">
                            {app.id}
                          </span>
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 break-words">
                            {app.student_name} ({app.student_email})
                          </h3>
                          <p className="text-xs text-slate-600 break-words">
                            {app.target_university} — {app.course}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={app.status}
                            onChange={(e) =>
                              handleStatusChange(app.id, e.target.value)
                            }
                            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                          >
                            <option>Application Submitted</option>
                            <option>Under Document Review</option>
                            <option>Applied to Institution</option>
                            <option>Offer Letter Issued</option>
                          </select>
                          <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Offer</span>
                            <input
                              type="file"
                              className="hidden"
                              onChange={(e) =>
                                handleOfferLetterUpload(
                                  app.id,
                                  e.target.files?.[0]
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          placeholder="Request missing document or send note..."
                          value={requestNoteDrafts[app.id] || ''}
                          onChange={(e) =>
                            setRequestNoteDrafts({
                              ...requestNoteDrafts,
                              [app.id]: e.target.value,
                            })
                          }
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                        />
                        <button
                          onClick={() => handleSendDocRequest(app.id)}
                          className="w-full sm:w-auto justify-center px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" /> Send Note
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* ADMIN PORTAL                                                         */}
      {/* ==================================================================== */}
      {activeView === 'admin' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-6 sm:py-8">
          {!adminUnlocked ? (
            <div className="max-w-sm mx-auto bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Admin Control Center
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminPasscode === 'ONSHORE2026') {
                    setAdminUnlocked(true);
                  } else {
                    showToast('Access Denied', 'Invalid Admin Passcode.');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="password"
                  placeholder="Enter Admin Passcode"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-center"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold"
                >
                  Unlock Admin Dashboard
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
                  <p className="text-xs text-slate-500 font-medium">
                    Total Applications
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {applications.length}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
                  <p className="text-xs text-slate-500 font-medium">
                    Offer Letters Issued
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-emerald-600 mt-1">
                    {applications.filter((a) => a.offer_ready).length}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
                  <p className="text-xs text-slate-500 font-medium">
                    Pending Assignment
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-amber-600 mt-1">
                    {applications.filter((a) => !a.assigned_to).length}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
                  <p className="text-xs text-slate-500 font-medium">
                    Active Counsellors
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-blue-600 mt-1">
                    {employees.length}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    All Student Applications
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search student, ID, uni..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full sm:w-56 pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <select
                      value={countryFilter}
                      onChange={(e) => setCountryFilter(e.target.value)}
                      className="w-full sm:w-auto px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                    >
                      <option value="All">All Countries</option>
                      <option value="Canada">Canada</option>
                      <option value="USA">USA</option>
                      <option value="Australia">Australia</option>
                      <option value="UK">UK</option>
                      <option value="India">India</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto -mx-4 sm:mx-0">
                  <table className="min-w-[780px] w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-3 px-3">Ref ID</th>
                        <th className="py-3 px-3">Student</th>
                        <th className="py-3 px-3">Route & Purpose</th>
                        <th className="py-3 px-3">Target Institution</th>
                        <th className="py-3 px-3">Assign Staff</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAllApplications.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="py-8 text-center text-slate-400"
                          >
                            No student applications found.
                          </td>
                        </tr>
                      ) : (
                        filteredAllApplications.map((app) => (
                          <tr key={app.id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-bold text-slate-800 whitespace-nowrap">
                              {app.id}
                            </td>
                            <td className="py-3 px-3">
                              <p className="font-semibold text-slate-900">
                                {app.student_name}
                              </p>
                              <p className="text-slate-500">
                                {app.student_email}
                              </p>
                            </td>
                            <td className="py-3 px-3">
                              <p className="font-medium">
                                {app.current_country} → {app.target_country}
                              </p>
                              <p className="text-slate-500">
                                {app.application_purpose}
                              </p>
                            </td>
                            <td className="py-3 px-3">
                              <p className="font-medium text-slate-900">
                                {app.target_university}
                              </p>
                              <p className="text-slate-500">{app.course}</p>
                            </td>
                            <td className="py-3 px-3">
                              <select
                                value={app.assigned_to || ''}
                                onChange={(e) =>
                                  handleAssignEmployee(app.id, e.target.value)
                                }
                                className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                              >
                                <option value="">Unassigned</option>
                                {employees.map((emp) => (
                                  <option key={emp.id} value={emp.id}>
                                    {emp.name}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3 px-3">
                              <select
                                value={app.status}
                                onChange={(e) =>
                                  handleStatusChange(app.id, e.target.value)
                                }
                                className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium"
                              >
                                <option>Application Submitted</option>
                                <option>Under Document Review</option>
                                <option>Applied to Institution</option>
                                <option>Offer Letter Issued</option>
                              </select>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setSelectedAppForDocs(app)}
                                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold"
                                >
                                  Docs
                                </button>
                                <label className="cursor-pointer px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">
                                  + Offer
                                  <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleOfferLetterUpload(
                                        app.id,
                                        e.target.files?.[0]
                                      )
                                    }
                                  />
                                </label>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Admissions Counsellors Directory
                </h2>
                <form
                  onSubmit={handleAddEmployee}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
                >
                  <input
                    type="text"
                    placeholder="Counsellor Name"
                    value={newEmployeeForm.name}
                    onChange={(e) =>
                      setNewEmployeeForm({
                        ...newEmployeeForm,
                        name: e.target.value,
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <input
                    type="email"
                    placeholder="Staff Email"
                    value={newEmployeeForm.email}
                    onChange={(e) =>
                      setNewEmployeeForm({
                        ...newEmployeeForm,
                        email: e.target.value,
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <select
                    value={newEmployeeForm.region}
                    onChange={(e) =>
                      setNewEmployeeForm({
                        ...newEmployeeForm,
                        region: e.target.value,
                      })
                    }
                    className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                  >
                    <option>Canada & USA Desk</option>
                    <option>Australia & UK Desk</option>
                    <option>Global Transfers Desk</option>
                  </select>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add Counsellor
                  </button>
                </form>
              </div>
            </div>
          )}

          {selectedAppForDocs && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 truncate">
                      Documents — {selectedAppForDocs.student_name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Ref: {selectedAppForDocs.id}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedAppForDocs(null)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5">
                  {Object.entries(
                    studentDocs[selectedAppForDocs.id] || {}
                  ).length === 0 ? (
                    <p className="text-xs text-slate-500 py-4 text-center">
                      No documents uploaded yet. Check Supabase Storage →
                      portal-documents bucket.
                    </p>
                  ) : (
                    Object.entries(
                      studentDocs[selectedAppForDocs.id] || {}
                    ).map(([docType, fileObj]) => (
                      <div
                        key={docType}
                        className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate">
                            {docType}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {fileObj.name}
                          </p>
                        </div>
                        <a
                          href={fileObj.url}
                          target="_blank"
                          rel="noreferrer"
                          download={fileObj.name}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold flex items-center gap-1 shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" /> Download
                        </a>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      <footer className="bg-slate-950 text-slate-400 text-xs py-5 px-4 text-center border-t border-slate-900">
        © {new Date().getFullYear()} Onshore Admissions. All rights reserved.
      </footer>
    </div>
  );
}
