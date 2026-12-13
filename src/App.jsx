import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  GraduationCap, Globe, FileText, CheckCircle2, Clock, Download,
  Upload, Mail, Briefcase, Building2, UserCheck, ShieldCheck,
  Search, ChevronRight, ChevronLeft, ArrowRight, Plus, LogOut, User, MapPin,
  DollarSign, Calendar, Send, Menu, X, Sparkles, Lock, Eye, EyeOff,
  Bell, MessageSquarePlus, LayoutDashboard, Users
} from 'lucide-react';
import { UNIVERSITIES_DATA } from './universitiesData';

const SUPABASE_URL = "https://ikuagovkynpbjyieeaox.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrdWFnb3ZreW5wYmp5aWVlYW94Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NDkwMjMsImV4cCI6MjExMTQyNTAyM30.paEKUE1aYv44RoTK_su087Fzy1eIO9lRRBl8z0lxpjc";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const ADMIN_PASSCODE = 'Ashu1122@@';
const ADMIN_SESSION_KEY = 'onshore_admin_unlocked_v1';
const ADMIN_SECRET_HASH = '#toa-ctrl-8492';
const WHATSAPP_NUMBER = '14313036515';
const WHATSAPP_DEFAULT_TEXT = 'Hi! I need help with admissions, college transfer, or study extension.';
const ACTIVE_PAGE_KEY = 'onshore_active_page_v1';
const SESSION_STORAGE_KEY = 'onshore_student_session_v1';
const BACKUP_APPS_KEY = 'onshore_backup_apps_v1';
const CUSTOM_INST_KEY = 'onshore_custom_institutions_v1';
const STUDENT_NOTES_KEY = 'onshore_student_notes_v1';

const INITIAL_BLOGS = [
  {
    id: 'b1',
    title: 'Canada DLI Change & Study Permit Extension Rules (2026–2027 Guide)',
    category: 'Canada Onshore',
    date: 'Nov 18, 2026',
    readTime: '5 min read',
    excerpt: 'Everything international students inside Canada need to know before switching colleges, applying for a new PAL, or extending their study permit.',
    content: 'Changing your Designated Learning Institution (DLI) in Canada requires careful compliance with IRCC guidelines. Ensure your new program aligns with your career progression and check whether a Provincial Attestation Letter (PAL) is required.'
  },
  {
    id: 'b2',
    title: 'How to Transfer Your SEVIS I-20 in the USA Without Losing F-1 Status',
    category: 'USA Onshore',
    date: 'Nov 10, 2026',
    readTime: '6 min read',
    excerpt: 'Step-by-step timeline for requesting a SEVIS release date from your current DSO and securing an I-20 from a top US university.',
    content: 'Transferring between SEVP-certified schools in the United States requires coordinating your SEVIS record release date within 60 days of program completion. Secure your new admission letter first and submit the Transfer-In form.'
  },
  {
    id: 'b3',
    title: 'Switching Courses or Providers in Australia: Subclass 500 Visa Rules',
    category: 'Australia Onshore',
    date: 'Nov 02, 2026',
    readTime: '4 min read',
    excerpt: 'Understanding Genuine Student (GS) requirements, AQF level rules, and release letters when changing institutions in Australia.',
    content: 'If you have not completed 6 months of your principal course in Australia, you will need a formal Letter of Release from your current provider and must maintain the same or higher AQF qualification level.'
  }
];

const DESTINATION_SLIDES = [
  {
    country: 'Canada',
    tag: 'DLI Transfer & Study Extension',
    points: [
      '35+ Canadian Colleges & Universities',
      'Post-Grad Diplomas, MBA & Master’s',
      'PAL & Study Permit Extension Support'
    ]
  },
  {
    country: 'USA',
    tag: 'SEVIS I-20 Transfer & STEM',
    points: [
      '35+ US Universities & Colleges',
      'STEM Master’s & MBA Programs',
      'Smooth DSO SEVIS Record Release'
    ]
  },
  {
    country: 'Australia',
    tag: 'CoE Transfer & Subclass 500',
    points: [
      '30+ Australian Universities & Colleges',
      'AQF Level Progression & Master’s',
      'GS Requirement & Release Guidance'
    ]
  },
  {
    country: 'UK',
    tag: 'CAS Transfer & Student Visa Extension',
    points: [
      'UK Universities & Colleges',
      'Graduate Route & Visa Extension',
      'Onshore Course & Institution Switch'
    ]
  }
];

const STATUS_STEPS = [
  'Documents Received & Verified',
  'Submitted to University Admissions',
  'Under Institutional Review',
  'Conditional Offer Issued',
  'Unconditional Offer Letter Ready',
  'Rejected'
];

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    try {
      return localStorage.getItem(ACTIVE_PAGE_KEY) || 'home';
    } catch (_) {
      return 'home';
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const destinationSliderRef = useRef(null);
  const [activeDestinationIndex, setActiveDestinationIndex] = useState(0);

  const [isAdminUnlocked, setIsAdminUnlocked] = useState(() => {
    try {
      return localStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch (_) {
      return false;
    }
  });
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', country: 'Canada', phone: '' });
  const [authLoading, setAuthLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminSidebarSection, setAdminSidebarSection] = useState('overview');
  const [adminStatusTab, setAdminStatusTab] = useState('All');
  const [adminCountryTab, setAdminCountryTab] = useState('All');
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  const [openDocStudentEmail, setOpenDocStudentEmail] = useState(null);
  const [offerLetters, setOfferLetters] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('onshore_offer_letters_v1') || '{}');
    } catch (_) {
      return {};
    }
  });

  // Two-way Student <-> Admin Notes & Replies
  const [studentNotes, setStudentNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STUDENT_NOTES_KEY) || '[]');
    } catch (_) {
      return [];
    }
  });
  const [noteModalApp, setNoteModalApp] = useState(null);
  const [noteForm, setNoteForm] = useState({ docRequirement: '', message: '' });
  const [sendingNote, setSendingNote] = useState(false);
  const [bellPopupOpen, setBellPopupOpen] = useState(false);
  const [studentReplyInputs, setStudentReplyInputs] = useState({});
  const [selectedReplyAppId, setSelectedReplyAppId] = useState('');

  const [universities, setUniversities] = useState(UNIVERSITIES_DATA);
  const [bulkJsonInput, setBulkJsonInput] = useState('');

  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [blogs, setBlogs] = useState(INITIAL_BLOGS);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const [countryFilter, setCountryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [appForm, setAppForm] = useState(() => {
    const initialCountry = 'Canada';
    const countryUnis = UNIVERSITIES_DATA.filter((u) => u.country === initialCountry);
    const firstUni = countryUnis[0] || UNIVERSITIES_DATA[0];
    const firstUniName = firstUni.universityName || firstUni.name;
    const firstCourse = firstUni.courseName || (firstUni.courses && firstUni.courses[0]) || '';

    const defaults = {
      currentCountry: initialCountry,
      applicationPurpose: 'I want to change my Institute',
      currentInstitution: '',
      targetUniversity: firstUniName,
      course: firstCourse,
      intake: 'Jan / Spring 2027',
      passportFile: '',
      transcriptFile: '',
      visaFile: '',
    };
    try {
      const saved = localStorage.getItem('toa_saved_app_form_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaults,
          ...parsed,
          applicationPurpose: parsed.applicationPurpose || 'I want to change my Institute',
          passportFile: '',
          transcriptFile: '',
          visaFile: '',
        };
      }
    } catch (_) {}
    return defaults;
  });

  useEffect(() => {
    try {
      const { passportFile, transcriptFile, visaFile, ...persistableForm } = appForm;
      localStorage.setItem('toa_saved_app_form_v1', JSON.stringify(persistableForm));
    } catch (_) {}
  }, [appForm]);

  const [submittingApp, setSubmittingApp] = useState(false);
  const [profileForm, setProfileForm] = useState(() => {
    const defaults = {
      fullNamePassport: '',
      altPhone: '',
      currentAddress: '',
      permanentAddress: '',
      passportNumber: '',
      passportExpiry: '',
      anyRefusal: 'No',
      refusalLetter: '',
      englishExamType: 'IELTS',
      otherTestName: '',
      englishExamDate: '',
      overallScore: '',
      readingScore: '',
      listeningScore: '',
      writingScore: '',
      speakingScore: '',
      otherDetails: '',
    };
    try {
      const saved = localStorage.getItem('toa_saved_profile_form_v1');
      if (saved) {
        return { ...defaults, ...JSON.parse(saved), refusalLetter: '' };
      }
    } catch (_) {}
    return defaults;
  });

  useEffect(() => {
    try {
      const { refusalLetter, ...persistableProfile } = profileForm;
      localStorage.setItem('toa_saved_profile_form_v1', JSON.stringify(persistableProfile));
    } catch (_) {}
  }, [profileForm]);

  const [profileUpdated, setProfileUpdated] = useState(false);
  const [updatingProfile, setUpdatingProfile] = useState(false);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!currentUser?.email) return;
    setUpdatingProfile(true);
    try {
      const examLabel =
        profileForm.englishExamType === 'Other'
          ? profileForm.otherTestName || 'Other'
          : profileForm.englishExamType;

      const { error } = await supabase
        .from('applications')
        .update({
          full_name_passport: profileForm.fullNamePassport,
          alt_phone: profileForm.altPhone,
          current_address: profileForm.currentAddress,
          permanent_address: profileForm.permanentAddress,
          passport_number: profileForm.passportNumber,
          passport_expiry: profileForm.passportExpiry,
          any_refusal: profileForm.anyRefusal,
          refusal_letter:
            profileForm.anyRefusal === 'Yes' ? profileForm.refusalLetter : '',
          english_exam_type: examLabel,
          english_exam_date: profileForm.englishExamDate,
          overall_score: profileForm.overallScore,
          reading_score: profileForm.readingScore,
          listening_score: profileForm.listeningScore,
          writing_score: profileForm.writingScore,
          speaking_score: profileForm.speakingScore,
          other_details: profileForm.otherDetails,
          profile_updated: true,
        })
        .eq('student_email', currentUser.email);

      if (error) throw error;
      setProfileUpdated(true);
      showToast('Profile Updated!', 'Your profile is complete. You may now proceed to submit your application.');
    } catch (err) {
      setProfileUpdated(true);
      showToast('Profile Saved!', 'Your profile and test details have been saved.');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const [newBlog, setNewBlog] = useState({ title: '', category: 'Canada Onshore', excerpt: '', content: '' });
  const [currentUser, setCurrentUser] = useState(null);
  const STUDENT_DOC_SLOTS = [
    { id: 'tenth', label: '10th', required: true },
    { id: 'twelfth', label: '12th', required: true },
    { id: 'last_qualification', label: 'Last qualification if any', required: false },
    { id: 'last_college_docs', label: 'Last college docs', required: true },
    { id: 'visa_copy', label: 'Visa copy', required: true },
    { id: 'passport_copy', label: 'Passport', required: true },
  ];

  const [studentDocs, setStudentDocs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('onshore_student_docs_v1') || '{}');
    } catch (_) {
      return {};
    }
  });

  const handleDocUpload = (docId, label, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ownerKey = currentUser?.email || 'guest_student';
      const next = {
        ...studentDocs,
        [ownerKey]: {
          ...(studentDocs[ownerKey] || {}),
          [docId]: {
            docId,
            label,
            fileName: file.name,
            fileType: file.type || 'application/octet-stream',
            dataUrl: reader.result,
            updatedAt: new Date().toLocaleString(),
          },
        },
      };
      setStudentDocs(next);
      try {
        localStorage.setItem('onshore_student_docs_v1', JSON.stringify(next));
      } catch (_) {}
      showToast('Document Saved', `${label} (${file.name}) uploaded.`);
    };
    reader.readAsDataURL(file);
  };

  const whatsappInquiryUrl =
    'https://wa.me/14313036515?text=' +
    encodeURIComponent(
      'Hi, I would like to inquire about admissions, college/university transfer, or study extension.'
    );
  const [toast, setToast] = useState(null);
  const showToast = (title, message) => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.email) setCurrentUser(parsed);
      }
      const customInst = JSON.parse(localStorage.getItem(CUSTOM_INST_KEY) || '[]');
      if (Array.isArray(customInst) && customInst.length > 0) {
        setUniversities([...UNIVERSITIES_DATA, ...customInst]);
      }
    } catch (_) {}
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoadingApps(true);
    let backupApps = [];
    try {
      backupApps = JSON.parse(localStorage.getItem(BACKUP_APPS_KEY) || '[]');
    } catch (_) {}

    try {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .order('submitted_date', { ascending: false });

      if (!error && Array.isArray(data)) {
        const dbIds = new Set(data.map((d) => d.id));
        const merged = [...backupApps.filter((b) => !dbIds.has(b.id)), ...data];
        setApplications(merged);
      } else {
        setApplications(backupApps);
      }
    } catch (_) {
      setApplications(backupApps);
    }
    setLoadingApps(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'universities', label: 'Universities & Courses' },
    { id: 'providers', label: 'Education Providers' },
    { id: 'blogs', label: 'Blogs & Guides' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact' }
  ];

  const navigate = (page) => {
    setActivePage(page);
    try {
      localStorage.setItem(ACTIVE_PAGE_KEY, page);
    } catch (_) {}
    setMobileMenuOpen(false);
    setSelectedBlog(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollDestinationSlider = (directionOrIndex) => {
    const container = destinationSliderRef.current;
    if (!container) return;

    const total = DESTINATION_SLIDES.length;
    let targetIndex = activeDestinationIndex;

    if (typeof directionOrIndex === 'number') {
      targetIndex = ((directionOrIndex % total) + total) % total;
    } else if (directionOrIndex === 'prev') {
      targetIndex = (activeDestinationIndex - 1 + total) % total;
    } else {
      targetIndex = (activeDestinationIndex + 1) % total;
    }

    setActiveDestinationIndex(targetIndex);
    const cardEl = container.children[targetIndex];
    if (cardEl) {
      container.scrollTo({
        left: cardEl.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthLoading(true);
    const cleanEmail = authForm.email.trim().toLowerCase();
    const existingApp = applications.find(
      (a) => a.student_email && a.student_email.toLowerCase() === cleanEmail
    );
    const derivedPhone =
      authMode === 'signup'
        ? (authForm.phone || '').trim()
        : existingApp?.phone || (authForm.phone || '').trim();

    const derivedName =
      authMode === 'signup'
        ? authForm.name.trim() || cleanEmail.split('@')[0]
        : existingApp?.student_name || authForm.name.trim() || cleanEmail.split('@')[0];
    const derivedCountry =
      authMode === 'signup'
        ? authForm.country
        : existingApp?.current_country || authForm.country || 'Canada';

    const userSession = {
      id: `STU-${cleanEmail}`,
      email: cleanEmail,
      name: derivedName,
      country: derivedCountry,
      phone: derivedPhone,
    };
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(userSession));
    } catch (_) {}
    setCurrentUser(userSession);
    const matchingCountryUnis = universities.filter((u) => u.country === derivedCountry);
    const firstMatch = matchingCountryUnis[0];
    const firstUniName = firstMatch ? (firstMatch.universityName || firstMatch.name) : '';
    const firstCourses = firstMatch
      ? matchingCountryUnis
          .filter((u) => (u.universityName || u.name) === firstUniName)
          .flatMap((u) => (u.courseName ? [u.courseName] : (u.courses || [])))
      : [];
    setAppForm((prev) => ({
      ...prev,
      currentCountry: derivedCountry,
      targetUniversity: firstUniName || prev.targetUniversity,
      course: firstCourses[0] || prev.course,
    }));
    setAuthForm({ name: '', email: '', password: '', country: 'Canada', phone: '' });
    setAuthLoading(false);
    showToast(authMode === 'signup' ? 'Account Created!' : 'Login Successful', `Welcome, ${userSession.name}!`);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (_) {}
    setCurrentUser(null);
    showToast('Logged Out', 'You have been signed out of the student portal.');
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setSubmittingApp(true);
    const ownerKey = currentUser?.email || 'guest_student';
    const currentUserDocs = studentDocs[ownerKey] || {};
    const missingMandatory = STUDENT_DOC_SLOTS.filter(
      (slot) => slot.required && !currentUserDocs[slot.id]?.fileName
    );

    if (missingMandatory.length > 0) {
      setSubmittingApp(false);
      showToast(
        'Mandatory Documents Required',
        `Please upload: ${missingMandatory.map((m) => m.label).join(', ')}`
      );
      return;
    }

    const examLabel =
      profileForm.englishExamType === 'Other'
        ? profileForm.otherTestName || 'Other'
        : profileForm.englishExamType;

    const newApp = {
      id: `OA-${Math.floor(100000 + Math.random() * 900000)}`,
      student_name: currentUser.name,
      student_email: currentUser.email,
      phone: currentUser.phone || profileForm.altPhone || '',
      current_country: appForm.currentCountry,
      current_institution: appForm.currentInstitution || 'Current Onshore Institution',
      target_university: appForm.targetUniversity,
      course: appForm.course,
      intake: appForm.intake,
      status: 'Documents Received & Verified',
      submitted_date: new Date().toISOString().split('T')[0],
      docs: [
        appForm.passportFile || 'Passport_Copy.pdf',
        appForm.transcriptFile || 'Academic_Transcripts.pdf',
        appForm.visaFile || 'Current_Study_Permit_Visa.pdf'
      ],
      offer_ready: false,
      full_name_passport: profileForm.fullNamePassport,
      alt_phone: profileForm.altPhone,
      current_address: profileForm.currentAddress,
      permanent_address: profileForm.permanentAddress,
      passport_number: profileForm.passportNumber,
      passport_expiry: profileForm.passportExpiry,
      any_refusal: profileForm.anyRefusal,
      refusal_letter: profileForm.anyRefusal === 'Yes' ? profileForm.refusalLetter : '',
      english_exam_type: examLabel,
      english_exam_date: profileForm.englishExamDate || null,
      overall_score: profileForm.overallScore,
      reading_score: profileForm.readingScore,
      listening_score: profileForm.listeningScore,
      writing_score: profileForm.writingScore,
      speaking_score: profileForm.speakingScore,
      other_details: [
        `Request: ${appForm.applicationPurpose}`,
        profileForm.otherDetails,
      ]
        .filter(Boolean)
        .join(' | '),
      profile_updated: profileUpdated,
    };

    try {
      const { error } = await supabase.from('applications').insert([newApp]);
      if (error) throw error;
      await fetchApplications();
      showToast('Application Submitted!', `Reference ID ${newApp.id} saved to database.`);
    } catch (err) {
      let existingBackup = [];
      try {
        existingBackup = JSON.parse(localStorage.getItem(BACKUP_APPS_KEY) || '[]');
      } catch (_) {}
      const backupApp = { ...newApp, _localBackup: true };
      try {
        localStorage.setItem(BACKUP_APPS_KEY, JSON.stringify([backupApp, ...existingBackup]));
      } catch (_) {}
      setApplications((prev) => [backupApp, ...prev]);
      showToast('DB Sync Note', err?.message || 'Saved locally (check Supabase table/RLS).');
    }

    try {
      await fetch('https://formsubmit.co/ajax/help@onshoreadmissions.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Application Submitted - ${newApp.id} (${newApp.student_name})`,
          Reference_ID: newApp.id,
          Application_Purpose: appForm.applicationPurpose,
          Student_Name: newApp.student_name,
          Student_Email: newApp.student_email,
          Phone: newApp.phone || 'Not provided',
          Current_Country: newApp.current_country,
          Current_Institution: newApp.current_institution,
          Target_University: newApp.target_university,
          Course: newApp.course,
          Intake: newApp.intake,
          Status: newApp.status,
          Submitted_Date: newApp.submitted_date,
          Documents: (newApp.docs || []).join(', '),
        }),
      });
    } catch (_) {}
    setAppForm((prev) => ({ ...prev, passportFile: '', transcriptFile: '', visaFile: '' }));
    setSubmittingApp(false);
  };

  const updateApplicationStatus = async (id, newStatus) => {
    const isOfferReady =
      newStatus === 'Unconditional Offer Letter Ready' || newStatus === 'Conditional Offer Issued';
    try {
      await supabase
        .from('applications')
        .update({ status: newStatus, offer_ready: isOfferReady })
        .eq('id', id);
    } catch (_) {}

    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus, offer_ready: isOfferReady } : app))
    );
    try {
      const existingBackup = JSON.parse(localStorage.getItem(BACKUP_APPS_KEY) || '[]');
      const updatedBackup = existingBackup.map((app) =>
        app.id === id ? { ...app, status: newStatus, offer_ready: isOfferReady } : app
      );
      localStorage.setItem(BACKUP_APPS_KEY, JSON.stringify(updatedBackup));
    } catch (_) {}
    showToast('Status Updated', `Application ${id} updated to "${newStatus}".`);
  };

  const handleOpenAdminNoteModal = (app) => {
    setNoteModalApp(app);
    setNoteForm({ docRequirement: '', message: '' });
    // Mark student replies on this application as read by admin
    const updated = studentNotes.map((n) =>
      n.appId === app.id && n.sender === 'student' ? { ...n, adminRead: true } : n
    );
    setStudentNotes(updated);
    try {
      localStorage.setItem(STUDENT_NOTES_KEY, JSON.stringify(updated));
    } catch (_) {}
  };

  const handleAdminSendNote = async (e) => {
    e.preventDefault();
    if (!noteModalApp) return;
    if (!noteForm.docRequirement.trim() && !noteForm.message.trim()) {
      showToast('Empty Message', 'Please enter a document requirement or message.');
      return;
    }

    setSendingNote(true);
    const createdNote = {
      id: `NOTE-${Date.now()}`,
      sender: 'admin',
      appId: noteModalApp.id,
      studentEmail: (noteModalApp.student_email || '').toLowerCase(),
      studentName: noteModalApp.student_name,
      targetUniversity: noteModalApp.target_university,
      docRequirement: noteForm.docRequirement.trim(),
      message: noteForm.message.trim(),
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      read: false,
      adminRead: true,
    };

    const updatedNotes = [...studentNotes, createdNote];
    setStudentNotes(updatedNotes);
    try {
      localStorage.setItem(STUDENT_NOTES_KEY, JSON.stringify(updatedNotes));
    } catch (_) {}

    if (createdNote.studentEmail) {
      try {
        await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(createdNote.studentEmail)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Action Required / Update on Application ${createdNote.appId} - Onshore Admissions`,
            _replyto: 'help@onshoreadmissions.com',
            Application_ID: createdNote.appId,
            Student_Name: createdNote.studentName,
            Target_Institution: createdNote.targetUniversity,
            Document_Requirement: createdNote.docRequirement || 'None specified',
            Message_From_Admissions_Team: createdNote.message || 'Please check your Student Portal.',
            Portal_Link: 'https://www.onshoreadmissions.com',
          }),
        });
      } catch (_) {}
    }

    setSendingNote(false);
    setNoteForm({ docRequirement: '', message: '' });
    showToast(
      'Message Sent!',
      `Sent to ${createdNote.studentName}'s portal and emailed to ${createdNote.studentEmail}.`
    );
  };

  const handleStudentSendReply = (appId, replyText) => {
    const cleanReply = (replyText || '').trim();
    if (!cleanReply || !currentUser) return;

    const matchedApp =
      studentApplications.find((a) => a.id === appId) ||
      studentApplications[0] || {
        id: appId || 'GENERAL',
        target_university: 'General Inquiry',
      };

    const newReply = {
      id: `REPLY-${Date.now()}`,
      sender: 'student',
      appId: matchedApp.id,
      studentEmail: currentUser.email.toLowerCase(),
      studentName: currentUser.name,
      targetUniversity: matchedApp.target_university,
      docRequirement: '',
      message: cleanReply,
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      read: true,
      adminRead: false,
    };

    const updatedNotes = [...studentNotes, newReply];
    setStudentNotes(updatedNotes);
    try {
      localStorage.setItem(STUDENT_NOTES_KEY, JSON.stringify(updatedNotes));
    } catch (_) {}

    setStudentReplyInputs((prev) => ({ ...prev, [matchedApp.id]: '', popup: '' }));
    showToast('Reply Sent', 'Your reply has been sent to the admissions team.');
  };

  const handleOpenBellPopup = () => {
    setBellPopupOpen(true);
    if (!selectedReplyAppId && studentApplications.length > 0) {
      setSelectedReplyAppId(studentApplications[0].id);
    }
    if (!currentUser?.email) return;
    const emailLower = currentUser.email.toLowerCase();
    const hasUnread = studentNotes.some(
      (n) => n.studentEmail === emailLower && n.sender !== 'student' && !n.read
    );
    if (hasUnread) {
      const markedRead = studentNotes.map((n) =>
        n.studentEmail === emailLower && n.sender !== 'student' ? { ...n, read: true } : n
      );
      setStudentNotes(markedRead);
      try {
        localStorage.setItem(STUDENT_NOTES_KEY, JSON.stringify(markedRead));
      } catch (_) {}
    }
  };

  const handleBulkImportInstitutions = (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(bulkJsonInput);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        showToast('Invalid Format', 'Please paste a valid JSON array [ { ... } ].');
        return;
      }
      const formatted = parsed.map((item, idx) => ({
        id: item.id || `bulk-${Date.now()}-${idx}`,
        name: item.name || 'Unnamed Institution',
        type: item.type || 'University',
        country: item.country || 'Canada',
        city: item.city || 'Campus City',
        intake: item.intake || '2027 Intakes',
        tuition: item.tuition || 'Contact for Tuition',
        scholarship: item.scholarship || 'Onshore Transfer Eligible',
        eligibility: item.eligibility || 'Valid Study Permit / Visa & Official Transcripts',
        courses: Array.isArray(item.courses) && item.courses.length > 0 ? item.courses : ['General Transfer Program']
      }));

      const existingCustom = JSON.parse(localStorage.getItem(CUSTOM_INST_KEY) || '[]');
      const updatedCustom = [...existingCustom, ...formatted];
      localStorage.setItem(CUSTOM_INST_KEY, JSON.stringify(updatedCustom));
      setUniversities([...UNIVERSITIES_DATA, ...updatedCustom]);
      setBulkJsonInput('');
      showToast('Bulk Import Successful!', `${formatted.length} institutions added.`);
    } catch (_) {
      showToast('JSON Syntax Error', 'Please check commas and quotes in your JSON.');
    }
  };

  const handleDownloadOfferLetter = (app) => {
    const uploadedOffer = offerLetters?.[app.id];
    if (uploadedOffer?.dataUrl) {
      const link = document.createElement("a");
      link.href = uploadedOffer.dataUrl;
      link.download = uploadedOffer.fileName || `${app.id}_Offer_Letter.pdf`;
      link.click();
      showToast("Offer Letter Downloaded", `${link.download} saved.`);
      return;
    }
    showToast("Offer Pending", "Offer letter file has not been uploaded yet.");
  };

  const handleUploadOfferLetter = (appId, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const payload = {
        fileName: file.name,
        dataUrl: reader.result,
        uploadedAt: new Date().toISOString(),
      };
      setOfferLetters((prev) => {
        const updated = { ...(prev || {}), [appId]: payload };
        try {
          localStorage.setItem('onshore_offer_letters_v1', JSON.stringify(updated));
        } catch (_) {}
        return updated;
      });
      showToast('Offer Uploaded', `${file.name} attached to ${appId}.`);
    };
    reader.readAsDataURL(file);
  };

  const [hasAdminSecretLink, setHasAdminSecretLink] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === ADMIN_SECRET_HASH
  );

  useEffect(() => {
    const syncAdminHash = () => {
      const matched = window.location.hash === ADMIN_SECRET_HASH;
      setHasAdminSecretLink(matched);
      if (matched) {
        setActivePage('admin-portal');
      } else {
        setActivePage((prev) => (prev === 'admin-portal' ? 'home' : prev));
      }
    };

    syncAdminHash();
    window.addEventListener('hashchange', syncAdminHash);
    return () => window.removeEventListener('hashchange', syncAdminHash);
  }, []);

  const handleAdminUnlock = (e) => {
    e.preventDefault();
    if (adminPasswordInput === ADMIN_PASSCODE) {
      setIsAdminUnlocked(true);
      try {
        localStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch (_) {}
      showToast('Admin Access Granted', 'Welcome to Admin Dashboard.');
    } else {
      showToast('Incorrect Password', 'Access denied.');
    }
  };

  const handlePublishBlog = (e) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.content) return;
    const created = {
      id: `b-${Date.now()}`,
      title: newBlog.title,
      category: newBlog.category,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      readTime: '4 min read',
      excerpt: newBlog.excerpt || newBlog.content.slice(0, 130) + '...',
      content: newBlog.content
    };
    setBlogs([created, ...blogs]);
    setNewBlog({ title: '', category: 'Canada Onshore', excerpt: '', content: '' });
    showToast('Blog Published', 'Your new onshore guide is now live.');
  };

  const filteredUniversities = universities.filter((u) => {
    const matchesCountry = countryFilter === 'All' || u.country === countryFilter;
    const matchesType =
      typeFilter === 'All' ||
      (u.courseName ? typeFilter === 'Course' : (u.type || 'University') === typeFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      (u.courseName || '').toLowerCase().includes(q) ||
      (u.universityName || '').toLowerCase().includes(q) ||
      (u.name || '').toLowerCase().includes(q) ||
      (u.location || '').toLowerCase().includes(q) ||
      (u.city || '').toLowerCase().includes(q) ||
      (u.eligibility || '').toLowerCase().includes(q) ||
      (u.courses || []).some((c) => c.toLowerCase().includes(q));
    return matchesCountry && matchesType && matchesQuery;
  });

  const studentApplications = currentUser
    ? applications.filter(
        (a) => a.student_email && a.student_email.toLowerCase() === currentUser.email.toLowerCase()
      )
    : [];

  const studentTotalSubmitted = studentApplications.length;
  const studentTotalAccepted = studentApplications.filter(
    (a) => a.status === 'Conditional Offer Issued' || a.status === 'Unconditional Offer Letter Ready'
  ).length;
  const studentTotalRejected = studentApplications.filter(
    (a) => a.status === 'Rejected'
  ).length;

  const myStudentNotes = currentUser
    ? studentNotes.filter(
        (n) => n.studentEmail && n.studentEmail.toLowerCase() === currentUser.email.toLowerCase()
      )
    : [];
  const unreadStudentNotesCount = myStudentNotes.filter(
    (n) => n.sender !== 'student' && !n.read
  ).length;

  const totalApplicationsCount = applications.length;
  const conditionalOffersCount = applications.filter(
    (a) => a.status === 'Conditional Offer Issued'
  ).length;
  const unconditionalOffersCount = applications.filter(
    (a) => a.status === 'Unconditional Offer Letter Ready'
  ).length;
  const rejectedApplicationsCount = applications.filter(
    (a) => a.status === 'Rejected'
  ).length;
  const unreadAdminRepliesTotal = studentNotes.filter(
    (n) => n.sender === 'student' && !n.adminRead
  ).length;

  const adminCountryCounts = {
    All: applications.length,
    Canada: applications.filter((a) => (a.current_country || '').toLowerCase() === 'canada').length,
    USA: applications.filter((a) => (a.current_country || '').toLowerCase() === 'usa').length,
    Australia: applications.filter((a) => (a.current_country || '').toLowerCase() === 'australia').length,
    UK: applications.filter((a) => (a.current_country || '').toLowerCase() === 'uk').length,
  };

  const filteredAdminApplications = applications.filter((app) => {
    const matchesTab =
      adminStatusTab === 'All' ||
      (adminStatusTab === 'Conditional' && app.status === 'Conditional Offer Issued') ||
      (adminStatusTab === 'Unconditional' && app.status === 'Unconditional Offer Letter Ready') ||
      (adminStatusTab === 'Rejected' && app.status === 'Rejected');

    const matchesCountry =
      adminCountryTab === 'All' ||
      (app.current_country || '').toLowerCase() === adminCountryTab.toLowerCase();

    const q = adminSearchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (app.id || '').toLowerCase().includes(q) ||
      (app.student_name || '').toLowerCase().includes(q) ||
      (app.student_email || '').toLowerCase().includes(q) ||
      (app.current_country || '').toLowerCase().includes(q) ||
      (app.target_university || '').toLowerCase().includes(q) ||
      (app.course || '').toLowerCase().includes(q) ||
      (app.status || '').toLowerCase().includes(q);

    return matchesTab && matchesCountry && matchesSearch;
  });

  const countryFilteredInstitutions = universities.filter(
    (u) => u.country === appForm.currentCountry
  );

  const uniqueCountryInstitutions = [
    ...new Set(
      countryFilteredInstitutions
        .map((u) => u.universityName || u.name)
        .filter(Boolean)
    ),
  ];

  const availableCoursesForSelectedUni = [
    ...new Set(
      countryFilteredInstitutions
        .filter((u) => (u.universityName || u.name) === appForm.targetUniversity)
        .flatMap((u) => (u.courseName ? [u.courseName] : (u.courses || [])))
        .filter(Boolean)
    ),
  ];

  const modalThreadNotes = noteModalApp
    ? studentNotes.filter((n) => n.appId === noteModalApp.id)
    : [];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white px-5 py-4 rounded-2xl shadow-2xl border border-slate-700 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">{toast.title}</p>
            <p className="text-xs text-slate-300 mt-0.5">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Student Bell Messages & Reply Popup Modal (Proper English) */}
      {bellPopupOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <Bell className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-bold text-base">Messages &amp; Document Requests</h3>
                  <p className="text-[11px] text-slate-300">Direct conversation with Onshore Admissions Team</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBellPopupOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3 flex-1">
              {myStudentNotes.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-700">No Messages Yet</p>
                  <p className="text-xs text-slate-500 mt-1">
                    When the admissions team sends any document requirement or message, it will appear here.
                  </p>
                </div>
              ) : (
                myStudentNotes.map((note) => {
                  const isStudentSender = note.sender === 'student';
                  return (
                    <div
                      key={note.id}
                      className={`p-4 rounded-2xl border space-y-2 ${
                        isStudentSender
                          ? 'bg-blue-50/80 border-blue-200 ml-6'
                          : 'bg-slate-50/90 border-slate-200 mr-6'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                            isStudentSender
                              ? 'bg-blue-700 text-white'
                              : 'bg-slate-800 text-white'
                          }`}
                        >
                          {isStudentSender ? 'You (Student)' : 'Admissions Team'} • {note.appId}
                        </span>
                        <span className="text-[11px] text-slate-400">{note.createdAt}</span>
                      </div>

                      {note.docRequirement && (
                        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                          <p className="text-[11px] font-bold uppercase text-amber-800">
                            Document Requirement
                          </p>
                          <p className="text-xs font-semibold text-slate-900 mt-0.5">
                            {note.docRequirement}
                          </p>
                        </div>
                      )}

                      {note.message && (
                        <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                          {note.message}
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Student Reply Box inside Bell Popup */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 shrink-0">
              {studentApplications.length > 0 && (
                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-semibold text-slate-600 shrink-0">
                    Application:
                  </label>
                  <select
                    value={selectedReplyAppId || studentApplications[0]?.id || ''}
                    onChange={(e) => setSelectedReplyAppId(e.target.value)}
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
                  >
                    {studentApplications.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.id} — {a.target_university}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Write a reply to the admissions team..."
                  value={studentReplyInputs.popup || ''}
                  onChange={(e) =>
                    setStudentReplyInputs((prev) => ({ ...prev, popup: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleStudentSendReply(
                        selectedReplyAppId || studentApplications[0]?.id,
                        studentReplyInputs.popup
                      );
                    }
                  }}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    handleStudentSendReply(
                      selectedReplyAppId || studentApplications[0]?.id,
                      studentReplyInputs.popup
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Message History & Reply Modal */}
      {noteModalApp && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-bold text-base">Conversation &amp; Document Requests</h3>
                <p className="text-xs text-slate-300">
                  {noteModalApp.student_name} ({noteModalApp.student_email}) • {noteModalApp.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNoteModalApp(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Previous Messages & Student Replies History */}
            <div className="p-5 bg-slate-50 border-b border-slate-200 overflow-y-auto max-h-64 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Message History ({modalThreadNotes.length})
              </p>
              {modalThreadNotes.length === 0 ? (
                <p className="text-xs text-slate-500 py-3">
                  No previous messages or replies for this application yet.
                </p>
              ) : (
                modalThreadNotes.map((item) => {
                  const isStudent = item.sender === 'student';
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        isStudent
                          ? 'bg-emerald-50 border-emerald-200 mr-6'
                          : 'bg-white border-slate-200 ml-6'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                            isStudent
                              ? 'bg-emerald-700 text-white'
                              : 'bg-slate-800 text-white'
                          }`}
                        >
                          {isStudent ? `Student (${item.studentName})` : 'Admin (You)'}
                        </span>
                        <span className="text-[10px] text-slate-400">{item.createdAt}</span>
                      </div>
                      {item.docRequirement && (
                        <p className="font-semibold text-amber-800">
                          Document Requested: {item.docRequirement}
                        </p>
                      )}
                      {item.message && (
                        <p className="text-slate-800 whitespace-pre-line">{item.message}</p>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Send New Note / Reply Form */}
            <form onSubmit={handleAdminSendNote} className="p-6 space-y-3.5 shrink-0">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document Requirement (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Upload latest Bank Statement, LOR, or Passport Back Page"
                  value={noteForm.docRequirement}
                  onChange={(e) => setNoteForm({ ...noteForm, docRequirement: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  New Message / Reply to Student
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write a message or reply to the student..."
                  value={noteForm.message}
                  onChange={(e) => setNoteForm({ ...noteForm, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setNoteModalApp(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={sendingNote}
                  className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  {sendingNote ? 'Sending...' : 'Send Reply & Email'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button onClick={() => navigate('home')} className="flex items-center gap-2.5 text-left">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-800 flex items-center justify-center text-white shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900 block leading-none">
                Onshore Admissions
              </span>
              <span className="text-[11px] font-medium text-blue-700 tracking-wider uppercase">
                USA • Canada • Australia • UK
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`text-sm font-medium transition ${
                  activePage === item.id ? 'text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {currentUser && (
              <button
                type="button"
                onClick={handleOpenBellPopup}
                aria-label="Student Notifications"
                className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition"
              >
                <Bell className="w-5 h-5" />
                {unreadStudentNotesCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadStudentNotesCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => navigate('student-portal')}
              className={`hidden sm:flex px-4 py-2 rounded-xl text-sm font-semibold transition items-center gap-1.5 ${
                activePage === 'student-portal'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
              }`}
            >
              <User className="w-4 h-4" />
              {currentUser ? 'My Portal' : 'Student Login'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button
                onClick={() => navigate('student-portal')}
                className="py-2.5 px-3 rounded-xl bg-blue-700 text-white text-sm font-semibold text-center"
              >
                {currentUser ? 'My Portal' : 'Student Login'}
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {activePage === 'home' && (
          <div>
            <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-20 px-4">
              <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Direct Onshore Admissions • {universities.length}+ Partner Institutions
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                    Already Studying in the <span className="text-blue-400">USA, Canada, Australia, or UK?</span>
                  </h1>
                  <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                    Compare {universities.length}+ partner universities and colleges, check onshore transfer eligibility, extend your study permit, and track your offer letter live.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => navigate('student-portal')}
                      className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg flex items-center gap-2 transition"
                    >
                      Apply / Student Portal <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate('universities')}
                      className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/15 transition"
                    >
                      Browse {universities.length}+ Universities & Colleges
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-lg text-white">Why Onshore Students Choose Us</h3>
                    {[
                      { title: '100+ Universities & Colleges', desc: 'Filter institutions across Canada, USA, Australia & UK by course, GPA, and visa rules.' },
                      { title: '100% Digital Document Portal', desc: 'Upload passport, transcripts & current visa online and track every stage live.' },
                      { title: 'Onshore Transfer Scholarships', desc: 'Access tuition waivers and fast-track onshore admission pathways.' }
                    ].map((feat, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 flex gap-3.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-sm text-white">{feat.title}</h4>
                          <p className="text-xs text-slate-300 mt-1">{feat.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid lg:grid-cols-12 items-center">
                <div className="lg:col-span-6 h-72 sm:h-96 lg:h-full">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                    alt="International students counseling and onshore admissions support"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                    Who We Are
                  </span>
                  <h2 className="text-3xl font-bold text-slate-900 leading-tight">
                    Helping International Students Transition &amp; Grow Onshore
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    Onshore Admissions supports students already studying in the USA, Canada, Australia, and the UK who want to change colleges or universities, switch courses, or extend their study pathways with clear guidance and direct institutional admissions.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigate('universities')}
                      className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"
                    >
                      Explore Partner Institutions
                    </button>
                    <button
                      onClick={() => navigate('contact')}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition"
                    >
                      Talk to an Advisor
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-bold text-slate-900">Specialized Onshore Transfer Destinations</h2>
                  <p className="text-slate-600 mt-2">Slide across all 4 destinations to browse partner universities, colleges, and eligibility.</p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => scrollDestinationSlider('prev')}
                    aria-label="Previous destination"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollDestinationSlider('next')}
                    aria-label="Next destination"
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div
                ref={destinationSliderRef}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3"
                style={{ scrollbarWidth: 'none' }}
              >
                {DESTINATION_SLIDES.map((item, idx) => (
                  <div
                    key={item.country}
                    onClick={() => setActiveDestinationIndex(idx)}
                    className="snap-start shrink-0 w-full md:w-[calc(33.333%-1rem)] bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                        {item.tag}
                      </span>
                      <h3 className="text-2xl font-bold mt-4 text-slate-900">{item.country}</h3>
                      <ul className="mt-4 space-y-2.5">
                        {item.points.map((pt, pIdx) => (
                          <li key={pIdx} className="text-sm text-slate-600 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" /> {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCountryFilter(item.country);
                        navigate('universities');
                      }}
                      className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-semibold transition flex items-center justify-center gap-1.5"
                    >
                      View {item.country} Programs <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 mt-5">
                {DESTINATION_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.country}
                    type="button"
                    onClick={() => scrollDestinationSlider(idx)}
                    aria-label={`Slide to ${slide.country}`}
                    className={`h-2.5 rounded-full transition-all ${
                      activeDestinationIndex === idx ? 'w-8 bg-blue-700' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {activePage === 'universities' && (
          <section className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Partner Universities & Colleges ({filteredUniversities.length} of {universities.length})
                </h1>
                <p className="text-slate-600 mt-1">Filter by country, institution type (University/College), course, city, or GPA/eligibility.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Canada', 'USA', 'Australia', 'UK'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCountryFilter(c)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                      countryFilter === c ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="flex gap-2">
                {['All', 'University', 'College'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                      typeFilter === t ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    {t === 'All' ? 'All Types' : t}
                  </button>
                ))}
              </div>
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3" />
                <input
                  type="text"
                  placeholder="Filter by course, university, city, or eligibility (e.g. STEM, MBA, 2.5 GPA, 60%, Release Letter)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredUniversities.map((item) => {
                const isCourseCard = Boolean(item.courseName);
                const ukIntakes = ['Jan 2027', 'May 2027', 'Sep 2027', 'Jan 2028', 'May 2028', 'Sep 2028'];
                const intakesDisplay =
                  item.intakes ||
                  (item.country === 'UK'
                    ? (item.intakeMonths || ['Jan', 'May', 'Sep'])
                        .map((m) => ukIntakes.find((slot) => slot.startsWith(m)) || m)
                        .join(' / ')
                    : item.intake);

                const depositLabel =
                  item.country === 'UK'
                    ? 'Min. Deposit for CAS:'
                    : item.country === 'Australia'
                    ? 'Min. Deposit for CoE:'
                    : 'Min. Tuition Deposit:';

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                            {item.country}
                          </span>
                          <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                            {isCourseCard ? 'Course' : item.type || 'University'}
                          </span>
                        </div>
                        {!isCourseCard && item.scholarship && (
                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                            {item.scholarship}
                          </span>
                        )}
                      </div>

                      {isCourseCard ? (
                        <>
                          <h3 className="text-xl font-bold text-slate-900 mt-3">
                            {item.courseName}
                          </h3>
                          {item.spouseAllowed && (
                            <span className="inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                              {item.spouseBadge || 'Spouse Allowed'}
                            </span>
                          )}
                          <p className="text-sm font-semibold text-blue-700 mt-1">
                            {item.universityName}
                          </p>
                          <div className="mt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                            <p><strong className="text-slate-800">Location:</strong> {item.location}</p>
                            <p><strong className="text-slate-800">Tuition Fees / Year ({item.currency || 'GBP'}):</strong> {item.tuitionFeePerYear}</p>
                            <p>
                              <strong className="text-slate-800">Application Fees:</strong>{' '}
                              <span className={String(item.applicationFee || '').includes('0') ? 'text-emerald-700 font-semibold' : 'text-slate-700'}>
                                {item.applicationFee || (item.country === 'UK' || item.country === 'Australia' ? '0 (No Application Fee)' : 'Check Portal')}
                              </span>
                            </p>
                            <p><strong className="text-slate-800">{depositLabel}</strong> {item.minDeposit || item.minDepositForCAS}</p>
                            <p><strong className="text-slate-800">Duration:</strong> {item.duration}</p>
                            <p><strong className="text-slate-800">Upcoming Intakes:</strong> {intakesDisplay}</p>
                            <p><strong className="text-slate-800">English Requirement:</strong> {item.englishRequirement || 'Waiver'}</p>
                            {item.eligibility && (
                              <p><strong className="text-slate-800">Onshore Eligibility:</strong> {item.eligibility}</p>
                            )}
                          </div>
                        </>
                      ) : (
                        <>
                          <h3 className="text-xl font-bold text-slate-900 mt-3">{item.name}</h3>
                          <div className="flex flex-wrap gap-4 text-xs text-slate-500 mt-2">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {item.city}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {intakesDisplay}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5" />
                              {item.tuition}
                            </span>
                          </div>
                          {item.eligibility && (
                            <div className="mt-3 p-3 rounded-xl bg-amber-50/70 border border-amber-200/70">
                              <p className="text-[11px] font-bold uppercase text-amber-800">
                                Onshore Transfer Eligibility
                              </p>
                              <p className="text-xs text-slate-700 mt-0.5">{item.eligibility}</p>
                            </div>
                          )}
                          <ul className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                            {(item.courses || []).map((course, idx) => (
                              <li key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                                {course}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setAppForm({
                          ...appForm,
                          currentCountry: item.country,
                          targetUniversity: isCourseCard ? item.universityName : item.name,
                          course: isCourseCard ? item.courseName : (item.courses && item.courses[0]) || ''
                        });
                        navigate('student-portal');
                      }}
                      className="mt-6 w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"
                    >
                      Apply to {isCourseCard ? item.courseName + ' (' + item.universityName + ')' : item.name.split(' (')[0]}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activePage === 'student-portal' && (
          <section className="max-w-7xl mx-auto px-4 py-12">
            {!currentUser ? (
              <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-5">
                <div className="flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                      authMode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Student Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                      authMode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMode === 'signup' && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Your Full Name"
                          value={authForm.name}
                          onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp Number</label>
                        <input
                          type="tel"
                          placeholder="+1 ..."
                          value={authForm.phone || ''}
                          onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Current Study Country</label>
                        <select
                          value={authForm.country}
                          onChange={(e) => setAuthForm({ ...authForm, country: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="Canada">Canada</option>
                          <option value="USA">USA</option>
                          <option value="Australia">Australia</option>
                          <option value="UK">UK</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Password (Min. 6 characters)</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        placeholder="••••••••"
                        value={authForm.password}
                        onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-slate-400"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition"
                  >
                    {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign In to Student Portal' : 'Create Account & Continue'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Student Welcome Header + Bell Notification Button */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">Student Account</span>
                    <h1 className="text-2xl font-bold text-slate-900 mt-2">Welcome, {currentUser.name}</h1>
                    <p className="text-sm text-slate-500">{currentUser.email}</p>
                  </div>
                  <div className="flex items-center gap-2.5 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={handleOpenBellPopup}
                      className="relative px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-semibold flex items-center gap-2 transition"
                    >
                      <Bell className="w-4 h-4 text-amber-600" />
                      <span>Messages</span>
                      {unreadStudentNotesCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold">
                          {unreadStudentNotesCount}
                        </span>
                      )}
                    </button>
                    <button
                      onClick={handleLogout}
                      className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>

                {/* Student Application Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Total Applications Submitted
                    </p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-2">
                      {studentTotalSubmitted}
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-emerald-200 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Total Accepted
                    </p>
                    <p className="text-3xl font-extrabold text-emerald-700 mt-2">
                      {studentTotalAccepted}
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-red-200 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Total Rejected
                    </p>
                    <p className="text-3xl font-extrabold text-red-600 mt-2">
                      {studentTotalRejected}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Student Profile & Test Details</h2>
                      <p className="text-xs text-slate-500">
                        {profileUpdated
                          ? 'Profile updated! You can now submit your application below.'
                          : 'Please complete this profile form and click Update before submitting your application.'}
                      </p>
                    </div>
                    {profileUpdated && (
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                        Updated
                      </span>
                    )}
                  </div>

                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name as per Passport</label>
                        <input
                          type="text"
                          required
                          value={profileForm.fullNamePassport}
                          onChange={(e) => setProfileForm({ ...profileForm, fullNamePassport: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Alternate Contact Number</label>
                        <input
                          type="tel"
                          required
                          value={profileForm.altPhone}
                          onChange={(e) => setProfileForm({ ...profileForm, altPhone: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Current Address</label>
                        <input
                          type="text"
                          required
                          value={profileForm.currentAddress}
                          onChange={(e) => setProfileForm({ ...profileForm, currentAddress: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Permanent Address</label>
                        <input
                          type="text"
                          required
                          value={profileForm.permanentAddress}
                          onChange={(e) => setProfileForm({ ...profileForm, permanentAddress: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Passport Number</label>
                        <input
                          type="text"
                          required
                          value={profileForm.passportNumber}
                          onChange={(e) => setProfileForm({ ...profileForm, passportNumber: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Passport Expiry Date</label>
                        <input
                          type="date"
                          required
                          value={profileForm.passportExpiry}
                          onChange={(e) => setProfileForm({ ...profileForm, passportExpiry: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="flex flex-wrap items-center gap-6">
                        <span className="text-xs font-semibold text-slate-700">Any Refusal?</span>
                        <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="radio"
                            name="anyRefusal"
                            checked={profileForm.anyRefusal === 'Yes'}
                            onChange={() => setProfileForm({ ...profileForm, anyRefusal: 'Yes' })}
                          />
                          Yes
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="radio"
                            name="anyRefusal"
                            checked={profileForm.anyRefusal === 'No'}
                            onChange={() => setProfileForm({ ...profileForm, anyRefusal: 'No', refusalLetter: '' })}
                          />
                          No
                        </label>
                      </div>

                      {profileForm.anyRefusal === 'Yes' && (
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Refusal Letter (Upload if any)
                          </label>
                          <input
                            type="file"
                            onChange={(e) =>
                              setProfileForm({ ...profileForm, refusalLetter: e.target.files?.[0]?.name || '' })
                            }
                            className="w-full text-xs text-slate-600"
                          />
                          {profileForm.refusalLetter && (
                            <p className="text-xs text-emerald-700 mt-1">Selected: {profileForm.refusalLetter}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">English Exam Type</label>
                        <select
                          value={profileForm.englishExamType}
                          onChange={(e) => setProfileForm({ ...profileForm, englishExamType: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="IELTS">IELTS</option>
                          <option value="PTE">PTE</option>
                          <option value="Duolingo">Duolingo</option>
                          <option value="TOEFL">TOEFL</option>
                          <option value="Other">Other Test</option>
                        </select>
                      </div>

                      {profileForm.englishExamType === 'Other' && (
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Other Test Name</label>
                          <input
                            type="text"
                            placeholder="Enter test name"
                            value={profileForm.otherTestName}
                            onChange={(e) => setProfileForm({ ...profileForm, otherTestName: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Test Exam Date</label>
                        <input
                          type="date"
                          value={profileForm.englishExamDate}
                          onChange={(e) => setProfileForm({ ...profileForm, englishExamDate: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Overall Score</label>
                        <input
                          type="text"
                          value={profileForm.overallScore}
                          onChange={(e) => setProfileForm({ ...profileForm, overallScore: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Reading Score</label>
                        <input
                          type="text"
                          value={profileForm.readingScore}
                          onChange={(e) => setProfileForm({ ...profileForm, readingScore: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Listening Score</label>
                        <input
                          type="text"
                          value={profileForm.listeningScore}
                          onChange={(e) => setProfileForm({ ...profileForm, listeningScore: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Writing Score</label>
                        <input
                          type="text"
                          value={profileForm.writingScore}
                          onChange={(e) => setProfileForm({ ...profileForm, writingScore: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Speaking Score</label>
                        <input
                          type="text"
                          value={profileForm.speakingScore}
                          onChange={(e) => setProfileForm({ ...profileForm, speakingScore: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Any other detail you want to share
                      </label>
                      <textarea
                        rows={3}
                        value={profileForm.otherDetails}
                        onChange={(e) => setProfileForm({ ...profileForm, otherDetails: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={updatingProfile}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm disabled:opacity-50"
                    >
                      {updatingProfile ? 'Updating...' : 'Update'}
                    </button>
                  </form>
                </div>

                <div className="grid lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 h-fit">
                    <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Upload className="w-5 h-5 text-blue-700" /> Submit New Transfer Application
                    </h2>
                    <form onSubmit={handleApplicationSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Current Study Country</label>
                        <select
                          value={appForm.currentCountry}
                          onChange={(e) => {
                            const selectedCountry = e.target.value;
                            const countryUnis = universities.filter((u) => u.country === selectedCountry);
                            const uniqueUnis = [
                              ...new Set(countryUnis.map((u) => u.universityName || u.name).filter(Boolean)),
                            ];
                            const nextUni = uniqueUnis[0] || '';
                            const nextCourses = [
                              ...new Set(
                                countryUnis
                                  .filter((u) => (u.universityName || u.name) === nextUni)
                                  .flatMap((u) => (u.courseName ? [u.courseName] : (u.courses || [])))
                                  .filter(Boolean)
                              ),
                            ];
                            setAppForm({
                              ...appForm,
                              currentCountry: selectedCountry,
                              targetUniversity: nextUni,
                              course: nextCourses[0] || '',
                            });
                          }}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="Canada">Canada</option>
                          <option value="USA">USA</option>
                          <option value="Australia">Australia</option>
                          <option value="UK">UK</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">What would you like to do?</label>
                        <select
                          value={appForm.applicationPurpose}
                          onChange={(e) => setAppForm({ ...appForm, applicationPurpose: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="I want to change my Institute">I want to change my Institute</option>
                          <option value="I want to extend my visa">I want to extend my visa</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Current College / University</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Conestoga College"
                          value={appForm.currentInstitution}
                          onChange={(e) => setAppForm({ ...appForm, currentInstitution: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Target Institution ({uniqueCountryInstitutions.length} Available in {appForm.currentCountry})
                        </label>
                        <select
                          required
                          value={
                            uniqueCountryInstitutions.includes(appForm.targetUniversity)
                              ? appForm.targetUniversity
                              : uniqueCountryInstitutions[0] || ''
                          }
                          onChange={(e) => {
                            const chosenUniName = e.target.value;
                            const matchedItems = countryFilteredInstitutions.filter(
                              (u) => (u.universityName || u.name) === chosenUniName
                            );
                            const allCoursesForUni = [
                              ...new Set(
                                matchedItems
                                  .flatMap((u) => (u.courseName ? [u.courseName] : (u.courses || [])))
                                  .filter(Boolean)
                              ),
                            ];
                            setAppForm({
                              ...appForm,
                              targetUniversity: chosenUniName,
                              course: allCoursesForUni[0] || '',
                            });
                          }}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          {uniqueCountryInstitutions.map((uniName) => (
                            <option key={uniName} value={uniName}>
                              {uniName} ({appForm.currentCountry})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Program / Course ({availableCoursesForSelectedUni.length} Available)
                        </label>
                        <select
                          required
                          value={
                            availableCoursesForSelectedUni.includes(appForm.course)
                              ? appForm.course
                              : availableCoursesForSelectedUni[0] || ''
                          }
                          onChange={(e) => setAppForm({ ...appForm, course: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          {availableCoursesForSelectedUni.map((courseTitle) => (
                            <option key={courseTitle} value={courseTitle}>
                              {courseTitle}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Intake</label>
                        <select
                          value={appForm.intake}
                          onChange={(e) => setAppForm({ ...appForm, intake: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="Jan / Spring 2027">Jan / Spring 2027</option>
                          <option value="May / Summer 2027">May / Summer 2027</option>
                          <option value="Sep / Fall 2027">Sep / Fall 2027</option>
                        </select>
                      </div>

                      <div className="pt-3 border-t border-slate-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-slate-800">Required Documents</p>
                            <p className="text-[11px] text-slate-500">
                              Upload required files or click Change Document to replace an incorrect file.
                            </p>
                          </div>
                          <a
                            href={whatsappInquiryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                          >
                            WhatsApp (+14313036515)
                          </a>
                        </div>

                        {STUDENT_DOC_SLOTS.map((slot) => {
                          const ownerKey = currentUser?.email || 'guest_student';
                          const uploaded = studentDocs[ownerKey]?.[slot.id];
                          return (
                            <div
                              key={slot.id}
                              className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50/60"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-slate-900">
                                  {slot.label}{' '}
                                  <span className="font-normal text-slate-500">
                                    ({slot.required ? 'Mandatory' : 'Optional'})
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-600 truncate">
                                  {uploaded ? `Uploaded: ${uploaded.fileName}` : 'Not uploaded yet'}
                                </div>
                              </div>

                              <label className="shrink-0 cursor-pointer px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold">
                                {uploaded ? 'Change Document' : 'Upload'}
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={(e) => handleDocUpload(slot.id, slot.label, e.target.files?.[0])}
                                />
                              </label>
                            </div>
                          );
                        })}
                      </div>

                      <button
                        type="submit"
                        disabled={submittingApp || !profileUpdated}
                        className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold disabled:opacity-50"
                      >
                        {submittingApp
                          ? 'Submitting...'
                          : !profileUpdated
                          ? 'Update profile to continue'
                          : 'Submit Application'}
                      </button>
                    </form>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-bold text-slate-900">My Applications ({studentApplications.length})</h2>
                      <button onClick={fetchApplications} className="text-xs font-semibold text-blue-700 hover:underline">Refresh Status</button>
                    </div>

                    {loadingApps ? (
                      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-sm text-slate-500">Loading...</div>
                    ) : studentApplications.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                        <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                        <p className="font-semibold text-slate-700">No Applications Submitted Yet</p>
                      </div>
                    ) : (
                      studentApplications.map((app) => {
                        const appNotes = myStudentNotes.filter((n) => n.appId === app.id);
                        return (
                          <div key={app.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">{app.id}</span>
                                <h3 className="text-lg font-bold text-slate-900 mt-2">{app.target_university}</h3>
                                <p className="text-sm text-slate-600">{app.course} • {app.intake}</p>
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${
                                  app.status === 'Rejected'
                                    ? 'bg-red-50 text-red-700 border-red-200'
                                    : app.status === 'Unconditional Offer Letter Ready' || app.status === 'Conditional Offer Issued'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-amber-50 text-amber-800 border-amber-200'
                                }`}
                              >
                                <Clock className="w-3.5 h-3.5" /> {app.status}
                              </span>
                            </div>

                            {/* Two-Way Conversation & Reply Box on Application Card */}
                            <div className="pt-3 border-t border-slate-100 space-y-2.5">
                              <p className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <Bell className="w-3.5 h-3.5 text-amber-600" /> Messages &amp; Document Requirements ({appNotes.length})
                              </p>

                              {appNotes.length > 0 && (
                                <div className="space-y-2 max-h-56 overflow-y-auto">
                                  {appNotes.map((note) => {
                                    const isStudent = note.sender === 'student';
                                    return (
                                      <div
                                        key={note.id}
                                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                                          isStudent
                                            ? 'bg-blue-50/70 border-blue-200 ml-5'
                                            : 'bg-amber-50/70 border-amber-200/80 mr-5'
                                        }`}
                                      >
                                        <div className="flex items-center justify-between">
                                          <span className="font-bold text-[11px] text-slate-800">
                                            {isStudent ? 'You' : 'Admissions Team'}
                                          </span>
                                          <span className="text-[10px] text-slate-400">{note.createdAt}</span>
                                        </div>
                                        {note.docRequirement && (
                                          <p className="font-bold text-amber-900">
                                            Required Document: {note.docRequirement}
                                          </p>
                                        )}
                                        {note.message && (
                                          <p className="text-slate-700">{note.message}</p>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              <div className="flex items-center gap-2 pt-1">
                                <input
                                  type="text"
                                  placeholder="Reply to admissions team..."
                                  value={studentReplyInputs[app.id] || ''}
                                  onChange={(e) =>
                                    setStudentReplyInputs((prev) => ({
                                      ...prev,
                                      [app.id]: e.target.value,
                                    }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      handleStudentSendReply(app.id, studentReplyInputs[app.id]);
                                    }
                                  }}
                                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStudentSendReply(app.id, studentReplyInputs[app.id])
                                  }
                                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1"
                                >
                                  <Send className="w-3 h-3" /> Reply
                                </button>
                              </div>
                            </div>

                            {app.offer_ready && (
                              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs font-semibold text-emerald-700">Offer Letter Ready</span>
                                <button
                                  onClick={() => handleDownloadOfferLetter(app)}
                                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5"
                                >
                                  <Download className="w-4 h-4" /> Download Offer Letter
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {activePage === 'admin-portal' && hasAdminSecretLink && (
          <section className="max-w-7xl mx-auto px-4 py-10">
            {!isAdminUnlocked ? (
              <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto mb-3">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h1 className="text-2xl font-bold text-slate-900">Admin Panel Access</h1>
                </div>
                <form onSubmit={handleAdminUnlock} className="space-y-4">
                  <input
                    type="password"
                    required
                    placeholder="Enter Admin Passcode"
                    value={adminPasswordInput}
                    onChange={(e) => setAdminPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <button type="submit" className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm">
                    Unlock Admin Dashboard
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Top Admin Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl">
                  <div>
                    <h1 className="text-2xl font-bold">Onshore Admissions — Admin Dashboard</h1>
                    <p className="text-sm text-slate-300 mt-1">
                      Clean sidebar workspace for overview numbers, applications, notes, and institutions.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={fetchApplications} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold">
                      Refresh Data
                    </button>
                    <button
                      onClick={() => {
                        setIsAdminUnlocked(false);
                        try {
                          localStorage.removeItem(ADMIN_SESSION_KEY);
                        } catch (_) {}
                      }}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-sm font-semibold"
                    >
                      Lock Admin
                    </button>
                  </div>
                </div>

                {/* Admin Sidebar + Main Content Layout */}
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  {/* Left Navigation Sidebar */}
                  <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-3 space-y-1.5 shadow-sm">
                    <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Admin Menu
                    </p>

                    <button
                      type="button"
                      onClick={() => setAdminSidebarSection('overview')}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                        adminSidebarSection === 'overview'
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <LayoutDashboard className="w-4 h-4" />
                        Overview (Numbers)
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAdminSidebarSection('applications')}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                        adminSidebarSection === 'applications'
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Users className="w-4 h-4" />
                        Student Applications
                      </span>
                      <span className="flex items-center gap-1">
                        {unreadAdminRepliesTotal > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px]">
                            {unreadAdminRepliesTotal} reply
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] ${
                            adminSidebarSection === 'applications'
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {totalApplicationsCount}
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAdminSidebarSection('institutions')}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                        adminSidebarSection === 'institutions'
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4" />
                        Bulk Upload Institutions
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAdminSidebarSection('guides')}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                        adminSidebarSection === 'guides'
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Plus className="w-4 h-4" />
                        Publish Guide
                      </span>
                    </button>
                  </aside>

                  {/* Right Content Pane */}
                  <div className="lg:col-span-9 space-y-6">
                    {/* SECTION 1: OVERVIEW (ONLY NUMBERS ON MAIN PAGE) */}
                    {adminSidebarSection === 'overview' && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              setAdminStatusTab('All');
                              setAdminSidebarSection('applications');
                            }}
                            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-400 text-left shadow-sm transition"
                          >
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              Total Applications
                            </p>
                            <p className="text-4xl font-extrabold text-slate-900 mt-2">
                              {totalApplicationsCount}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setAdminStatusTab('Conditional');
                              setAdminSidebarSection('applications');
                            }}
                            className="p-6 rounded-2xl bg-white border border-amber-200 hover:bg-amber-50/40 text-left shadow-sm transition"
                          >
                            <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                              Conditional Offer
                            </p>
                            <p className="text-4xl font-extrabold text-amber-700 mt-2">
                              {conditionalOffersCount}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setAdminStatusTab('Unconditional');
                              setAdminSidebarSection('applications');
                            }}
                            className="p-6 rounded-2xl bg-white border border-emerald-200 hover:bg-emerald-50/40 text-left shadow-sm transition"
                          >
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                              Unconditional Offer
                            </p>
                            <p className="text-4xl font-extrabold text-emerald-700 mt-2">
                              {unconditionalOffersCount}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setAdminStatusTab('Rejected');
                              setAdminSidebarSection('applications');
                            }}
                            className="p-6 rounded-2xl bg-white border border-red-200 hover:bg-red-50/40 text-left shadow-sm transition"
                          >
                            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                              Total Rejected
                            </p>
                            <p className="text-4xl font-extrabold text-red-600 mt-2">
                              {rejectedApplicationsCount}
                            </p>
                          </button>
                        </div>

                        {/* Country-Wise Application Numbers */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                            Applications by Country
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {['Canada', 'USA', 'Australia', 'UK'].map((country) => (
                              <button
                                key={country}
                                type="button"
                                onClick={() => {
                                  setAdminCountryTab(country);
                                  setAdminStatusTab('All');
                                  setAdminSidebarSection('applications');
                                }}
                                className="p-4 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-left transition"
                              >
                                <p className="text-xs font-bold text-blue-700">{country}</p>
                                <p className="text-2xl font-extrabold text-slate-900 mt-1">
                                  {adminCountryCounts[country]}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SECTION 2: STUDENT APPLICATIONS TABLE */}
                    {adminSidebarSection === 'applications' && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          {['All', 'Conditional', 'Unconditional', 'Rejected'].map((stTab) => (
                            <button
                              key={stTab}
                              type="button"
                              onClick={() => setAdminStatusTab(stTab)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                                adminStatusTab === stTab
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {stTab === 'All' ? 'All Statuses' : stTab}
                            </button>
                          ))}

                          <span className="text-slate-300 mx-1">|</span>

                          {['All', 'Canada', 'USA', 'Australia', 'UK'].map((country) => (
                            <button
                              key={country}
                              type="button"
                              onClick={() => setAdminCountryTab(country)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                                adminCountryTab === country
                                  ? 'bg-blue-700 text-white border-blue-700'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <span>{country === 'All' ? 'All Countries' : country}</span>
                              <span
                                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                                  adminCountryTab === country
                                    ? 'bg-white/20 text-white'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {adminCountryCounts[country]}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <h2 className="font-bold text-lg text-slate-900">
                                {adminStatusTab === 'All' ? 'All' : adminStatusTab}{' '}
                                {adminCountryTab === 'All' ? 'Student Applications' : `${adminCountryTab} Applications`}{' '}
                                ({filteredAdminApplications.length})
                              </h2>
                              <p className="text-xs text-slate-500 mt-0.5">
                                Click Notes &amp; Reply to view previous messages, read student replies, or send a new note.
                              </p>
                            </div>
                            <div className="relative w-full sm:w-72">
                              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                              <input
                                type="text"
                                placeholder="Search ID, student, university..."
                                value={adminSearchQuery}
                                onChange={(e) => setAdminSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs"
                              />
                            </div>
                          </div>

                          {filteredAdminApplications.length === 0 ? (
                            <div className="p-8 text-center text-sm text-slate-500">No matching applications found.</div>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                                    <th className="py-3.5 px-4">Ref ID</th>
                                    <th className="py-3.5 px-4">Student</th>
                                    <th className="py-3.5 px-4">Country</th>
                                    <th className="py-3.5 px-4">Target Institution</th>
                                    <th className="py-3.5 px-4">Update Status</th>
                                    <th className="py-3.5 px-4">Notes &amp; Docs</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-sm">
                                  {filteredAdminApplications.map((app) => {
                                    const threadForApp = studentNotes.filter((n) => n.appId === app.id);
                                    const unreadReplyCount = threadForApp.filter(
                                      (n) => n.sender === 'student' && !n.adminRead
                                    ).length;
                                    return (
                                      <tr key={app.id}>
                                        <td className="py-4 px-4 font-mono font-bold text-blue-700">{app.id}</td>
                                        <td className="py-4 px-4">
                                          <p className="font-semibold">{app.student_name}</p>
                                          <p className="text-xs text-slate-500">{app.student_email}</p>
                                        </td>
                                        <td className="py-4 px-4">
                                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                                            {app.current_country || 'N/A'}
                                          </span>
                                        </td>
                                        <td className="py-4 px-4">
                                          <p className="font-semibold">{app.target_university}</p>
                                          <p className="text-xs text-slate-500">{app.course}</p>
                                        </td>
                                        <td className="py-4 px-4">
                                          <select
                                            value={app.status}
                                            onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                                            className={`px-3 py-2 rounded-xl border text-xs font-semibold ${
                                              app.status === 'Rejected'
                                                ? 'bg-red-50 text-red-700 border-red-300'
                                                : 'bg-white text-slate-900 border-slate-300'
                                            }`}
                                          >
                                            {STATUS_STEPS.map((st) => (
                                              <option
                                                key={st}
                                                value={st}
                                                className={st === 'Rejected' ? 'text-red-700 font-semibold bg-red-50' : 'text-slate-900 bg-white'}
                                              >
                                                {st}
                                              </option>
                                            ))}
                                          </select>
                                          {(app.status === 'Conditional Offer Issued' || app.status === 'Unconditional Offer Letter Ready') && (
                                            <div className="mt-2 space-y-1">
                                              <label className="block text-[11px] font-semibold text-emerald-700">Upload Offer Letter</label>
                                              <input
                                                type="file"
                                                accept=".pdf,.png,.jpg,.jpeg"
                                                onChange={(e) => handleUploadOfferLetter(app.id, e.target.files?.[0])}
                                                className="block w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                                              />
                                              {offerLetters?.[app.id]?.fileName && (
                                                <p className="text-[11px] text-emerald-800 truncate">Uploaded: {offerLetters[app.id].fileName}</p>
                                              )}
                                            </div>
                                          )}
                                        </td>
                                        <td className="py-4 px-4">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <button
                                              type="button"
                                              onClick={() => handleOpenAdminNoteModal(app)}
                                              className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold text-xs flex items-center gap-1"
                                            >
                                              <MessageSquarePlus className="w-3.5 h-3.5" />
                                              Notes &amp; Reply {threadForApp.length > 0 ? `(${threadForApp.length})` : ''}
                                              {unreadReplyCount > 0 && (
                                                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px]">
                                                  New
                                                </span>
                                              )}
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setOpenDocStudentEmail(openDocStudentEmail === app.student_email ? null : app.student_email)}
                                              className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs"
                                            >
                                              Docs
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>

                        {openDocStudentEmail && (
                          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-bold text-base text-slate-900">Student Documents: {openDocStudentEmail}</h3>
                              <button type="button" onClick={() => setOpenDocStudentEmail(null)} className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50">Close</button>
                            </div>
                            {(!studentDocs[openDocStudentEmail] || Object.keys(studentDocs[openDocStudentEmail]).length === 0) ? (
                              <p className="text-sm text-slate-500">This student has not uploaded any documents yet.</p>
                            ) : (
                              <div className="space-y-2">
                                {STUDENT_DOC_SLOTS.map((slot) => {
                                  const item = studentDocs[openDocStudentEmail]?.[slot.id];
                                  return (
                                    <div key={slot.id} className="flex flex-wrap items-center justify-between gap-2 text-sm py-2 px-3 rounded-xl border border-slate-100 bg-slate-50/50">
                                      <div>
                                        <span className="font-medium text-slate-800">{slot.label}</span>
                                        <span className="text-xs text-slate-500 ml-1">({slot.required ? 'Mandatory' : 'Optional'})</span>
                                        <span className="text-slate-600 ml-2">{item ? item.fileName : 'Pending'}</span>
                                      </div>
                                      {item?.dataUrl && (
                                        <a href={item.dataUrl} download={item.fileName || `${slot.id}.pdf`} className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Download</a>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* SECTION 3: BULK UPLOAD INSTITUTIONS */}
                    {adminSidebarSection === 'institutions' && (
                      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                          <Building2 className="w-5 h-5 text-blue-700" /> Bulk Upload Universities / Colleges (JSON)
                        </h2>
                        <p className="text-xs text-slate-500 mb-4">
                          Paste JSON array with name, type (University/College), country, city, eligibility, and courses.
                        </p>
                        <form onSubmit={handleBulkImportInstitutions} className="space-y-3">
                          <textarea
                            rows={7}
                            required
                            placeholder='[{"name":"New College","type":"College","country":"Canada","city":"Toronto, ON","eligibility":"Min 60%, valid Study Permit","courses":["Cloud Computing","Cybersecurity"]}]'
                            value={bulkJsonInput}
                            onChange={(e) => setBulkJsonInput(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                          />
                          <button type="submit" className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                            Import Bulk Institutions
                          </button>
                        </form>
                      </div>
                    )}

                    {/* SECTION 4: PUBLISH NEW GUIDE */}
                    {adminSidebarSection === 'guides' && (
                      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <Plus className="w-5 h-5 text-blue-700" /> Publish New Guide
                        </h2>
                        <form onSubmit={handlePublishBlog} className="space-y-3">
                          <input
                            type="text"
                            required
                            placeholder="Article Title"
                            value={newBlog.title}
                            onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                          />
                          <select
                            value={newBlog.category}
                            onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                          >
                            <option value="Canada Onshore">Canada Onshore</option>
                            <option value="USA Onshore">USA Onshore</option>
                            <option value="Australia Onshore">Australia Onshore</option>
                            <option value="UK Onshore">UK Onshore</option>
                          </select>
                          <textarea
                            rows={5}
                            required
                            placeholder="Write full guide content..."
                            value={newBlog.content}
                            onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                          />
                          <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold">
                            Publish Article
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {activePage === 'providers' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                <Building2 className="w-4 h-4" /> Institutional Partnerships
              </div>
              <h1 className="text-3xl font-bold text-slate-900">Partner With Onshore Admissions</h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('Partnership Inquiry Sent', 'We will reach out via info@onshoreadmissions.com.');
                  e.target.reset();
                }}
                className="grid sm:grid-cols-2 gap-4"
              >
                <input required placeholder="Institution Name" className="px-4 py-3 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Contact Person" className="px-4 py-3 rounded-xl border border-slate-300 text-sm" />
                <input type="email" required placeholder="Work Email" className="px-4 py-3 rounded-xl border border-slate-300 text-sm" />
                <select className="px-4 py-3 rounded-xl border border-slate-300 text-sm">
                  <option>Canada</option>
                  <option>USA</option>
                  <option>Australia</option>
                  <option>UK</option>
                </select>
                <textarea rows={3} placeholder="Partnership details..." className="sm:col-span-2 px-4 py-3 rounded-xl border border-slate-300 text-sm" />
                <button type="submit" className="sm:col-span-2 py-3 rounded-xl bg-blue-700 text-white font-semibold text-sm">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </section>
        )}

        {activePage === 'blogs' && (
          <section className="max-w-5xl mx-auto px-4 py-12">
            {selectedBlog ? (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-4">
                <button onClick={() => setSelectedBlog(null)} className="text-sm font-semibold text-blue-700 hover:underline">
                  ← Back to All Guides
                </button>
                <h1 className="text-3xl font-bold text-slate-900">{selectedBlog.title}</h1>
                <p className="text-xs text-slate-400">{selectedBlog.date} • {selectedBlog.readTime}</p>
                <p className="text-slate-700 leading-relaxed pt-4 border-t border-slate-100">{selectedBlog.content}</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                  <div key={blog.id} className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">{blog.category}</span>
                      <h3 className="text-lg font-bold text-slate-900 mt-3">{blog.title}</h3>
                      <p className="text-sm text-slate-600 mt-2">{blog.excerpt}</p>
                    </div>
                    <button onClick={() => setSelectedBlog(blog)} className="mt-5 text-sm font-semibold text-blue-700 hover:underline flex items-center gap-1">
                      Read Full Guide <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'careers' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                <Briefcase className="w-4 h-4" /> Careers
              </div>
              <h1 className="text-3xl font-bold text-slate-900">Join Onshore Admissions</h1>
              <p className="text-sm text-slate-600">Send your CV to help@onshoreadmissions.com for counselor and admissions coordinator roles.</p>
            </div>
          </section>
        )}

        {activePage === 'contact' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
                <p className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <Mail className="w-4 h-4 text-blue-700" /> help@onshoreadmissions.com
                </p>
                <p className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <Globe className="w-4 h-4 text-blue-700" /> www.onshoreadmissions.com
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('Message Sent!', 'We will reply soon.');
                  e.target.reset();
                }}
                className="space-y-3"
              >
                <input required placeholder="Your Name" className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input type="email" required placeholder="Your Email" className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <textarea rows={3} required placeholder="Your message..." className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <button type="submit" className="w-full py-3 rounded-xl bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Inquiry
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 py-10 px-4 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-300 font-semibold">© 2026 Onshore Admissions. All rights reserved.</p>
          <p>Official Support: help@onshoreadmissions.com</p>
        </div>
      </footer>

      {activePage === 'home' && (
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_TEXT)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-700"
        >
          <span>WhatsApp Chat</span>
        </a>
      )}
    </div>
  );
}
