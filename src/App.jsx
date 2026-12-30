import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  GraduationCap,
  MapPin,
  Search,
  FileText,
  CheckCircle2,
  Clock,
  Upload,
  LogOut,
  Users,
  Building2,
  BookOpen,
  Briefcase,
  Phone,
  Mail,
  Globe,
  Menu,
  X,
  ArrowRight,
  Download,
  Lock,
  Plus,
  Send,
  Sparkles,
  Calendar,
  DollarSign,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Bell,
  MessageSquarePlus,
  LayoutDashboard,
  UserPlus,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { UNIVERSITIES_DATA } from './universitiesData';
import { supabase } from './supabaseClient';

const WHATSAPP_NUMBER = '14313036515';
const WHATSAPP_DEFAULT_TEXT = 'Hi! I would like help with study transfer / extension / admissions.';

const EMPLOYEE_PORTAL_SLUG = 'employee-0066';
const ADMIN_PORTAL_SLUG = 'admin';
const STORAGE_BUCKET = 'portal-documents';
const ALERT_EMAIL = 'help@onshoreadmissions.com';

const EMPLOYEES_STORAGE_KEY = 'onshore_employees_v1';
const ASSIGNMENTS_STORAGE_KEY = 'onshore_app_assignments_v1';
const EMP_SESSION_KEY = 'onshore_logged_in_employee_v1';
const EMP_ADMIN_NOTES_KEY = 'onshore_employee_admin_notes_v1';
const STUDENT_NOTES_STORAGE_KEY = 'onshore_student_notes_v1';

const ADMIN_SESSION_KEY = 'onshore_admin_unlocked_v1';
const ADMIN_PASSCODE = 'ONSHORE2026';

const INITIAL_UNIVERSITIES = Array.isArray(UNIVERSITIES_DATA) ? UNIVERSITIES_DATA : [];

const INITIAL_BLOGS = [
  {
    id: 'blog-1',
    title: 'How to Transfer Colleges Onshore Without Losing Study Status',
    category: 'Canada Onshore',
    date: 'Dec 2026',
    readTime: '4 min read',
    excerpt: 'Key steps for onshore students planning a college or university transfer.',
    content:
      'Students transferring onshore should keep enrollment active, review DLI requirements, prepare transcripts and current permit copies, and submit transfer applications before the upcoming term deadline.',
  },
  {
    id: 'blog-2',
    title: 'US F-1 SEVIS Transfer Checklist for International Students',
    category: 'USA Onshore',
    date: 'Dec 2026',
    readTime: '5 min read',
    excerpt: 'What to prepare before requesting a SEVIS record transfer to a new institution.',
    content:
      'Maintain full-time status, gather recent I-20s, transcripts, and passport/visa copies, and coordinate transfer release dates carefully with your new school.',
  },
  {
    id: 'blog-3',
    title: 'UK & Australia Onshore Program Switches: What to Know',
    category: 'UK Onshore',
    date: 'Dec 2026',
    readTime: '4 min read',
    excerpt: 'Understanding intakes, deposits, and required documents for onshore course changes.',
    content:
      'Check upcoming intakes, academic prerequisites, English/MOI requirements, and deposit timelines early so your application moves smoothly.',
},
  {
    id: 'onshore-vs-offshore-admissions-guide',
    title: 'Already Abroad? Thinking of Changing Colleges or Extending Your Course? Read This Onshore vs. Offshore Guide',
    category: 'Onshore Admissions',
    date: 'Dec 2026',
    readTime: '5 min read',
    excerpt: 'Already studying in Canada, Australia, or the USA? Learn the real difference between Onshore and Offshore admissions, common mistakes to avoid, and how to handle college transfers or course extensions.',
    content: 'If you are studying in Canada, Australia, or the USA—or planning to move there soon—you have probably heard the terms “Onshore” and “Offshore” admissions. Yet many international students don’t fully understand the difference between the two. That confusion can lead to wasted tuition fees, delayed timelines, or even unnecessary risks to your visa status. In this guide, we break down what Onshore and Offshore admissions actually mean, who each one is for, and how to make the right move for your future.\n\n1. What Is an Offshore Admission?\nPut simply, an Offshore Admission is when you apply to a college or university abroad while still living in your home country (for example, applying from India).\n- Who is it for? First-time international students applying for a new study visa.\n- Typical process: Apply for an offer letter → Pay tuition fees → Lodge your study visa application → Fly once approved.\n- Key challenge: Offshore applications usually face stricter documentation checks, stronger Statement of Purpose (SOP) requirements, and longer visa processing times.\n\n2. What Is an Onshore Admission?\nAn Onshore Admission is when you are already physically inside the destination country (such as Canada, Australia, or the USA) and apply to a new college, university, or program from there.\n- Who is it for?\n  • Students who want to change their college, university, or course (transfer).\n  • Students whose current program is ending and who need to extend their study permit.\n  • Individuals already in the country on another eligible visa who want to switch to a study program (depending on current country-specific rules).\n- Biggest advantage: You are already on the ground. You can visit campuses in person, compare options clearly, and often complete your admission and transfer process more smoothly than from offshore.\n\nAt a Glance: Onshore vs. Offshore Admissions\n• Offshore Admission — Location: Home Country (e.g., India) | Goal: First-time Study Visa | Speed: Moderate to Slow | Risks: Higher visa refusal scrutiny\n• Onshore Admission — Location: Destination Country (Canada / Australia / USA) | Goal: College Transfer, Course Extension, New Program | Speed: Often Faster & More Flexible | Risks: Eligibility mistakes (e.g., work permit impact)\n\n3 Common Mistakes Students Make\n1. Switching Colleges Without Checking Rules: Many onshore students change colleges based on a friend’s advice—without checking how the switch affects their post-graduation work permit eligibility or future PR pathway.\n2. Waiting Until the Last Minute: If you need to extend your study permit or start a new course, don’t wait until your visa is about to expire. Start planning at least 3–4 months in advance.\n3. Using One-Size-Fits-All Advice: Offshore and onshore admission rules are very different. Always work with a counselor who understands onshore transfers and current institutional guidelines.\n\nWhich Option Is Right for You?\n- If you are still in your home country and applying for the first time, you will go through the Offshore Admission route.\n- If you are already in Canada, Australia, or the USA and want to switch colleges, pick a better course, or extend your studies, Onshore Admission is the pathway built for you.\n\nNeed help with a college transfer or study extension? Reach out to our team for personalized guidance before you make your next move.'
  }, 
];

const DESTINATION_SLIDES = [
  {
    country: 'Canada',
    tag: 'PGWP & DLI Transfer',
    points: ['College & University transfers', 'Study permit extension support', 'Jan / May / Sep intakes'],
  },
  {
    country: 'USA',
    tag: 'F-1 & STEM Pathways',
    points: ['SEVIS transfer guidance', 'Merit scholarship options', 'Spring & Fall admissions'],
  },
  {
    country: 'Australia',
    tag: 'Subclass 500 Onshore',
    points: ['Onshore course & uni switches', 'CoE & deposit guidance', 'Major metro & regional hubs'],
  },
  {
    country: 'UK',
    tag: 'Jan 2027 & Beyond',
    points: ['Fast-track onshore admissions', 'Zero application fee options', 'Undergraduate & Master programs'],
  },
];

const STATUS_STEPS = [
  'Draft - Pending Student Review',
  'Pending Payment',
  'Application Submitted',
  'Under Review',
  'Conditional Offer Issued',
  'Unconditional Offer Letter Ready',
  'Rejected',
];

const ONSHORE_DOC_SLOTS = [
  { id: 'passport', label: 'Passport Copy (Bio + Stamp Pages)', required: true },
  { id: 'current_visa', label: 'Current Study Permit / Visa / I-20 / CoE', required: true },
  { id: 'transcripts', label: 'Academic Transcripts & Certificates', required: true },
  { id: 'english_test', label: 'IELTS / PTE / Duolingo / TOEFL Score Report', required: false },
  { id: 'refusal_letter', label: 'Previous Refusal Letter (If Any)', required: false },
];

const OFFSHORE_OR_COUNTRY_CHANGE_DOC_SLOTS = [
  { id: 'passport', label: 'Passport Copy (Bio + Stamp Pages)', required: true },
  {
    id: 'transcripts',
    label: 'All Academic Documents (10th, 12th & Last Qualification)',
    required: true,
  },
  { id: 'english_test', label: 'IELTS / PTE / Duolingo / TOEFL Score Report', required: false },
  { id: 'refusal_letter', label: 'Previous Refusal Letter (If Any)', required: false },
];

const ALL_DOC_SLOTS = [
  { id: 'passport', label: 'Passport Copy (Bio + Stamp Pages)', required: true },
  { id: 'current_visa', label: 'Current Study Permit / Visa / I-20 / CoE', required: true },
  {
    id: 'transcripts',
    label: 'All Academic Documents (10th, 12th & Last Qualification)',
    required: true,
  },
  { id: 'english_test', label: 'IELTS / PTE / Duolingo / TOEFL Score Report', required: false },
  { id: 'refusal_letter', label: 'Previous Refusal Letter (If Any)', required: false },
];

const INITIAL_APPLICATIONS = [];
function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (_) {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

function readSessionJson(key, fallback = null) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (_) {
    return fallback;
  }
}

function writeSessionJson(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

function clearSessionKey(key) {
  try {
    sessionStorage.removeItem(key);
  } catch (_) {}
}

function detectPortalModeFromUrl() {
  if (typeof window === 'undefined') return 'public';
  const path = (window.location.pathname || '').replace(/\/+$/, '').toLowerCase();
  if (path.endsWith(`/${EMPLOYEE_PORTAL_SLUG}`)) return 'employee';
  if (path.endsWith(`/${ADMIN_PORTAL_SLUG}`) || path.endsWith('/admin-portal')) return 'admin';
  return 'public';
}

async function sendFormSubmitEmail(payload) {
  const endpoint = `https://formsubmit.co/ajax/${ALERT_EMAIL}`;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    if (res.ok) return true;
  } catch (_) {}

  try {
    await fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    return true;
  } catch (err) {
    console.error('Email alert error:', err);
    return false;
  }
}

function sanitizeFileName(name = 'document') {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

async function uploadFileToSupabaseStorage(storagePath, file) {
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(storagePath, file, { upsert: true });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(storagePath);
  return data?.publicUrl || '';
}
const PAYMENT_GATEWAY_ENABLED = false;

function getCurrencyForCountry(country = 'Canada') {
  const map = {
    Canada: 'CAD',
    UK: 'GBP',
    USA: 'USD',
    Australia: 'AUD',
  };
  return map[country] || 'USD';
}

function parseFeeAmount(rawFee) {
  if (typeof rawFee === 'number') return Number.isFinite(rawFee) ? rawFee : 0;
  const str = String(rawFee || '').toLowerCase().trim();
  if (!str || str.includes('free') || str.includes('waived') || str.includes('zero')) {
    return 0;
  }
  const match = str.match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 0;
}
const createSlug = (text = '') =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
export default function App() {
  const [portalMode, setPortalMode] = useState(() => detectPortalModeFromUrl());
  const [activePage, setActivePage] = useState(() => {
    if (typeof window === 'undefined') return 'home';
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path === '/blogs' || path.startsWith('/blogs/')) return 'blogs';
    if (path === '/faqs') return 'faqs';
    if (path === '/universities') return 'universities';
    if (path === '/contact') return 'contact';
    if (path === '/providers') return 'providers';
    if (path === '/careers') return 'careers';
    return 'home';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const showToast = (title, message = '') => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const onPopState = () => {
      setPortalMode(detectPortalModeFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
 useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const portalParam = params.get('portal');
    const modeParam = params.get('mode');
    const emailParam = (params.get('email') || '').trim().toLowerCase();

    if (portalParam === 'student') {
      setPortalMode('public');
      setActivePage('student-portal');
      if (modeParam === 'signin' || modeParam === 'login') {
        setAuthMode('login');
      }
      if (emailParam) {
        setAuthForm((prev) => ({ ...prev, email: emailParam }));
      }
    }
  }, []);

  const navigate = (page) => {
    setPortalMode('public');
   try {
  const targetPath = page === 'home' ? '/' : `/${page}`;
  if (window.location.pathname !== targetPath) {
    window.history.pushState({}, '', targetPath);
  }
} catch (_) {}
    setActivePage(page);
    setSelectedBlog(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== UNIVERSITIES & BLOGS ====================
  const [universities, setUniversities] = useState(() =>
    INITIAL_UNIVERSITIES.length > 0
      ? INITIAL_UNIVERSITIES
      : safeReadJson('onshore_universities_v1', [])
  );
  const [blogs, setBlogs] = useState(() => safeReadJson('onshore_blogs_v2', INITIAL_BLOGS));
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    if (INITIAL_UNIVERSITIES.length > 0) {
      setUniversities(INITIAL_UNIVERSITIES);
    }
  }, []);

  useEffect(() => {
    safeWriteJson('onshore_universities_v1', universities);
  }, [universities]);

  useEffect(() => {
    safeWriteJson('onshore_blogs_v2', blogs);
  }, [blogs]);
useEffect(() => {
  const path = window.location.pathname;
  if (path === '/blogs') {
    setActivePage('blogs');
  } else if (path === '/faqs') {
    setActivePage('faqs');
  } else if (path === '/universities') {
    setActivePage('universities');
  } else if (path === '/contact') {
    setActivePage('contact');
  } else if (path.startsWith('/blogs/')) {
    const slug = path.replace('/blogs/', '').replace(/\/$/, '');
    setActivePage('blogs');
    const found = (blogs || []).find(
      (b) => (b.slug || createSlug(b.title)) === slug
    );
    if (found) setSelectedBlog(found);
  }
}, [blogs]);
  useEffect(() => {
  const defaultTitle = 'Onshore Admissions | College Transfers & Study Extensions';
  const defaultDesc =
    'Guidance for college transfers, university changes, and study extensions.';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }

  if (activePage === 'blogs' && selectedBlog) {
    document.title = `${selectedBlog.title} | Onshore Admissions`;
    metaDesc.setAttribute(
      'content',
      (selectedBlog.excerpt || selectedBlog.content || defaultDesc).slice(0, 155)
    );
  } else if (activePage === 'blogs') {
    document.title = 'Blogs | Onshore Admissions';
    metaDesc.setAttribute('content', 'Latest guides and articles on onshore transfers.');
  } else if (activePage === 'faqs') {
    document.title = 'FAQs | Onshore Admissions';
    metaDesc.setAttribute('content', 'Frequently asked questions about onshore admissions.');
  } else if (activePage === 'universities') {
    document.title = 'Universities | Onshore Admissions';
    metaDesc.setAttribute('content', 'Explore partner colleges and universities.');
  } else if (activePage === 'contact') {
    document.title = 'Contact | Onshore Admissions';
    metaDesc.setAttribute('content', 'Get in touch with our admissions team.');
  } else {
    document.title = defaultTitle;
    metaDesc.setAttribute('content', defaultDesc);
   }

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  canonical.setAttribute(
    'href',
    `https://www.onshoreadmissions.com${cleanPath === '/' ? '' : cleanPath}`
  );
}, [activePage, selectedBlog]);
  const [countryFilter, setCountryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const destinationSliderRef = useRef(null);
  const [activeDestinationIndex, setActiveDestinationIndex] = useState(0);

  const scrollDestinationSlider = (target) => {
    const container = destinationSliderRef.current;
    if (!container) return;
    const total = DESTINATION_SLIDES.length;
    const nextIdx =
      target === 'next'
        ? (activeDestinationIndex + 1) % total
        : target === 'prev'
        ? (activeDestinationIndex - 1 + total) % total
        : Math.max(0, Math.min(total - 1, target));
    setActiveDestinationIndex(nextIdx);
    container.scrollTo({
      left: nextIdx * container.clientWidth,
      behavior: 'smooth',
    });
  };

  // ==================== STUDENT AUTH & PROFILE ====================
  const [currentUser, setCurrentUser] = useState(() =>
    safeReadJson('onshore_current_user_v1', null)
  );
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    country: 'Canada',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const [profileForm, setProfileForm] = useState({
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
  });
  const [profileUpdated, setProfileUpdated] = useState(false);
  const [updatingProfile, setUpdatingProfile] = useState(false);
const [openProfileSection, setOpenProfileSection] = useState('personal');
  const [activeStudentTab, setActiveStudentTab] = useState('overview');
  useEffect(() => {
    if (!currentUser) {
      setProfileUpdated(false);
      return;
    }
    const savedProfile = safeReadJson(`onshore_profile_${currentUser.email}`, null);
    if (savedProfile) {
      setProfileForm((prev) => ({ ...prev, ...savedProfile }));
      setProfileUpdated(true);
    } else {
      setProfileForm((prev) => ({
        ...prev,
        fullNamePassport: currentUser.name || prev.fullNamePassport,
        altPhone: currentUser.phone || prev.altPhone,
      }));
      setProfileUpdated(false);
    }
  }, [currentUser]);

const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = authForm.email.trim().toLowerCase();
    const derivedName =
      authMode === 'signup'
        ? authForm.name.trim() || 'Student'
        : cleanEmail.split('@')[0] || 'Student';

    const userObj = {
      name: derivedName,
      email: cleanEmail,
      phone: (authForm.phone || '').trim(),
      country: authForm.country || 'Canada',
    };

    setCurrentUser(userObj);
    safeWriteJson('onshore_current_user_v1', userObj);
    showToast(
      authMode === 'signup' ? 'Account Created' : 'Signed In',
      `Welcome, ${userObj.name}`
    );

    if (authMode === 'signup') {
      setAuthLoading(true);
      try {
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
          .then(({ error: signupInsertError }) => {
            if (signupInsertError) {
              console.error('Supabase student_signups insert error:', signupInsertError);
              showToast('Signup Sync Error', signupInsertError.message);
            }
          });

        sendFormSubmitEmail({
          _subject: `New Student Registration: ${userObj.name}`,
          Event_Type: 'Student Sign Up',
          Full_Name: userObj.name,
          Email: userObj.email,
          Phone: userObj.phone || 'N/A',
          Current_Country: userObj.country,
        }).catch(() => {});
      } finally {
        setAuthLoading(false);
      }
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('onshore_current_user_v1');
    } catch (_) {}
    showToast('Logged Out', 'You have been signed out of the student portal.');
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setUpdatingProfile(true);
    setTimeout(() => {
      safeWriteJson(`onshore_profile_${currentUser.email}`, profileForm);
      setProfileUpdated(true);
      setUpdatingProfile(false);
      showToast('Profile Updated', 'Your student profile & test details are saved.');
    }, 200);
  };

  // ==================== APPLICATIONS & DOCUMENTS ====================
  const [applications, setApplications] = useState(() =>
    safeReadJson('onshore_applications_v1', INITIAL_APPLICATIONS)
  );
  const [loadingApps, setLoadingApps] = useState(false);
  const [submittingApp, setSubmittingApp] = useState(false);
const [pendingCheckout, setPendingCheckout] = useState(null);
  useEffect(() => {
    safeWriteJson('onshore_applications_v1', applications);
  }, [applications]);

  // ==================== TEAM EMPLOYEES & ASSIGNMENTS ====================
 const [employees, setEmployees] = useState([]);

// ---------------- EMPLOYEE LIVE PRESENCE & WORKING HOURS ----------------
  const [employeeSessions, setEmployeeSessions] = useState([]);

  const formatDuration = (mins) => {
    const total = Math.max(0, Number(mins) || 0);
    const h = Math.floor(total / 60);
    const m = total % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const fetchEmployeeSessions = async () => {
    try {
      const { data, error } = await supabase
        .from('employee_sessions')
        .select('*')
        .order('last_seen', { ascending: false });
      if (!error && Array.isArray(data)) {
        setEmployeeSessions(data);
      }
    } catch (_) {}
  };
const startEmployeeSessionTracking = async (emp) => {
    const empId = String(emp?.empId || emp?.emp_id || '').toUpperCase();
    if (!empId) return;

    if (window.__onshoreEmpHeartbeatTimer) {
      clearInterval(window.__onshoreEmpHeartbeatTimer);
    }

    let sessionId = localStorage.getItem('onshore_emp_session_id') || '';
    let loginAtMs = Date.now();

    try {
      if (!sessionId) {
        const { data, error } = await supabase
          .from('employee_sessions')
          .insert([{
            emp_id: empId,
            emp_name: emp?.name || empId,
            is_online: true,
            total_minutes: 0,
          }])
          .select()
          .single();

        if (!error && data?.id) {
          sessionId = data.id;
          loginAtMs = new Date(data.login_at || Date.now()).getTime();
          localStorage.setItem('onshore_emp_session_id', sessionId);
        }
      } else {
        const { data } = await supabase
          .from('employee_sessions')
          .select('login_at')
          .eq('id', sessionId)
          .single();
        if (data?.login_at) {
          loginAtMs = new Date(data.login_at).getTime();
        }
      }
    } catch (_) {}

    const pushHeartbeat = async () => {
      if (!sessionId) return;
      const mins = Math.max(0, Math.floor((Date.now() - loginAtMs) / 60000));
      try {
        await supabase
          .from('employee_sessions')
          .update({
            last_seen: new Date().toISOString(),
            is_online: true,
            total_minutes: mins,
          })
          .eq('id', sessionId);
      } catch (_) {}
    };

    await pushHeartbeat();
    await fetchEmployeeSessions();
    window.__onshoreEmpHeartbeatTimer = setInterval(pushHeartbeat, 60000);
  };
  useEffect(() => {
    fetchEmployeeSessions();
    const interval = setInterval(fetchEmployeeSessions, 30000);
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    safeWriteJson(EMPLOYEES_STORAGE_KEY, employees);
  }, [employees]);

  const [appAssignments, setAppAssignments] = useState(() =>
    safeReadJson(ASSIGNMENTS_STORAGE_KEY, {
      'APP-1001': 'EMP-0066',
      'APP-1002': 'EMP-0066',
    })
  );

  useEffect(() => {
    safeWriteJson(ASSIGNMENTS_STORAGE_KEY, appAssignments);
  }, [appAssignments]);

  // ==================== STUDENT <-> ADMIN/EMPLOYEE NOTES ====================
  const [studentNotes, setStudentNotes] = useState(() =>
    safeReadJson(STUDENT_NOTES_STORAGE_KEY, [
      {
        id: 'note-init-1',
        appId: 'APP-1001',
        studentEmail: 'rohan.student@example.com',
        sender: 'admin',
        senderLabel: 'Admissions Team',
        docRequirement: 'Current Study Permit Copy',
        message: 'Please ensure your valid study permit copy is uploaded for onshore transfer review.',
        createdAt: '2026-12-03 10:15 AM',
        studentRead: false,
        adminRead: true,
      },
    ])
  );

  useEffect(() => {
    safeWriteJson(STUDENT_NOTES_STORAGE_KEY, studentNotes);
  }, [studentNotes]);

  const [empAdminNotes, setEmpAdminNotes] = useState(() =>
    safeReadJson(EMP_ADMIN_NOTES_KEY, [])
  );

  useEffect(() => {
    safeWriteJson(EMP_ADMIN_NOTES_KEY, empAdminNotes);
  }, [empAdminNotes]);

  // ==================== SUPABASE SYNC ON LOAD ====================
  const syncFromSupabase = async () => {
    try {
     const { data: empRows, error: empErr } = await supabase
        .from('employees')
        .select('*');
      if (!empErr) {
        const mappedEmps = (empRows || []).map((r) => ({
          empId: (r.emp_id || '').toUpperCase(),
          name: r.name,
          phone: r.phone || '',
          email: r.email,
          country: r.country || '',
          password: r.password,
          active: r.active !== false,
          createdAt: r.created_at || '',
        }));
        setEmployees(mappedEmps);
        safeWriteJson(EMPLOYEES_STORAGE_KEY, mappedEmps);
      }

      const { data: appRows } = await supabase.from('applications').select('*');
      if (appRows && appRows.length > 0) {
        const mappedApps = appRows.map((a) => ({
          id: a.id,
          student_name: a.student_name || a.profile?.fullNamePassport || 'Student',
          student_email: a.student_email || '',
          current_country: a.current_country || '',
          target_country: a.target_country || a.profile?.targetCountry || a.current_country || '',
          application_purpose:
            a.application_purpose ||
            a.profile?.applicationPurpose ||
            'I want to change my Institute',
          current_institution: a.current_institution || '',
          target_university: a.target_university || a.target_institution || '',
          course: a.course || a.target_course || '',
          intake: a.intake || 'Jan / Spring 2027',
          status: a.status || 'Application Submitted',
          offer_ready: Boolean(a.offer_ready),
          profile: a.profile || {},
          created_at: a.created_at ? String(a.created_at).slice(0, 10) : '',
          
          payment_status:
            a.payment_status ||
            (a.status === 'Pending Payment' ? 'Pending Payment' : 'Paid'),
          payment_amount:
            Number(a.payment_amount ?? a.profile?.payment_amount) || 0,
          payment_currency:
            a.payment_currency ||
            getCurrencyForCountry(
              a.target_country || a.profile?.targetCountry || a.current_country
            ),
          paid_at: a.paid_at || null,
        }));

        setApplications((prev) => {
          const byId = new Map(prev.map((x) => [x.id, x]));
          mappedApps.forEach((remoteApp) => {
            byId.set(remoteApp.id, { ...(byId.get(remoteApp.id) || {}), ...remoteApp });
          });
          const mergedApps = Array.from(byId.values());
          safeWriteJson('onshore_applications_v1', mergedApps);
          return mergedApps;
        });

        setAppAssignments((prev) => {
          const updated = { ...prev };
          appRows.forEach((a) => {
            const empCode = (a.assigned_emp_id || a.employee_id || '').toUpperCase();
            if (a.id && empCode) {
              updated[a.id] = empCode;
            }
          });
          safeWriteJson(ASSIGNMENTS_STORAGE_KEY, updated);
          return updated;
        });
      }

      const { data: noteRows } = await supabase.from('portal_notes').select('*');
      if (noteRows && noteRows.length > 0) {
        const empInstructionRows = noteRows.filter(
          (row) => (row.app_id || row.application_id) === 'EMP-INSTRUCTION'
        );
        if (empInstructionRows.length > 0) {
          const mappedEmpNotes = empInstructionRows.map((row) => ({
            id: row.id || `empnote-${Date.now()}-${Math.random()}`,
            empId: (row.emp_id || row.employee_id || '').toUpperCase(),
            sender: row.sender || 'admin',
            senderLabel: row.sender === 'employee' ? 'Employee' : 'Admin',
            message: row.message || row.note || '',
            createdAt: row.created_at
              ? new Date(row.created_at).toLocaleString()
              : new Date().toLocaleString(),
            adminRead: row.sender === 'admin',
            empRead: row.sender === 'employee',
          }));

          setEmpAdminNotes((prev) => {
            const seen = new Set(
              prev.map((m) => `${(m.empId || '').toUpperCase()}|${m.sender}|${m.message}`)
            );
            const fresh = mappedEmpNotes.filter(
              (m) => !seen.has(`${(m.empId || '').toUpperCase()}|${m.sender}|${m.message}`)
            );
            const merged = [...prev, ...fresh];
            safeWriteJson(EMP_ADMIN_NOTES_KEY, merged);
            return merged;
          });
        }

        const studentNoteRows = noteRows.filter(
          (row) => (row.app_id || row.application_id) !== 'EMP-INSTRUCTION'
        );
        const mappedNotes = studentNoteRows.map((row) => ({
          id: row.id || `note-${Date.now()}-${Math.random()}`,
          appId: row.app_id || row.application_id || 'GENERAL',
          studentEmail: row.student_email || '',
          sender: row.sender || 'admin',
          senderLabel:
            row.sender === 'student'
              ? 'Student'
              : row.sender_label || row.emp_id || 'Admissions Team',
          docRequirement: row.required_document || '',
          message: row.message || row.note || '',
          createdAt: row.created_at
            ? new Date(row.created_at).toLocaleString()
            : new Date().toLocaleString(),
          studentRead: row.sender === 'student',
          adminRead: row.sender !== 'student',
        }));

        setStudentNotes((prev) => {
          const seen = new Set(
            prev.map((n) => `${n.appId}|${n.sender}|${n.message}|${n.docRequirement}`)
          );
          const fresh = mappedNotes.filter(
            (n) => !seen.has(`${n.appId}|${n.sender}|${n.message}|${n.docRequirement}`)
          );
          const merged = [...prev, ...fresh];
          safeWriteJson(STUDENT_NOTES_STORAGE_KEY, merged);
          return merged;
        });
      }
    } catch (err) {
      console.error('Supabase sync error:', err);
    }
  };

  useEffect(() => {
    syncFromSupabase();
  }, []);

  const fetchApplications = async () => {
    setLoadingApps(true);
    await syncFromSupabase();
    const latestApps = safeReadJson('onshore_applications_v1', INITIAL_APPLICATIONS);
    const latestEmpNotes = safeReadJson(EMP_ADMIN_NOTES_KEY, []);
    const latestStudentNotes = safeReadJson(STUDENT_NOTES_STORAGE_KEY, []);
    const latestAssignments = safeReadJson(ASSIGNMENTS_STORAGE_KEY, {});
    setApplications(latestApps);
    setEmpAdminNotes(latestEmpNotes);
    setStudentNotes(latestStudentNotes);
    setAppAssignments(latestAssignments);
    setLoadingApps(false);
    showToast('Refreshed', 'Latest applications and messages loaded.');
  };

  const [studentDocs, setStudentDocs] = useState(() =>
    safeReadJson('onshore_student_docs_v1', {})
  );
  useEffect(() => {
    safeWriteJson('onshore_student_docs_v1', studentDocs);
  }, [studentDocs]);

  const [openDocStudentEmail, setOpenDocStudentEmail] = useState(null);

  const handleDocUpload = async (slotId, slotLabel, file) => {
    if (!file) return;
    const ownerKey = (currentUser?.email || 'guest_student').toLowerCase();
    const safeOwner = sanitizeFileName(ownerKey);
    const safeName = sanitizeFileName(file.name);
    const storagePath = `student-docs/${safeOwner}/${slotId}-${Date.now()}-${safeName}`;

    const dataUrl = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });

    let publicUrl = '';
    try {
      publicUrl = await uploadFileToSupabaseStorage(storagePath, file);
    } catch (err) {
      console.error('Supabase storage upload warning:', err);
    }

    setStudentDocs((prev) => {
      const prevOwner = prev[ownerKey] || {};
      return {
        ...prev,
        [ownerKey]: {
          ...prevOwner,
          [slotId]: {
            slotId,
            label: slotLabel,
            fileName: file.name,
            dataUrl: publicUrl || dataUrl,
            publicUrl,
            uploadedAt: new Date().toLocaleString(),
          },
        },
      };
    });

    showToast('Document Uploaded', `${slotLabel}: ${file.name}`);
  };

  const [offerLetters, setOfferLetters] = useState(() =>
    safeReadJson('onshore_offer_letters_v1', {})
  );
  useEffect(() => {
    safeWriteJson('onshore_offer_letters_v1', offerLetters);
  }, [offerLetters]);

  const handleUploadOfferLetter = async (appId, file) => {
    if (!file) return;
    const safeName = sanitizeFileName(file.name);
    const storagePath = `offer-letters/${sanitizeFileName(appId)}-${Date.now()}-${safeName}`;

    const dataUrl = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });

    let publicUrl = '';
    try {
      publicUrl = await uploadFileToSupabaseStorage(storagePath, file);
    } catch (err) {
      console.error('Offer letter storage upload warning:', err);
    }

    setOfferLetters((prev) => ({
      ...prev,
      [appId]: {
        fileName: file.name,
        dataUrl: publicUrl || dataUrl,
        publicUrl,
        uploadedAt: new Date().toLocaleString(),
      },
    }));

    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, offer_ready: true } : a))
    );

    supabase
      .from('applications')
      .update({ offer_ready: true })
      .eq('id', appId)
      .then(() => {});

    showToast('Offer Letter Uploaded', `${file.name} attached to ${appId}`);
  };

  const handleDownloadOfferLetter = (app) => {
    const letter = offerLetters[app.id];
    const fileHref = letter?.publicUrl || letter?.dataUrl;
    if (fileHref) {
      const link = document.createElement('a');
      link.href = fileHref;
      link.download = letter.fileName || `${app.id}-Offer-Letter.pdf`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    const content = `ONSHORE ADMISSIONS - OFFER SUMMARY\nReference ID: ${app.id}\nStudent: ${app.student_name}\nInstitution: ${app.target_university}\nCourse: ${app.course}\nStatus: ${app.status}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${app.id}-Offer-Summary.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getFirstInstitutionAndCourse = (countryName) => {
    const list = INITIAL_UNIVERSITIES.filter((u) => u.country === countryName);
    const uni = list[0]?.universityName || list[0]?.name || '';
    const matched = list.filter((u) => (u.universityName || u.name) === uni);
    const item = matched[0];
    const course = item?.courseName || (item?.courses && item.courses[0]) || '';
    return { uni, course };
  };

  const initialCanadaDefaults = useMemo(() => getFirstInstitutionAndCourse('Canada'), []);

  const [appForm, setAppForm] = useState({
    currentCountry: 'Canada',
    applicationPurpose: 'I want to change my Institute',
    targetCountry: 'Canada',
    currentInstitution: '',
    targetUniversity: initialCanadaDefaults.uni,
    course: initialCanadaDefaults.course,
    intake: 'Jan / Spring 2027',
  });

  const isCountryChangeOrOffshore =
    appForm.currentCountry === 'India' ||
    appForm.applicationPurpose === 'I want to change my Country';

  const effectiveTargetCountry = isCountryChangeOrOffshore
    ? appForm.targetCountry || 'Canada'
    : appForm.currentCountry;

  const showCurrentInstitutionField = !isCountryChangeOrOffshore;

  const activeDocSlots = useMemo(() => {
    return isCountryChangeOrOffshore
      ? OFFSHORE_OR_COUNTRY_CHANGE_DOC_SLOTS
      : ONSHORE_DOC_SLOTS;
  }, [isCountryChangeOrOffshore]);
  
const [appProvinceFilter, setAppProvinceFilter] = useState('All');
  const [appCityFilter, setAppCityFilter] = useState('All');

  const getAppItemProvince = (u) => {
    if (u?.province && String(u.province).trim()) {
      return String(u.province).trim();
    }
    const parts = String(u?.location || '').split(',');
    return parts.length > 1 ? parts[parts.length - 1].trim() : '';
  };

  const getAppItemCity = (u) => {
    const firstPart = String(u?.location || '').split(',')[0] || '';
    return firstPart.trim();
  };

  const appProvinceOptions = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    const countryMatches = effectiveTargetCountry
      ? list.filter((u) => u.country === effectiveTargetCountry)
      : list;
    const set = new Set(
      countryMatches.map((u) => getAppItemProvince(u)).filter(Boolean)
    );
    return ['All', ...Array.from(set)];
  }, [universities, effectiveTargetCountry]);

  const appCityOptions = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    const filtered = list.filter((u) => {
      const countryOk = !effectiveTargetCountry || u.country === effectiveTargetCountry;
      const provOk =
        !appProvinceFilter ||
        appProvinceFilter === 'All' ||
        getAppItemProvince(u) === appProvinceFilter;
      return countryOk && provOk;
    });
    const set = new Set(filtered.map((u) => getAppItemCity(u)).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [universities, effectiveTargetCountry, appProvinceFilter]);
  const targetCountryFilteredInstitutions = useMemo(
    () =>
      (Array.isArray(universities) ? universities : []).filter((u) => {
        const countryOk = !effectiveTargetCountry || u.country === effectiveTargetCountry;
        const provOk =
          !appProvinceFilter ||
          appProvinceFilter === 'All' ||
          getAppItemProvince(u) === appProvinceFilter;
        const cityOk =
          !appCityFilter ||
          appCityFilter === 'All' ||
          getAppItemCity(u) === appCityFilter;
        return countryOk && provOk && cityOk;
      }),
    [universities, effectiveTargetCountry, appProvinceFilter, appCityFilter]
  );

  const uniqueTargetCountryInstitutions = useMemo(
    () => [
      ...new Set(
        targetCountryFilteredInstitutions
          .map((u) => u.universityName || u.name)
          .filter(Boolean)
      ),
    ],
    [targetCountryFilteredInstitutions]
  );

  const availableCoursesForSelectedUni = useMemo(() => {
    const selectedUni = uniqueTargetCountryInstitutions.includes(appForm.targetUniversity)
      ? appForm.targetUniversity
      : uniqueTargetCountryInstitutions[0] || '';
    const matched = targetCountryFilteredInstitutions.filter(
      (u) => (u.universityName || u.name) === selectedUni
    );
    return [
      ...new Set(
        matched
          .flatMap((u) => (u.courseName ? [u.courseName] : u.courses || []))
          .filter(Boolean)
      ),
    ];
  }, [
    targetCountryFilteredInstitutions,
    uniqueTargetCountryInstitutions,
    appForm.targetUniversity,
  ]);

  const syncSelectionForTargetCountry = (nextTargetCountry, extraFields = {}) => {
    const { uni, course } = getFirstInstitutionAndCourse(nextTargetCountry);
    setAppForm((prev) => ({
      ...prev,
      ...extraFields,
      targetCountry: nextTargetCountry,
      targetUniversity: uni,
      course,
    }));
  };
const selectedCourseMeta = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    return (
      list.find(
        (u) =>
          u.country === effectiveTargetCountry &&
          (u.universityName || u.name) === (appForm.targetUniversity || '') &&
          (u.courseName === appForm.course || (u.courses || []).includes(appForm.course))
      ) || null
    );
  }, [universities, effectiveTargetCountry, appForm.targetUniversity, appForm.course]);

  const checkoutQuote = useMemo(() => {
    const currency = getCurrencyForCountry(effectiveTargetCountry);
    const isUK = effectiveTargetCountry === 'UK';
    const appFee = isUK ? 0 : parseFeeAmount(selectedCourseMeta?.applicationFee);
    const submissionFee = 25;
    const totalFee = appFee + submissionFee;
    return {
      currency,
      appFee,
      submissionFee,
      totalFee,
      rawAppFeeText: isUK
        ? '0 GBP (Waived)'
        : selectedCourseMeta?.applicationFee || `${appFee} ${currency}`,
    };
  }, [effectiveTargetCountry, selectedCourseMeta]);
  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (!profileUpdated) {
      showToast('Profile Required', 'Please update your profile form first.');
      return;
    }
    const uploadedMap = studentDocs[(currentUser.email || '').toLowerCase()] || {};
    const missingRequiredDocs = activeDocSlots.filter(
      (slot) => slot.required && !uploadedMap[slot.id]
    );
    if (missingRequiredDocs.length > 0) {
      showToast(
        'Documents Required',
        `Please upload: ${missingRequiredDocs.map((d) => d.label).join(', ')}`
      );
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

    const draftApp = {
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
      status: 'Pending Payment',
      offer_ready: false,
      created_at: new Date().toISOString().slice(0, 10),
      profile: {
        ...profileForm,
        currentCountry: appForm.currentCountry,
        targetCountry: resolvedTargetCountry,
        applicationPurpose: appForm.applicationPurpose,
        documents: studentDocs[(currentUser.email || '').toLowerCase()] || {},
      },
    };

    setPendingCheckout({
      draftApp,
      quote: { ...checkoutQuote },
    });
    };
const finalizeApplicationSubmission = async (draftApp, paymentMeta = null) => {
    if (!draftApp || !currentUser) return;
    setSubmittingApp(true);

    const existingDraft = applications.find(
      (a) =>
        (a.student_email || '').toLowerCase() === (currentUser.email || '').toLowerCase() &&
        a.status === 'Draft - Pending Student Review'
    );

    const paymentInfo = paymentMeta || {
      paymentStatus: 'Pending Payment',
      gatewayMode: PAYMENT_GATEWAY_ENABLED ? 'live' : 'pending_invoice',
      currency: checkoutQuote.currency,
      applicationFee: checkoutQuote.appFee,
      submissionFee: checkoutQuote.submissionFee,
      totalFee: checkoutQuote.totalFee,
    };

   const finalApp = {
      ...draftApp,
      status: 'Pending Payment',
      payment_status: paymentInfo.paymentStatus,
      payment_amount: Number(paymentInfo.totalFee) || 0,
      payment_currency:
        paymentInfo.currency || getCurrencyForCountry(draftApp.target_country),
      payment_meta: paymentInfo,
    };

    setApplications((prev) => {
      const nextList = existingDraft
        ? prev.map((a) => (a.id === existingDraft.id ? { ...a, ...finalApp } : a))
        : [finalApp, ...prev];
      safeWriteJson('onshore_applications_v1', nextList);
      return nextList;
    });

    const {
      id: _ignoredId,
      created_at: _ignoredCreatedAt,
      application_purpose: _ignoredPurpose,
      payment_meta: _ignoredPayMeta,
      ...dbPayload
    } = finalApp;
const p = typeof profileForm !== 'undefined' ? (profileForm || {}) : {};
const appObj = typeof finalApp !== 'undefined' ? (finalApp || {}) : {};
const base = typeof dbPayload !== 'undefined' ? (dbPayload || {}) : {};
const userObj = typeof currentUser !== 'undefined' ? (currentUser || {}) : {};

const fullApplicationsPayload = {
  student_name: appObj.studentName ?? base.student_name ?? '',
  student_email: appObj.studentEmail ?? base.student_email ?? userObj.email ?? '',
  current_country: p.currentCountry ?? base.current_country ?? '',
  current_institution: p.currentInstitution ?? base.current_institution ?? '',
  target_university: base.target_university ?? appObj.university ?? p.targetUniversity ?? '',
  course: base.course ?? appObj.course ?? p.course ?? '',
  intake: base.intake ?? appObj.intake ?? p.intake ?? '',
  status: base.status ?? appObj.status ?? 'Under Review',
  submitted_date: base.submitted_date ?? appObj.submittedDate ?? new Date().toISOString(),
  docs: Array.isArray(base.docs) ? base.docs : (appObj.docs || []),
  offer_ready: Boolean(base.offer_ready ?? appObj.offerReady ?? false),

  phone: p.phone ?? userObj.phone ?? '',
  full_name_passport: p.fullNamePassport ?? p.fullName ?? '',
  alt_phone: p.altPhone ?? '',
  current_address: p.currentAddress ?? '',
  permanent_address: p.permanentAddress ?? '',
  passport_number: p.passportNumber ?? '',
  passport_expiry: p.passportExpiry ?? '',
  any_refusal: p.anyRefusal ?? '',
  refusal_letter: p.refusalLetter ?? '',

  english_exam_type: p.englishExamType ?? '',
  english_exam_date: p.englishExamDate ?? '',
  overall_score: p.overallScore ?? '',
  reading_score: p.readingScore ?? '',
  listening_score: p.listeningScore ?? '',
  writing_score: p.writingScore ?? '',
  speaking_score: p.speakingScore ?? '',
  other_details: p.otherDetails ?? '',
  profile_updated: true,

  assigned_emp_id: base.assigned_emp_id ?? appObj.assignedEmpId ?? null,
  assigned_employee: base.assigned_employee ?? appObj.assignedEmployee ?? null,
  employee_id: base.employee_id ?? appObj.employeeId ?? null,

  profile: {
    ...(base.profile || {}),
    ...(appObj.profile || {}),
    form_snapshot: p,
    app_snapshot: appObj,
  },
  documents: base.documents ?? appObj.documents ?? {},
  notes: Array.isArray(base.notes) ? base.notes : (appObj.notes || []),

  target_country: base.target_country ?? appObj.country ?? p.targetCountry ?? '',
  target_institution: base.target_institution ?? appObj.university ?? p.targetUniversity ?? '',
  target_course: base.target_course ?? appObj.course ?? p.course ?? '',
  offer_letter_url: base.offer_letter_url ?? appObj.offerLetterUrl ?? null,

  student_phone: p.altPhone ?? p.phone ?? userObj.phone ?? '',
  payment_status: base.payment_status ?? appObj.paymentStatus ?? 'Pending Payment',
  payment_amount: Number(base.payment_amount ?? appObj.paymentAmount ?? 0),
  payment_currency: base.payment_currency ?? appObj.paymentCurrency ?? 'CAD',
  paid_at: base.paid_at ?? appObj.paidAt ?? null,
};
    const { error: appInsertError } = existingDraft
      ? await supabase
          .from('applications')
        .update(fullApplicationsPayload)
          .eq('id', existingDraft.id)
     : await supabase.from('applications').insert([
  { id: finalApp.id, ...fullApplicationsPayload },
]);

    if (appInsertError) {
      console.error('Supabase applications insert error:', appInsertError);
      showToast('Database Sync Warning', appInsertError.message);
    }

     sendFormSubmitEmail({
      _subject: `Application (Pending Payment): ${finalApp.id} - ${finalApp.student_name}`,
      Event_Type: 'Application Pending Payment',
      Reference_ID: finalApp.id,
      Student_Name: finalApp.student_name,
      Student_Email: finalApp.student_email,
      Phone: profileForm.altPhone || currentUser.phone || 'N/A',
      Current_Country: finalApp.current_country,
      Target_Country: finalApp.target_country,
      Purpose: appForm.applicationPurpose,
      Current_Institution: finalApp.current_institution,
      Target_Institution: finalApp.target_university,
      Course: finalApp.course,
      Intake: finalApp.intake,
      Fee_Summary: `${paymentInfo.totalFee} ${paymentInfo.currency} (App: ${paymentInfo.applicationFee}, Submission: ${paymentInfo.submissionFee})`,
      Payment_Status: paymentInfo.paymentStatus,
    }).catch(() => {});

    setPendingCheckout(null);
    setSubmittingApp(false);
    showToast(
      'Application Saved (Pending Payment)',
      `Ref ID: ${finalApp.id} • ${paymentInfo.totalFee} ${paymentInfo.currency}`
    );
  };
  const [noteModalApp, setNoteModalApp] = useState(null);
  const [noteDocRequirement, setNoteDocRequirement] = useState('');
  const [noteMessageText, setNoteMessageText] = useState('');
  const [bellPopupOpen, setBellPopupOpen] = useState(false);
  const [studentReplyInputs, setStudentReplyInputs] = useState({});
  // ==================== MANUAL STUDENT ADD & REVIEW LINK ====================
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [manualStudentForm, setManualStudentForm] = useState({
    student_name: '',
    student_email: '',
    phone: '',
    student_password: '',
invite_link: '',
    current_country: 'Canada',
    target_country: 'Canada',
    application_purpose: 'I want to change my Institute',
    current_institution: '',
    target_university: '',
    course: '',
    intake: 'Jan / Spring 2027',
  });
  const [generatedReviewLink, setGeneratedReviewLink] = useState('');
  const [manualInviteMessage, setManualInviteMessage] = useState('');
  const [savingManualStudent, setSavingManualStudent] = useState(false);
  const [reviewAppId, setReviewAppId] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('review_id') || '';
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const manualTargetInstitutions = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    const filtered = list.filter((u) => u.country === manualStudentForm.target_country);
    return [...new Set(filtered.map((u) => u.universityName || u.name).filter(Boolean))];
  }, [universities, manualStudentForm.target_country]);

  const manualCoursesForUni = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    const matched = list.filter(
      (u) =>
        u.country === manualStudentForm.target_country &&
        (u.universityName || u.name) === manualStudentForm.target_university
    );
    return [
      ...new Set(
        matched
          .flatMap((u) => (u.courseName ? [u.courseName] : u.courses || []))
          .filter(Boolean)
      ),
    ];
  }, [universities, manualStudentForm.target_country, manualStudentForm.target_university]);

  const handleOpenManualModal = () => {
    const defaultCountry = 'Canada';
    const first = getFirstInstitutionAndCourse(defaultCountry);
    setManualStudentForm({
      student_name: '',
      student_email: '',
      phone: '',
      current_country: defaultCountry,
      target_country: defaultCountry,
      application_purpose: 'I want to change my Institute',
      current_institution: '',
      target_university: first.uni,
      course: first.course,
      intake: 'Jan / Spring 2027',
    });
    setGeneratedReviewLink('');
    setManualModalOpen(true);
  };

  const handleCreateManualStudent = async (e) => {
    e.preventDefault();
    if (!manualStudentForm.student_name.trim() || !manualStudentForm.student_email.trim()) {
      showToast('Missing Details', 'Student Name aur Email zaroori hai.');
      return;
    }
    setSavingManualStudent(true);
    const newId = `APP-${Date.now().toString().slice(-5)}`;
    const newApp = {
      id: newId,
      student_name: manualStudentForm.student_name.trim(),
      student_email: manualStudentForm.student_email.trim().toLowerCase(),
      current_country: manualStudentForm.current_country,
      target_country: manualStudentForm.target_country,
      application_purpose: manualStudentForm.application_purpose,
      current_institution: manualStudentForm.current_institution.trim(),
      target_university: manualStudentForm.target_university || manualTargetInstitutions[0] || '',
      course: manualStudentForm.course || manualCoursesForUni[0] || '',
      intake: manualStudentForm.intake,
      status: 'Draft - Pending Student Review',
      offer_ready: false,
      created_at: new Date().toISOString().slice(0, 10),
      profile: {
        fullNamePassport: manualStudentForm.student_name.trim(),
        altPhone: manualStudentForm.phone.trim(),
        targetCountry: manualStudentForm.target_country,
        applicationPurpose: manualStudentForm.application_purpose,
      },
    };

    setApplications((prev) => {
      const next = [newApp, ...prev];
      safeWriteJson('onshore_applications_v1', next);
      return next;
    });

    if (portalMode === 'employee' && loggedInEmployee?.empId) {
      const empCode = loggedInEmployee.empId.toUpperCase();
      setAppAssignments((prev) => {
        const next = { ...prev, [newId]: empCode };
        safeWriteJson(ASSIGNMENTS_STORAGE_KEY, next);
        return next;
      });
    }

    const { error } = await supabase.from('applications').insert([
      {
        id: newApp.id,
        student_name: newApp.student_name,
        student_email: newApp.student_email,
        student_phone: manualStudentForm.phone.trim(),
        current_country: newApp.current_country,
        current_institution: newApp.current_institution,
        target_country: newApp.target_country,
        target_institution: newApp.target_university,
        target_course: newApp.course,
        target_university: newApp.target_university,
        course: newApp.course,
        intake: newApp.intake,
        status: newApp.status,
        offer_ready: false,
        assigned_emp_id:
          portalMode === 'employee' && loggedInEmployee?.empId
            ? loggedInEmployee.empId.toUpperCase()
            : '',
        profile: newApp.profile,
      },
    ]);

    if (error) {
      console.error('Manual student insert error:', error);
      showToast('Sync Warning', error.message);
    }

   const cleanEmail = (manualStudentForm.student_email || '').trim().toLowerCase();
      const cleanName = (manualStudentForm.student_name || '').trim();
      const cleanPhone = (manualStudentForm.phone || '').trim();
      const studentPass = (manualStudentForm.student_password || '').trim();

      const inviteUrl = new URL(window.location.origin);
      inviteUrl.searchParams.set('portal', 'student');
      inviteUrl.searchParams.set('mode', 'signin');
      if (cleanEmail) inviteUrl.searchParams.set('email', cleanEmail);
      

      const link = inviteUrl.toString();
      const shareText = [
        `Hi ${cleanName || 'Student'}, your Onshore Admissions portal is ready.`,
        `Sign In Link: ${link}`,
        `Login ID / Email: ${cleanEmail}`,
        ...(studentPass ? [`Password: ${studentPass}`] : []),
        `Contact: ${cleanPhone}`,
        `Please sign in and fill/upload your file.`,
      ].join('\n');

      setGeneratedReviewLink(link);
      setManualInviteMessage(shareText);

    setSavingManualStudent(false);
    showToast('Student File Created', `${newId} ready to share with student.`);
  };

  const reviewApp = useMemo(() => {
    if (!reviewAppId) return null;
    return applications.find((a) => a.id === reviewAppId) || null;
  }, [applications, reviewAppId]);

  const handleConfirmReviewSubmit = async (app) => {
    if (!app) return;
    setReviewSubmitting(true);
    setApplications((prev) => {
      const next = prev.map((a) =>
        a.id === app.id ? { ...a, status: 'Application Submitted' } : a
      );
      safeWriteJson('onshore_applications_v1', next);
      return next;
    });
    await supabase
      .from('applications')
      .update({ status: 'Application Submitted' })
      .eq('id', app.id);

    setReviewSubmitting(false);
    showToast('Application Submitted!', `Ref ID: ${app.id} successfully confirmed.`);
  };

  const unreadStudentNotesCount = useMemo(() => {
    if (!currentUser) return 0;
    return studentNotes.filter(
      (n) =>
        n.studentEmail?.toLowerCase() === currentUser.email?.toLowerCase() &&
        n.sender !== 'student' &&
        !n.studentRead
    ).length;
  }, [studentNotes, currentUser]);

  const handleOpenBellPopup = () => {
    setBellPopupOpen(true);
    if (!currentUser) return;
    setStudentNotes((prev) =>
      prev.map((n) =>
        n.studentEmail?.toLowerCase() === currentUser.email?.toLowerCase() &&
        n.sender !== 'student'
          ? { ...n, studentRead: true }
          : n
      )
    );
  };

  const [newEmpForm, setNewEmpForm] = useState({
    name: '',
    empId: '',
    phone: '',
    email: '',
    country: 'Canada',
    password: '',
  });

  const handleCreateEmployee = (e) => {
    e.preventDefault();
    const cleanId = newEmpForm.empId.trim().toUpperCase();
    const cleanEmail = newEmpForm.email.trim().toLowerCase();
    if (!newEmpForm.name.trim() || !cleanId || !cleanEmail || !newEmpForm.password.trim()) {
      showToast(
        'Missing Details',
        'Please fill Name, Employee ID, Email, Contact, Country, and Password.'
      );
      return;
    }
    const duplicate = employees.some(
      (emp) => emp.empId.toUpperCase() === cleanId || emp.email.toLowerCase() === cleanEmail
    );
    if (duplicate) {
      showToast('Duplicate Employee', 'An employee with this ID or Email already exists.');
      return;
    }

    const created = {
      empId: cleanId,
      name: newEmpForm.name.trim(),
      phone: newEmpForm.phone.trim(),
      email: cleanEmail,
      country: newEmpForm.country,
      password: newEmpForm.password,
      active: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setEmployees((prev) => {
      const next = [...prev, created];
      safeWriteJson(EMPLOYEES_STORAGE_KEY, next);
      return next;
    });

    supabase
      .from('employees')
      .insert([
        {
          emp_id: created.empId,
          name: created.name,
          phone: created.phone || '',
          email: created.email,
          country: created.country || '',
          password: created.password,
          active: created.active !== false,
        },
      ])
      .then(({ error }) => {
        if (error) {
          console.error('Supabase employee insert error:', error);
        }
      });

    setNewEmpForm({
      name: '',
      empId: '',
      phone: '',
      email: '',
      country: 'Canada',
      password: '',
    });
    showToast('Employee Login Created', `${created.name} (${created.empId}) can now log in.`);
  };

  const handleToggleEmployeeStatus = (empId) => {
    const target = employees.find((emp) => emp.empId === empId);
    const nextActive = target ? target.active === false : true;
    setEmployees((prev) => {
      const next = prev.map((emp) =>
        emp.empId === empId ? { ...emp, active: emp.active === false } : emp
      );
      safeWriteJson(EMPLOYEES_STORAGE_KEY, next);
      return next;
    });
    supabase
      .from('employees')
      .update({ active: nextActive })
      .eq('emp_id', empId)
      .then(() => {});
  };

  const handleAssignApplicationToEmployee = (appId, empId) => {
    const normalizedEmpId = (empId || '').toUpperCase();
    setAppAssignments((prev) => {
      const updated = { ...prev };
      if (!normalizedEmpId) {
        delete updated[appId];
      } else {
        updated[appId] = normalizedEmpId;
      }
      safeWriteJson(ASSIGNMENTS_STORAGE_KEY, updated);
      return updated;
    });
    supabase
      .from('applications')
      .update({ assigned_emp_id: normalizedEmpId || '', employee_id: normalizedEmpId || '' })
      .eq('id', appId)
      .then(() => {});
    showToast(
      normalizedEmpId ? 'Application Assigned' : 'Application Unassigned',
      normalizedEmpId
        ? `${appId} assigned to ${normalizedEmpId}`
        : `${appId} set to unassigned`
    );
  };

  const [adminEmpChatTarget, setAdminEmpChatTarget] = useState(null);
  const [adminEmpInstructionText, setAdminEmpInstructionText] = useState('');
  const [empReplyToAdminText, setEmpReplyToAdminText] = useState('');
  const [empBellPopupOpen, setEmpBellPopupOpen] = useState(false);

  const handleOpenAdminEmployeeChat = (emp) => {
    const normalizedEmp = { ...emp, empId: (emp.empId || '').toUpperCase() };
    setAdminEmpChatTarget(normalizedEmp);
    setAdminEmpInstructionText('');
    setEmpAdminNotes((prev) =>
      prev.map((m) =>
        (m.empId || '').toUpperCase() === normalizedEmp.empId && m.sender === 'employee'
          ? { ...m, adminRead: true }
          : m
      )
    );
  };

  const handleSendAdminInstructionToEmployee = (e) => {
    e.preventDefault();
    if (!adminEmpChatTarget || !adminEmpInstructionText.trim()) return;
    const normalizedEmpId = (adminEmpChatTarget.empId || '').toUpperCase();
    const msg = {
      id: `empnote-${Date.now()}`,
      empId: normalizedEmpId,
      sender: 'admin',
      senderLabel: 'Admin',
      message: adminEmpInstructionText.trim(),
      createdAt: new Date().toLocaleString(),
      adminRead: true,
      empRead: false,
    };
    setEmpAdminNotes((prev) => {
      const next = [...prev, msg];
      safeWriteJson(EMP_ADMIN_NOTES_KEY, next);
      return next;
    });
    supabase
      .from('portal_notes')
      .insert([
        {
          id: msg.id,
          app_id: 'EMP-INSTRUCTION',
          emp_id: msg.empId,
          employee_id: msg.empId,
          sender: 'admin',
          message: msg.message,
          note: msg.message,
        },
      ])
      .then(() => {});
    setAdminEmpInstructionText('');
    showToast('Instruction Sent', `Note sent to ${adminEmpChatTarget.name}`);
  };

  const handleOpenEmpBellPopup = async () => {
    setEmpBellPopupOpen(true);
    await syncFromSupabase();
    if (!loggedInEmployee) return;
    const myCode = (loggedInEmployee.empId || '').toUpperCase();
    setEmpAdminNotes((prev) =>
      prev.map((m) =>
        (m.empId || '').toUpperCase() === myCode && m.sender === 'admin'
          ? { ...m, empRead: true }
          : m
      )
    );
  };

  const handleRefreshEmpInstructions = async () => {
    await syncFromSupabase();
    const latestEmpNotes = safeReadJson(EMP_ADMIN_NOTES_KEY, []);
    const myCode = (loggedInEmployee?.empId || '').toUpperCase();
    setEmpAdminNotes(
      latestEmpNotes.map((m) =>
        loggedInEmployee &&
        (m.empId || '').toUpperCase() === myCode &&
        m.sender === 'admin'
          ? { ...m, empRead: true }
          : m
      )
    );
    showToast('Refreshed', 'Latest admin instructions loaded.');
  };

  const handleSendEmployeeReplyToAdmin = (e) => {
    e.preventDefault();
    if (!loggedInEmployee || !empReplyToAdminText.trim()) return;
    const myCode = (loggedInEmployee.empId || '').toUpperCase();
    const msg = {
      id: `empnote-${Date.now()}`,
      empId: myCode,
      sender: 'employee',
      senderLabel: loggedInEmployee.name,
      message: empReplyToAdminText.trim(),
      createdAt: new Date().toLocaleString(),
      adminRead: false,
      empRead: true,
    };
    setEmpAdminNotes((prev) => {
      const next = [...prev, msg];
      safeWriteJson(EMP_ADMIN_NOTES_KEY, next);
      return next;
    });
    supabase
      .from('portal_notes')
      .insert([
        {
          id: msg.id,
          app_id: 'EMP-INSTRUCTION',
          emp_id: msg.empId,
          employee_id: msg.empId,
          sender: 'employee',
          message: msg.message,
          note: msg.message,
        },
      ])
      .then(() => {});
    setEmpReplyToAdminText('');
    showToast('Reply Sent', 'Your reply has been sent to Admin.');
  };

  // ==================== EMPLOYEE PORTAL (/employee-0066) STATE ====================
  const [loggedInEmployee, setLoggedInEmployee] = useState(() =>
    readSessionJson(EMP_SESSION_KEY, null)
  );
  const [empLoginForm, setEmpLoginForm] = useState({
    identifier: '',
    password: '',
  });
  const [empLoginError, setEmpLoginError] = useState('');
  const [empStatusFilter, setEmpStatusFilter] = useState('All');
  const [empSearchQuery, setEmpSearchQuery] = useState('');
  const [profileModalApp, setProfileModalApp] = useState(null);

  const handleEmployeeLoginSubmit = async (e) => {
    e.preventDefault();
    setEmpLoginError('');
    const idQuery = empLoginForm.identifier.trim().toLowerCase();
    const passQuery = empLoginForm.password;

   let combinedEmployees = [];
    try {
      const { data: empRows, error: empErr } = await supabase
        .from('employees')
        .select('*');
      if (!empErr && Array.isArray(empRows)) {
        combinedEmployees = empRows.map((r) => ({
          empId: (r.emp_id || '').toUpperCase(),
          name: r.name,
          phone: r.phone || '',
          email: r.email,
          country: r.country || '',
          password: r.password,
          active: r.active !== false,
          createdAt: r.created_at || '',
        }));
        setEmployees(combinedEmployees);
        safeWriteJson(EMPLOYEES_STORAGE_KEY, combinedEmployees);
      }
    } catch (_) {}

    const matched = combinedEmployees.find(
      (emp) =>
        emp.active !== false &&
        ((emp.empId || '').toLowerCase() === idQuery ||
          (emp.email || '').toLowerCase() === idQuery) &&
        emp.password === passQuery
    );

    if (!matched) {
      setEmpLoginError('Invalid Employee ID / Email or Password (or account disabled).');
      return;
    }

    const normalizedMatched = { ...matched, empId: (matched.empId || '').toUpperCase() };
    setLoggedInEmployee(normalizedMatched);
    writeSessionJson(EMP_SESSION_KEY, normalizedMatched);
    await syncFromSupabase();
    startEmployeeSessionTracking(normalizedMatched);
    showToast(
      'Employee Logged In',
      `Welcome, ${normalizedMatched.name} (${normalizedMatched.empId})`
    );
  };

  const handleEmployeeLogout = () => {
    setLoggedInEmployee(null);
    if (window.__onshoreEmpHeartbeatTimer) {
  clearInterval(window.__onshoreEmpHeartbeatTimer);
}
const activeSid = localStorage.getItem('onshore_emp_session_id');
if (activeSid) {
  supabase
    .from('employee_sessions')
    .update({ is_online: false, logout_at: new Date().toISOString() })
    .eq('id', activeSid);
  localStorage.removeItem('onshore_emp_session_id');
}
    clearSessionKey(EMP_SESSION_KEY);
    showToast('Logged Out', 'Employee session closed.');
  };

  const assignedApplicationsForEmployee = useMemo(() => {
    if (!loggedInEmployee) return [];
    const empCodeUpper = (loggedInEmployee.empId || '').toUpperCase();
    return applications.filter(
      (app) => (appAssignments[app.id] || '').toUpperCase() === empCodeUpper
    );
  }, [applications, appAssignments, loggedInEmployee]);

  const empTotalApps = assignedApplicationsForEmployee.length;
  const empOfferAppliedCount = assignedApplicationsForEmployee.filter(
    (a) => a.status === 'Application Submitted' || a.status === 'Under Review'
  ).length;
  const empOfferReceivedCount = assignedApplicationsForEmployee.filter(
    (a) => a.status === 'Unconditional Offer Letter Ready'
  ).length;
  const empConditionalOfferCount = assignedApplicationsForEmployee.filter(
    (a) => a.status === 'Conditional Offer Issued'
  ).length;
  const empRejectedCount = assignedApplicationsForEmployee.filter(
    (a) => a.status === 'Rejected'
  ).length;

  const filteredEmployeeApps = useMemo(() => {
    return assignedApplicationsForEmployee.filter((app) => {
      const matchesStatus =
        empStatusFilter === 'All' ||
        (empStatusFilter === 'Offer Applied' &&
          (app.status === 'Application Submitted' || app.status === 'Under Review')) ||
        (empStatusFilter === 'Offer Received' &&
          app.status === 'Unconditional Offer Letter Ready') ||
        (empStatusFilter === 'Conditional Offer' &&
          app.status === 'Conditional Offer Issued') ||
        (empStatusFilter === 'Rejected' && app.status === 'Rejected');

      const q = empSearchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        (app.id || '').toLowerCase().includes(q) ||
        (app.student_name || '').toLowerCase().includes(q) ||
        (app.student_email || '').toLowerCase().includes(q) ||
        (app.target_university || '').toLowerCase().includes(q) ||
        (app.course || '').toLowerCase().includes(q);

      return matchesStatus && matchesQuery;
    });
  }, [assignedApplicationsForEmployee, empStatusFilter, empSearchQuery]);

  // ==================== ADMIN PORTAL STATE ====================
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(
    () => readSessionJson(ADMIN_SESSION_KEY, false) === true
  );
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminSidebarSection, setAdminSidebarSection] = useState('overview');
  const [adminStatusTab, setAdminStatusTab] = useState('All');
  const [adminCountryTab, setAdminCountryTab] = useState('All');
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  const [bulkJsonInput, setBulkJsonInput] = useState('');
  const [newBlog, setNewBlog] = useState({
    title: '',
    category: 'Canada Onshore',
    content: '',
  });

  const handleAdminUnlock = (e) => {
    e.preventDefault();
    if (adminPasswordInput.trim() === ADMIN_PASSCODE) {
      setIsAdminUnlocked(true);
      writeSessionJson(ADMIN_SESSION_KEY, true);
      setAdminPasswordInput('');
      showToast('Admin Unlocked', 'Welcome to Admin Dashboard.');
    } else {
      showToast('Incorrect Passcode', 'Please enter the valid admin passcode.');
    }
  };
const handleMarkApplicationPaid = (appId) => {
    const paidAtIso = new Date().toISOString();
    setApplications((prev) => {
      const next = prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              payment_status: 'Paid',
              paid_at: paidAtIso,
              status:
                app.status === 'Pending Payment' ? 'Application Submitted' : app.status,
            }
          : app
      );
      safeWriteJson('onshore_applications_v1', next);
      return next;
    });

    const targetApp = applications.find((a) => a.id === appId);
    const nextStatus =
      targetApp?.status === 'Pending Payment'
        ? 'Application Submitted'
        : targetApp?.status;

    supabase
      .from('applications')
      .update({
        payment_status: 'Paid',
        paid_at: paidAtIso,
        ...(nextStatus ? { status: nextStatus } : {}),
      })
      .eq('id', appId)
      .then(({ error }) => {
        if (error) console.error('Supabase mark paid error:', error);
      });

    showToast('Payment Marked Paid', `${appId} is now Paid & moved forward.`);
  };
  const updateApplicationStatus = (appId, newStatus) => {
    const isOfferReady =
      newStatus === 'Conditional Offer Issued' ||
      newStatus === 'Unconditional Offer Letter Ready';
    setApplications((prev) => {
      const next = prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: newStatus,
              offer_ready: isOfferReady ? true : app.offer_ready,
            }
          : app
      );
      safeWriteJson('onshore_applications_v1', next);
      return next;
    });
    supabase
      .from('applications')
      .update({ status: newStatus, ...(isOfferReady ? { offer_ready: true } : {}) })
      .eq('id', appId)
      .then(() => {});
    showToast('Status Updated', `${appId} -> ${newStatus}`);
  };

  const handleOpenAdminNoteModal = (app) => {
    setNoteModalApp(app);
    setNoteDocRequirement('');
    setNoteMessageText('');
    setStudentNotes((prev) =>
      prev.map((n) =>
        n.appId === app.id && n.sender === 'student' ? { ...n, adminRead: true } : n
      )
    );
  };

  const handleSendNoteFromModal = (e, senderRole = 'admin') => {
    e.preventDefault();
    if (!noteModalApp) return;
    if (!noteDocRequirement.trim() && !noteMessageText.trim()) {
      showToast('Empty Note', 'Please enter a message or required document name.');
      return;
    }
    const created = {
      id: `note-${Date.now()}`,
      appId: noteModalApp.id,
      studentEmail: noteModalApp.student_email,
      sender: senderRole,
      senderLabel:
        senderRole === 'employee' && loggedInEmployee
          ? `${loggedInEmployee.name} (${loggedInEmployee.empId})`
          : 'Admissions Team',
      docRequirement: noteDocRequirement.trim(),
      message: noteMessageText.trim(),
      createdAt: new Date().toLocaleString(),
      studentRead: false,
      adminRead: true,
    };

    setStudentNotes((prev) => {
      const next = [...prev, created];
      safeWriteJson(STUDENT_NOTES_STORAGE_KEY, next);
      return next;
    });

    supabase
      .from('portal_notes')
      .insert([
        {
          id: created.id,
          app_id: created.appId,
          application_id: created.appId,
          emp_id: loggedInEmployee?.empId || appAssignments[created.appId] || '',
          employee_id: loggedInEmployee?.empId || appAssignments[created.appId] || '',
          student_email: created.studentEmail || '',
          required_document: created.docRequirement || '',
          message: created.message || '',
          note: created.message || '',
          sender: senderRole,
        },
      ])
      .then(({ error }) => {
        if (error) console.error('Supabase portal_notes insert error:', error);
      });

    setNoteDocRequirement('');
    setNoteMessageText('');
    showToast('Note Sent', `Message sent for ${noteModalApp.id}`);
  };

  const handleStudentSendReply = (appId, text) => {
    const clean = (text || '').trim();
    if (!clean || !currentUser) return;
    const targetApp = applications.find((a) => a.id === appId);
    const created = {
      id: `note-${Date.now()}`,
      appId,
      studentEmail: targetApp?.student_email || currentUser.email,
      sender: 'student',
      senderLabel: currentUser.name || 'Student',
      docRequirement: '',
      message: clean,
      createdAt: new Date().toLocaleString(),
      studentRead: true,
      adminRead: false,
    };
    setStudentNotes((prev) => {
      const next = [...prev, created];
      safeWriteJson(STUDENT_NOTES_STORAGE_KEY, next);
      return next;
    });
    supabase
      .from('portal_notes')
      .insert([
        {
          id: created.id,
          app_id: created.appId,
          application_id: created.appId,
          student_email: created.studentEmail || '',
          message: created.message,
          note: created.message,
          sender: 'student',
        },
      ])
      .then(() => {});
    setStudentReplyInputs((prev) => ({ ...prev, [appId]: '' }));
    showToast('Reply Sent', 'Your message has been delivered.');
  };

  const handleBulkImportInstitutions = (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(bulkJsonInput);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        showToast('Invalid JSON', 'Please provide a non-empty JSON array.');
        return;
      }
      const mapped = parsed.map((item, idx) => ({
        id: `bulk-${Date.now()}-${idx}`,
        ...item,
      }));
      setUniversities((prev) => [...mapped, ...prev]);
      setBulkJsonInput('');
      showToast('Bulk Import Success', `${mapped.length} institutions added.`);
    } catch (_) {
      showToast('JSON Parse Error', 'Please check your JSON syntax.');
    }
  };

  const handlePublishBlog = (e) => {
    e.preventDefault();
    if (!newBlog.title.trim() || !newBlog.content.trim()) return;
    const created = {
      id: `blog-${Date.now()}`,
      title: newBlog.title.trim(),
      category: newBlog.category,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      readTime: '4 min read',
      excerpt: newBlog.content.trim().slice(0, 110) + '...',
      content: newBlog.content.trim(),
    };
    setBlogs((prev) => [created, ...prev]);
    setNewBlog({ title: '', category: 'Canada Onshore', content: '' });
    showToast('Guide Published', created.title);
  };

  // ==================== DERIVED COUNTS ====================
  const [portalProvinceFilter, setPortalProvinceFilter] = useState('All');
  const [portalCityFilter, setPortalCityFilter] = useState('All');

  const getPortalProvince = (item) => {
    if (item?.province && String(item.province).trim()) {
      return String(item.province).trim();
    }
    const parts = String(item?.location || '').split(',');
    return parts.length > 1 ? parts[parts.length - 1].trim() : '';
  };

  const getPortalCity = (item) => {
    if (item?.city && String(item.city).trim()) {
      return String(item.city).trim();
    }
    const firstPart = String(item?.location || '').split(',')[0] || '';
    return firstPart.trim();
  };

  const portalProvinceOptions = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    const countryMatches =
      !countryFilter || countryFilter === 'All'
        ? list
        : list.filter((item) => item.country === countryFilter);
    const set = new Set(
      countryMatches.map((item) => getPortalProvince(item)).filter(Boolean)
    );
    return ['All', ...Array.from(set)];
  }, [universities, countryFilter]);

  const portalCityOptions = useMemo(() => {
    const list = Array.isArray(universities) ? universities : [];
    const filtered = list.filter((item) => {
      const countryOk =
        !countryFilter || countryFilter === 'All' || item.country === countryFilter;
      const provOk =
        !portalProvinceFilter ||
        portalProvinceFilter === 'All' ||
        getPortalProvince(item) === portalProvinceFilter;
      return countryOk && provOk;
    });
    const set = new Set(filtered.map((item) => getPortalCity(item)).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [universities, countryFilter, portalProvinceFilter]);
  const filteredUniversities = useMemo(() => {
    return universities.filter((item) => {
      const matchesCountry = countryFilter === 'All' || item.country === countryFilter;
      const itemType = item.courseName ? 'Course' : item.type || 'University';
      const matchesProvince =
          !portalProvinceFilter ||
          portalProvinceFilter === 'All' ||
          getPortalProvince(item) === portalProvinceFilter;
        const matchesCity =
          !portalCityFilter ||
          portalCityFilter === 'All' ||
          getPortalCity(item) === portalCityFilter;
      const matchesType =
        typeFilter === 'All' ||
        itemType.toLowerCase() === typeFilter.toLowerCase() ||
        (typeFilter === 'University' && Boolean(item.courseName));

      const q = searchQuery.trim().toLowerCase();
      const searchable = [
        item.name,
        item.universityName,
        item.courseName,
        item.city,
        item.location,
        item.country,
        item.eligibility,
        ...(item.courses || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesQuery = !q || searchable.includes(q);
      return matchesCountry && matchesProvince && matchesCity && matchesType && matchesQuery;
    });
  }, [universities, countryFilter, portalProvinceFilter, portalCityFilter, typeFilter, searchQuery]);

  const studentApplications = useMemo(() => {
    if (!currentUser) return [];
    return applications.filter(
      (a) => a.student_email?.toLowerCase() === currentUser.email?.toLowerCase()
    );
  }, [applications, currentUser]);

  const studentTotalSubmitted = studentApplications.length;
  const studentTotalAccepted = studentApplications.filter(
    (a) =>
      a.status === 'Conditional Offer Issued' ||
      a.status === 'Unconditional Offer Letter Ready'
  ).length;
  const studentTotalRejected = studentApplications.filter(
    (a) => a.status === 'Rejected'
  ).length;

  const myStudentNotes = useMemo(() => {
    if (!currentUser) return [];
    return studentNotes.filter(
      (n) => n.studentEmail?.toLowerCase() === currentUser.email?.toLowerCase()
    );
  }, [studentNotes, currentUser]);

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

  const adminCountryCounts = useMemo(() => {
    const counts = {
      All: applications.length,
      Canada: 0,
      USA: 0,
      Australia: 0,
      UK: 0,
      India: 0,
    };
    applications.forEach((a) => {
      if (a.current_country && counts[a.current_country] !== undefined) {
        counts[a.current_country] += 1;
      }
    });
    return counts;
  }, [applications]);

  const filteredAdminApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesStatus =
        adminStatusTab === 'All' ||
        (adminStatusTab === 'Conditional' && app.status === 'Conditional Offer Issued') ||
        (adminStatusTab === 'Unconditional' &&
          app.status === 'Unconditional Offer Letter Ready') ||
        (adminStatusTab === 'Rejected' && app.status === 'Rejected');

      const matchesCountry =
        adminCountryTab === 'All' || app.current_country === adminCountryTab;

      const q = adminSearchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        (app.id || '').toLowerCase().includes(q) ||
        (app.student_name || '').toLowerCase().includes(q) ||
        (app.student_email || '').toLowerCase().includes(q) ||
        (app.target_university || '').toLowerCase().includes(q) ||
        (app.course || '').toLowerCase().includes(q);

      return matchesStatus && matchesCountry && matchesQuery;
    });
  }, [applications, adminStatusTab, adminCountryTab, adminSearchQuery]);
const paymentSummary = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonthKey = `${currentYear}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const addToMap = (map, currency, amount) => {
      const code = currency || 'CAD';
      map[code] = (map[code] || 0) + (Number(amount) || 0);
    };

    const pendingTotal = {};
    const monthlyReceived = {};
    const yearlyReceived = {};
    const totalReceivedTillDate = {};
    const byEmployee = {};

    const getAppAmount = (app) => {
      const direct = Number(app.payment_amount ?? app.profile?.payment_amount);
      if (Number.isFinite(direct) && direct > 0) return direct;
      const currency = app.payment_currency || getCurrencyForCountry(app.target_country || app.current_country);
      const isUK = (app.target_country || app.current_country) === 'UK';
      const meta = universities.find(
        (u) =>
          u.country === (app.target_country || app.current_country) &&
          (u.universityName || u.name) === app.target_university &&
          (u.courseName === app.course || (u.courses || []).includes(app.course))
      );
      const appFee = isUK ? 0 : parseFeeAmount(meta?.applicationFee);
      return appFee + 25;
    };

    applications.forEach((app) => {
      const currency =
        app.payment_currency ||
        getCurrencyForCountry(app.target_country || app.current_country);
      const amount = getAppAmount(app);
      const isPending =
        app.payment_status === 'Pending Payment' || app.status === 'Pending Payment';

      const empCode = (appAssignments[app.id] || 'UNASSIGNED').toUpperCase();
      if (!byEmployee[empCode]) {
        byEmployee[empCode] = {
          empId: empCode,
          pending: {},
          received: {},
          pendingCount: 0,
          paidCount: 0,
        };
      }

      if (isPending) {
        addToMap(pendingTotal, currency, amount);
        addToMap(byEmployee[empCode].pending, currency, amount);
        byEmployee[empCode].pendingCount += 1;
      } else {
        addToMap(totalReceivedTillDate, currency, amount);
        addToMap(byEmployee[empCode].received, currency, amount);
        byEmployee[empCode].paidCount += 1;

        const paidDateRaw = app.paid_at || app.created_at;
        const paidDate = paidDateRaw ? new Date(paidDateRaw) : now;
        if (!Number.isNaN(paidDate.getTime())) {
          const yr = paidDate.getFullYear();
          const mKey = `${yr}-${String(paidDate.getMonth() + 1).padStart(2, '0')}`;
          if (yr === currentYear) {
            addToMap(yearlyReceived, currency, amount);
          }
          if (mKey === currentMonthKey) {
            addToMap(monthlyReceived, currency, amount);
          }
        }
      }
    });

    const formatTotals = (map) => {
      const entries = Object.entries(map).filter(([, v]) => v > 0);
      if (entries.length === 0) return '0';
      return entries.map(([cur, val]) => `${val} ${cur}`).join(' • ');
    };

    return {
      pendingTotal,
      monthlyReceived,
      yearlyReceived,
      totalReceivedTillDate,
      byEmployee,
      pendingLabel: formatTotals(pendingTotal),
      monthlyLabel: formatTotals(monthlyReceived),
      yearlyLabel: formatTotals(yearlyReceived),
      totalReceivedLabel: formatTotals(totalReceivedTillDate),
      formatTotals,
    };
  }, [applications, appAssignments, universities]);
  const unreadAdminRepliesTotal = useMemo(
    () => studentNotes.filter((n) => n.sender === 'student' && !n.adminRead).length,
    [studentNotes]
  );

  const unreadEmpRepliesForAdmin = useMemo(
    () => empAdminNotes.filter((m) => m.sender === 'employee' && !m.adminRead).length,
    [empAdminNotes]
  );

  const unreadEmpBellCount = useMemo(() => {
    if (!loggedInEmployee) return 0;
    const myCode = (loggedInEmployee.empId || '').toUpperCase();
    return empAdminNotes.filter(
      (m) => (m.empId || '').toUpperCase() === myCode && m.sender === 'admin' && !m.empRead
    ).length;
  }, [empAdminNotes, loggedInEmployee]);

  const empConversationThread = useMemo(() => {
    if (!loggedInEmployee) return [];
    const myCode = (loggedInEmployee.empId || '').toUpperCase();
    return empAdminNotes.filter((m) => (m.empId || '').toUpperCase() === myCode);
  }, [empAdminNotes, loggedInEmployee]);

  const whatsappInquiryUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi! I need help with my application (${currentUser?.email || 'Student Portal'}).`
  )}`;

  const ownerDocKey = (currentUser?.email || 'guest_student').toLowerCase();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-5 z-[80] max-w-sm rounded-2xl bg-slate-900 text-white px-4 py-3 shadow-xl border border-slate-700">
          <p className="text-sm font-bold">{toast.title}</p>
          {toast.message && <p className="text-xs text-slate-300 mt-0.5">{toast.message}</p>}
        </div>
      )}
{/* Fee Checkout / Payment Modal (Pending Gateway Mode) */}
      {pendingCheckout && (
        <div className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-amber-300">
                  {pendingCheckout.draftApp?.id}
                </span>
                <h3 className="font-bold text-lg">Application Fee Checkout</h3>
              </div>
              <button
                type="button"
                disabled={submittingApp}
                onClick={() => setPendingCheckout(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <strong>Notice:</strong> Online payment gateway is not active yet. Submit to lock
                your application in <strong>Pending Payment</strong> status and receive payment
                instructions.
              </div>

              <div className="space-y-1.5 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <p>
                  <strong>Target Country:</strong> {pendingCheckout.draftApp?.target_country}
                </p>
                <p>
                  <strong>Institution:</strong> {pendingCheckout.draftApp?.target_university}
                </p>
                <p>
                  <strong>Course:</strong> {pendingCheckout.draftApp?.course}
                </p>
                <p>
                  <strong>Intake:</strong> {pendingCheckout.draftApp?.intake}
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">University Application Fee</span>
                  <span className="font-bold text-slate-900">
                    {pendingCheckout.quote?.appFee} {pendingCheckout.quote?.currency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Submission Fee</span>
                  <span className="font-bold text-slate-900">
                    {pendingCheckout.quote?.submissionFee} {pendingCheckout.quote?.currency}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold border-t border-slate-200 pt-2">
                  <span>Total Payable</span>
                  <span className="text-blue-700">
                    {pendingCheckout.quote?.totalFee} {pendingCheckout.quote?.currency}
                  </span>
                </div>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={submittingApp}
                  onClick={() => setPendingCheckout(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs"
                >
                  Back / Edit
                </button>
                <button
                  type="button"
                  disabled={submittingApp}
                  onClick={() =>
                    finalizeApplicationSubmission(pendingCheckout.draftApp, {
                      paymentStatus: 'Pending Payment',
                      gatewayMode: PAYMENT_GATEWAY_ENABLED ? 'live' : 'pending_invoice',
                      currency: pendingCheckout.quote?.currency || 'CAD',
                      applicationFee: pendingCheckout.quote?.appFee ?? 0,
                      submissionFee: pendingCheckout.quote?.submissionFee ?? 25,
                      totalFee: pendingCheckout.quote?.totalFee ?? 25,
                    })
                  }
                  className="flex-1 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs disabled:opacity-50"
                >
                  {submittingApp
                    ? 'Saving...'
                    : 'Confirm & Submit (Pending Payment)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Manual Add Student Modal (Admin & Employee) */}
      {manualModalOpen && (
        <div className="fixed inset-0 z-[75] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-900">
                Add Student Manually &amp; Generate Review Link
              </h3>
              <button
                type="button"
                onClick={() => setManualModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[78vh] overflow-y-auto">
              {generatedReviewLink ? (
                <div className="space-y-4 text-center py-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-slate-900 text-lg">
                    Student File Created!
                  </h4>
                  <p className="text-xs text-slate-600">
                    Ye link student ko WhatsApp ya email par bhej dijiye. Isse wo apni details aur
                    course review karke submit kar sakega aur status track kar sakega:
                  </p>
                  <div className="p-3 rounded-xl bg-slate-100 border border-slate-300 font-mono text-xs break-all text-slate-800">
                    {generatedReviewLink}
                    {manualInviteMessage && (
  <pre className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap text-left">
    {manualInviteMessage}
  </pre>
)}
                  </div>
                  <div className="flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(manualInviteMessage || generatedReviewLink);
                        showToast('Link Copied!', 'Student ko bhejne ke liye ready hai.');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                    >
                      Copy Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setManualModalOpen(false)}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCreateManualStudent} className="space-y-3 text-xs">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Student Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={manualStudentForm.student_name}
                        onChange={(e) =>
                          setManualStudentForm({
                            ...manualStudentForm,
                            student_name: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Student Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={manualStudentForm.student_email}
                        onChange={(e) =>
                          setManualStudentForm({
                            ...manualStudentForm,
                            student_email: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={manualStudentForm.phone}
                        onChange={(e) =>
                          setManualStudentForm({ ...manualStudentForm, phone: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      />
                      <div>
  <label className="block font-semibold text-slate-700 mb-1">
    New Password (Student Sign In)
  </label>
  <input
    type="text"
    placeholder="Set password for student portal"
    value={manualStudentForm.student_password}
    onChange={(e) =>
      setManualStudentForm((prev) => ({ ...prev, student_password: e.target.value }))
    }
    className="w-full px-3 py-2 rounded-xl border border-slate-300"
  />
</div>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Target Country
                      </label>
                      <select
                        value={manualStudentForm.target_country}
                        onChange={(e) => {
                          const nextC = e.target.value;
                          const first = getFirstInstitutionAndCourse(nextC);
                          setManualStudentForm({
                            ...manualStudentForm,
                            target_country: nextC,
                            target_university: first.uni,
                            course: first.course,
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      >
                        <option value="Canada">Canada</option>
                        <option value="USA">USA</option>
                        <option value="Australia">Australia</option>
                        <option value="UK">UK</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Target Institution
                      </label>
                      <select
                        value={manualStudentForm.target_university}
                        onChange={(e) =>
                          setManualStudentForm({
                            ...manualStudentForm,
                            target_university: e.target.value,
                            course: '',
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      >
                        {manualTargetInstitutions.map((uni) => (
                          <option key={uni} value={uni}>
                            {uni}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Course / Program
                      </label>
                      <select
                        value={manualStudentForm.course}
                        onChange={(e) =>
                          setManualStudentForm({ ...manualStudentForm, course: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      >
                        {manualCoursesForUni.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() => setManualModalOpen(false)}
                      className="px-4 py-2 rounded-xl border border-slate-300 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingManualStudent}
                      className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold"
                    >
                      {savingManualStudent ? 'Creating...' : 'Create File & Get Link'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Student Review Link Popup (?review_id=APP-XXXX) */}
      {reviewAppId && reviewApp && currentUser && (
        <div className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-amber-300">{reviewApp.id}</span>
                <h3 className="font-bold text-lg">Application Review &amp; Status</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReviewAppId('');
                  window.history.replaceState({}, '', window.location.pathname);
                }}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <p><strong>Student:</strong> {reviewApp.student_name}</p>
              <p><strong>Email:</strong> {reviewApp.student_email}</p>
              <p><strong>Target Country:</strong> {reviewApp.target_country}</p>
              <p><strong>Institution:</strong> {reviewApp.target_university}</p>
              <p><strong>Course:</strong> {reviewApp.course}</p>
              <p><strong>Intake:</strong> {reviewApp.intake}</p>
              <p>
                <strong>Status:</strong>{' '}
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-xs">
                  {reviewApp.status}
                </span>
              </p>

              {reviewApp.status === 'Draft - Pending Student Review' && (
                <button
                  type="button"
                  disabled={reviewSubmitting}
                  onClick={() => handleConfirmReviewSubmit(reviewApp)}
                  className="w-full mt-3 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
                >
                  {reviewSubmitting
                    ? 'Submitting...'
                    : 'Confirm & Submit My Application'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Student Notification Bell Popup */}
      {bellPopupOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-base text-slate-900">
                  Messages &amp; Document Requests ({myStudentNotes.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBellPopupOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 max-h-96 overflow-y-auto space-y-3">
              {myStudentNotes.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-6">
                  No messages from admissions team yet.
                </p>
              ) : (
                myStudentNotes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">
                        {n.sender === 'student' ? 'You' : n.senderLabel || 'Admissions Team'} •{' '}
                        <span className="font-mono text-blue-700">{n.appId}</span>
                      </span>
                      <span className="text-[11px] text-slate-400">{n.createdAt}</span>
                    </div>
                    {n.docRequirement && (
                      <p className="font-bold text-amber-900">
                        Required Document: {n.docRequirement}
                      </p>
                    )}
                    {n.message && <p className="text-slate-700">{n.message}</p>}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Employee Bell Popup */}
      {empBellPopupOpen && loggedInEmployee && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-600" />
                <div>
                  <h3 className="font-bold text-base text-slate-900">
                    Admin Instructions ({empConversationThread.length})
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {loggedInEmployee.name} ({loggedInEmployee.empId})
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRefreshEmpInstructions}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setEmpBellPopupOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {empConversationThread.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-6">
                    No instructions from Admin yet.
                  </p>
                ) : (
                  empConversationThread.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                        m.sender === 'admin'
                          ? 'bg-amber-50/80 border-amber-200 mr-4'
                          : 'bg-blue-50/70 border-blue-200 ml-4'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">{m.senderLabel}</span>
                        <span className="text-[10px] text-slate-400">{m.createdAt}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{m.message}</p>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleSendEmployeeReplyToAdmin}
                className="flex items-center gap-2 pt-3 border-t border-slate-100"
              >
                <input
                  type="text"
                  required
                  placeholder="Write reply to Admin..."
                  value={empReplyToAdminText}
                  onChange={(e) => setEmpReplyToAdminText(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Reply
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Admin / Employee <-> Student Notes Modal */}
      {noteModalApp && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  {noteModalApp.id}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-1">
                  Notes &amp; Messages — {noteModalApp.student_name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNoteModalApp(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {studentNotes.filter((n) => n.appId === noteModalApp.id).length === 0 ? (
                  <p className="text-xs text-slate-500">No notes in this thread yet.</p>
                ) : (
                  studentNotes
                    .filter((n) => n.appId === noteModalApp.id)
                    .map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                          n.sender === 'student'
                            ? 'bg-slate-50 border-slate-200'
                            : 'bg-amber-50/70 border-amber-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">
                            {n.senderLabel || n.sender}
                          </span>
                          <span className="text-[10px] text-slate-400">{n.createdAt}</span>
                        </div>
                        {n.docRequirement && (
                          <p className="font-bold text-amber-900">
                            Required Document: {n.docRequirement}
                          </p>
                        )}
                        {n.message && <p className="text-slate-700">{n.message}</p>}
                      </div>
                    ))
                )}
              </div>

              <form
                onSubmit={(e) =>
                  handleSendNoteFromModal(e, portalMode === 'employee' ? 'employee' : 'admin')
                }
                className="space-y-3 pt-3 border-t border-slate-100"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Required Document (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Updated Bank Statement or Passport Stamp"
                    value={noteDocRequirement}
                    onChange={(e) => setNoteDocRequirement(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Note / Message to Student
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Write a note or instruction for the student..."
                    value={noteMessageText}
                    onChange={(e) => setNoteMessageText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNoteModalApp(null)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Note
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Employee Full Student Profile Modal */}
      {profileModalApp && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  {profileModalApp.id}
                </span>
                <h3 className="font-bold text-lg text-slate-900 mt-1">
                  Complete Student Profile — {profileModalApp.student_name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfileModalApp(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
              <div className="grid sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <span className="text-slate-500">Student Name:</span>{' '}
                  <strong className="text-slate-900">{profileModalApp.student_name}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Email:</span>{' '}
                  <strong className="text-slate-900">{profileModalApp.student_email}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Current Country:</span>{' '}
                  <strong className="text-slate-900">{profileModalApp.current_country}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Target Country:</span>{' '}
                  <strong className="text-slate-900">
                    {profileModalApp.target_country || profileModalApp.current_country}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">Purpose:</span>{' '}
                  <strong className="text-slate-900">
                    {profileModalApp.application_purpose ||
                      profileModalApp.profile?.applicationPurpose ||
                      'N/A'}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">Target Institution:</span>{' '}
                  <strong className="text-slate-900">{profileModalApp.target_university}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Course:</span>{' '}
                  <strong className="text-slate-900">{profileModalApp.course}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Intake &amp; Status:</span>{' '}
                  <strong className="text-slate-900">
                    {profileModalApp.intake} • {profileModalApp.status}
                  </strong>
                </div>
              </div>

              {profileModalApp.profile ? (
                <div className="grid sm:grid-cols-2 gap-3 bg-white p-4 rounded-2xl border border-slate-200">
                  <div>
                    <span className="text-slate-500">Passport Name:</span>{' '}
                    <strong>{profileModalApp.profile.fullNamePassport || 'N/A'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Alt Contact:</span>{' '}
                    <strong>{profileModalApp.profile.altPhone || 'N/A'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Passport No:</span>{' '}
                    <strong>{profileModalApp.profile.passportNumber || 'N/A'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Passport Expiry:</span>{' '}
                    <strong>{profileModalApp.profile.passportExpiry || 'N/A'}</strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-500">Current Address:</span>{' '}
                    <strong>{profileModalApp.profile.currentAddress || 'N/A'}</strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-500">Permanent Address:</span>{' '}
                    <strong>{profileModalApp.profile.permanentAddress || 'N/A'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Any Refusal:</span>{' '}
                    <strong>{profileModalApp.profile.anyRefusal || 'No'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">English Test:</span>{' '}
                    <strong>
                      {profileModalApp.profile.englishExamType || 'N/A'} (Overall:{' '}
                      {profileModalApp.profile.overallScore || 'N/A'})
                    </strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-500">Band / Section Scores:</span>{' '}
                    <strong>
                      R: {profileModalApp.profile.readingScore || '-'} | L:{' '}
                      {profileModalApp.profile.listeningScore || '-'} | W:{' '}
                      {profileModalApp.profile.writingScore || '-'} | S:{' '}
                      {profileModalApp.profile.speakingScore || '-'}
                    </strong>
                  </div>
                  {profileModalApp.profile.otherDetails && (
                    <div className="sm:col-span-2">
                      <span className="text-slate-500">Additional Notes:</span>{' '}
                      <p className="mt-1 text-slate-800">{profileModalApp.profile.otherDetails}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-slate-500">No extended profile details submitted yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin <-> Employee Instruction Modal */}
      {adminEmpChatTarget && (
        <div className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  {adminEmpChatTarget.empId}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-1">
                  Instructions — {adminEmpChatTarget.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAdminEmpChatTarget(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {empAdminNotes.filter(
                  (m) =>
                    (m.empId || '').toUpperCase() ===
                    (adminEmpChatTarget.empId || '').toUpperCase()
                ).length === 0 ? (
                  <p className="text-xs text-slate-500">No instructions sent yet.</p>
                ) : (
                  empAdminNotes
                    .filter(
                      (m) =>
                        (m.empId || '').toUpperCase() ===
                        (adminEmpChatTarget.empId || '').toUpperCase()
                    )
                    .map((m) => (
                      <div
                        key={m.id}
                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                          m.sender === 'admin'
                            ? 'bg-amber-50/80 border-amber-200'
                            : 'bg-blue-50/70 border-blue-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">{m.senderLabel}</span>
                          <span className="text-[10px] text-slate-400">{m.createdAt}</span>
                        </div>
                        <p className="text-slate-700">{m.message}</p>
                      </div>
                    ))
                )}
              </div>

              <form onSubmit={handleSendAdminInstructionToEmployee} className="space-y-3">
                <label className="block text-xs font-semibold text-slate-700">
                  Add Instruction / Note for Employee
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write task or instruction for this employee..."
                  value={adminEmpInstructionText}
                  onChange={(e) => setAdminEmpInstructionText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setAdminEmpChatTarget(null)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Note
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TOP NAVIGATION BAR ==================== */}
      {portalMode === 'public' && (
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-slate-900 block leading-none">
                  Onshore Admissions
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  USA • Canada • Australia • UK
                </span>
              </div>
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {[
               { id: 'home', label: 'Home' },
  { id: 'universities', label: 'Universities & Colleges' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    activePage === item.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center">
              <button
                type="button"
                onClick={() => navigate('student-portal')}
                className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition shadow-sm"
              >
                {currentUser ? 'Student Dashboard' : 'Student Portal'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1.5">
              {[
               { id: 'home', label: 'Home' },
  { id: 'universities', label: 'Universities & Colleges' },
  { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate('student-portal')}
                  className="w-full py-2.5 rounded-xl bg-blue-700 text-white text-xs font-bold"
                >
                  {currentUser ? 'Student Dashboard' : 'Student Portal'}
                </button>
              </div>
            </div>
          )}
        </header>
      )}

      {portalMode === 'employee' && (
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-700 text-white flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-slate-900 block leading-none">
                  Onshore Admissions — Employee Portal
                </span>
                <span className="text-[11px] text-indigo-700 font-mono font-semibold">
                  /{EMPLOYEE_PORTAL_SLUG}
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
              Staff Access Only
            </span>
          </div>
        </header>
  )}
     
     

      {portalMode === 'admin' && (
        <header className="sticky top-0 z-40 bg-slate-950 text-white border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-white block leading-none">
                  Onshore Admissions — Admin Portal
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  Management Control Panel
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold">
              Admin Only
            </span>
          </div>
        </header>
      )}

      <main className="flex-1">
        {/* ==================== EMPLOYEE PORTAL (/employee-0066) ==================== */}
        {portalMode === 'employee' && (
          <section className="max-w-7xl mx-auto px-4 py-10">
            {!loggedInEmployee ? (
              <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-5">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-700 text-white flex items-center justify-center mx-auto mb-3">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                    /{EMPLOYEE_PORTAL_SLUG}
                  </span>
                  <h1 className="text-2xl font-bold text-slate-900 mt-2">Employee Login</h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Sign in with your Employee ID or Email and Password created by Admin.
                  </p>
                </div>

                {empLoginError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                    {empLoginError}
                  </div>
                )}

                <form onSubmit={handleEmployeeLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Employee ID or Email
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. EMP-0066 or employee@email.com"
                      value={empLoginForm.identifier}
                      onChange={(e) =>
                        setEmpLoginForm({ ...empLoginForm, identifier: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={empLoginForm.password}
                      onChange={(e) =>
                        setEmpLoginForm({ ...empLoginForm, password: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm transition"
                  >
                    Sign In to Employee Dashboard
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-300 bg-white/10 px-2.5 py-0.5 rounded">
                        {loggedInEmployee.empId}
                      </span>
                      <span className="text-xs font-semibold text-blue-300">
                        {loggedInEmployee.country}
                      </span>
                    </div>
                    <h1 className="text-2xl font-bold mt-1.5">
                      Welcome, {loggedInEmployee.name}
                    </h1>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Assigned Students Dashboard
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleOpenEmpBellPopup}
                      className="relative px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-semibold flex items-center gap-2 transition"
                    >
                      <Bell className="w-4 h-4 text-amber-300" />
                      <span>Admin Instructions</span>
                      {unreadEmpBellCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-bold">
                          {unreadEmpBellCount}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenManualModal}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-1.5"
                    >
                      <UserPlus className="w-4 h-4" /> + Add Student Manually
                    </button>

                    <button
                      type="button"
                      onClick={fetchApplications}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Refresh
                    </button>

                    <button
                      type="button"
                      onClick={handleEmployeeLogout}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  </div>
                </div>
{(() => {
                  const myEmpCode = (loggedInEmployee?.empId || '').toUpperCase();
                  const myRow = paymentSummary.byEmployee[myEmpCode] || {
                    pending: {},
                    received: {},
                    pendingCount: 0,
                    paidCount: 0,
                  };

                  return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                        <p className="text-[11px] font-bold uppercase text-amber-800">
                          My Pending Payment ({myRow.pendingCount} files)
                        </p>
                        <p className="text-xl font-extrabold text-amber-900 mt-1">
                          {paymentSummary.formatTotals(myRow.pending)}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                        <p className="text-[11px] font-bold uppercase text-emerald-800">
                          My Received Payment ({myRow.paidCount} files)
                        </p>
                        <p className="text-xl font-extrabold text-emerald-900 mt-1">
                          {paymentSummary.formatTotals(myRow.received)}
                        </p>
                      </div>
                    </div>
                  );
                })()}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <button
                    type="button"
                    onClick={() => setEmpStatusFilter('All')}
                    className={`p-5 rounded-2xl border text-left transition ${
                      empStatusFilter === 'All'
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                        : 'bg-white text-slate-900 border-slate-200'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase ${
                        empStatusFilter === 'All' ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      Total Applications
                    </p>
                    <p className="text-3xl font-extrabold mt-2">{empTotalApps}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmpStatusFilter('Offer Applied')}
                    className={`p-5 rounded-2xl border text-left transition ${
                      empStatusFilter === 'Offer Applied'
                        ? 'bg-blue-700 text-white border-blue-700 shadow-md'
                        : 'bg-white text-slate-900 border-blue-200'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase ${
                        empStatusFilter === 'Offer Applied' ? 'text-blue-100' : 'text-blue-700'
                      }`}
                    >
                      Total Offer Applied
                    </p>
                    <p className="text-3xl font-extrabold mt-2">{empOfferAppliedCount}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmpStatusFilter('Offer Received')}
                    className={`p-5 rounded-2xl border text-left transition ${
                      empStatusFilter === 'Offer Received'
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                        : 'bg-white text-slate-900 border-emerald-200'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase ${
                        empStatusFilter === 'Offer Received'
                          ? 'text-emerald-100'
                          : 'text-emerald-700'
                      }`}
                    >
                      Total Offer Received
                    </p>
                    <p className="text-3xl font-extrabold mt-2">{empOfferReceivedCount}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmpStatusFilter('Conditional Offer')}
                    className={`p-5 rounded-2xl border text-left transition ${
                      empStatusFilter === 'Conditional Offer'
                        ? 'bg-amber-600 text-white border-amber-600 shadow-md'
                        : 'bg-white text-slate-900 border-amber-200'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase ${
                        empStatusFilter === 'Conditional Offer'
                          ? 'text-amber-100'
                          : 'text-amber-700'
                      }`}
                    >
                      Conditional Offer
                    </p>
                    <p className="text-3xl font-extrabold mt-2">{empConditionalOfferCount}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmpStatusFilter('Rejected')}
                    className={`p-5 rounded-2xl border text-left transition ${
                      empStatusFilter === 'Rejected'
                        ? 'bg-red-600 text-white border-red-600 shadow-md'
                        : 'bg-white text-slate-900 border-red-200'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase ${
                        empStatusFilter === 'Rejected' ? 'text-red-100' : 'text-red-600'
                      }`}
                    >
                      Total Rejected
                    </p>
                    <p className="text-3xl font-extrabold mt-2">{empRejectedCount}</p>
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-lg text-slate-900">
                        My Assigned Students ({filteredEmployeeApps.length})
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        View complete student profile, download documents, update status, and send notes to students.
                      </p>
                    </div>
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search assigned student or ID..."
                        value={empSearchQuery}
                        onChange={(e) => setEmpSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  {filteredEmployeeApps.length === 0 ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                      No assigned applications match your filter right now.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                            <th className="py-3.5 px-4">Ref ID</th>
                            <th className="py-3.5 px-4">Student</th>
                            <th className="py-3.5 px-4">Target Institution</th>
                            <th className="py-3.5 px-4">Update Status</th>
                            <th className="py-3.5 px-4">Student Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {filteredEmployeeApps.map((app) => {
                            const threadForApp = studentNotes.filter((n) => n.appId === app.id);
                            const unreadReplyCount = threadForApp.filter(
                              (n) => n.sender === 'student' && !n.adminRead
                            ).length;
                            return (
                              <tr key={app.id}>
                                <td className="py-4 px-4 font-mono font-bold text-blue-700">
                                  {app.id}
                                </td>
                                <td className="py-4 px-4">
                                  <p className="font-semibold">{app.student_name}</p>
                                  <p className="text-xs text-slate-500">{app.student_email}</p>
                                  <span className="inline-block mt-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-semibold">
                                    {app.current_country} →{' '}
                                    {app.target_country || app.current_country}
                                  </span>
                                </td>
                                <td className="py-4 px-4">
                                  <p className="font-semibold">{app.target_university}</p>
                                  <p className="text-xs text-slate-500">{app.course}</p>
                                </td>
                                <td className="py-4 px-4">
                                  <select
                                    value={app.status}
                                    onChange={(e) =>
                                      updateApplicationStatus(app.id, e.target.value)
                                    }
                                    className={`px-3 py-2 rounded-xl border text-xs font-semibold ${
                                      app.status === 'Rejected'
                                        ? 'bg-red-50 text-red-700 border-red-300'
                                        : 'bg-white text-slate-900 border-slate-300'
                                    }`}
                                  >
                                    {STATUS_STEPS.map((st) => (
                                      <option key={st} value={st}>
                                        {st}
                                      </option>
                                    ))}
                                  </select>
                                  {(() => {
  const isPendingPay =
    app.payment_status === 'Pending Payment' ||
    app.status === 'Pending Payment';
  const amountVal =
    Number(app.payment_amount ?? app.profile?.payment_amount) || 0;
  const curVal =
    app.payment_currency ||
    getCurrencyForCountry(app.target_country || app.current_country);

  return (
    <div className="flex flex-wrap items-center gap-2 mt-2">
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
          isPendingPay
            ? 'bg-amber-100 text-amber-800 border border-amber-200'
            : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
        }`}
      >
        {isPendingPay ? 'Pending Payment' : 'Paid'}
        {amountVal > 0 ? ` • ${amountVal} ${curVal}` : ''}
      </span>

      {isPendingPay && (
        <button
          type="button"
          onClick={() => handleMarkApplicationPaid(app.id)}
          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition"
        >
          Mark Paid
        </button>
      )}
    </div>
  );
})()}
                                 {app.profile?.payment_receipt?.fileName && (
  <div className="w-full mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-[11px]">
    <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1">
      <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
      <span className="text-slate-700 font-medium truncate max-w-[160px]">
        {app.profile.payment_receipt.fileName}
      </span>
    </div>
    {app.profile?.payment_receipt?.url && (
      <a
        href={app.profile.payment_receipt.url}
        target="_blank"
        rel="noopener noreferrer"
        className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 transition text-[10px]"
      >
        View Receipt
      </a>
    )}
  </div>
                                )}

                                  {(app.status === 'Conditional Offer Issued' ||
                                    app.status === 'Unconditional Offer Letter Ready') && (
                                    <div className="mt-2 space-y-1">
                                      <label className="block text-[11px] font-semibold text-emerald-700">
                                        Upload Offer Letter
                                      </label>
                                      <input
                                        type="file"
                                        accept=".pdf,.png,.jpg,.jpeg"
                                        onChange={(e) =>
                                          handleUploadOfferLetter(app.id, e.target.files?.[0])
                                        }
                                        className="block w-full text-[11px] text-slate-600"
                                      />
                                    </div>
                                  )}
                                </td>
                                <td className="py-4 px-4">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setProfileModalApp(app)}
                                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs"
                                    >
                                      Full Profile
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenDocStudentEmail(
                                          openDocStudentEmail ===
                                            (app.student_email || '').toLowerCase()
                                            ? null
                                            : (app.student_email || '').toLowerCase()
                                        )
                                      }
                                      className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs"
                                    >
                                      Docs
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleOpenAdminNoteModal(app)}
                                      className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold text-xs flex items-center gap-1"
                                    >
                                      <MessageSquarePlus className="w-3.5 h-3.5" />
                                      Notes ({threadForApp.length})
                                      {unreadReplyCount > 0 && (
                                        <span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px]">
                                          New
                                        </span>
                                      )}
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
                      <h3 className="font-bold text-base text-slate-900">
                        Student Documents: {openDocStudentEmail}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setOpenDocStudentEmail(null)}
                        className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Close
                      </button>
                    </div>
                   {!Object.keys({ ...(applications.find((a) => (a.student_email || '').toLowerCase() === (openDocStudentEmail || '').toLowerCase())?.profile?.documents || {}), ...(studentDocs[openDocStudentEmail] || {}) }).length ? (
                      <p className="text-sm text-slate-500">
                        This student has not uploaded any documents yet.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {ALL_DOC_SLOTS.map((slot) => {
                          const item = studentDocs[openDocStudentEmail]?.[slot.id] || applications.find((a) => (a.student_email || '').toLowerCase() === (openDocStudentEmail || '').toLowerCase())?.profile?.documents?.[slot.id];
                          if (!item && slot.id === 'current_visa') return null;
                          return (
                            <div
                              key={slot.id}
                              className="flex flex-wrap items-center justify-between gap-2 text-sm py-2 px-3 rounded-xl border border-slate-100 bg-slate-50/50"
                            >
                              <div>
                                <span className="font-medium text-slate-800">{slot.label}</span>
                                <span className="text-xs text-slate-500 ml-1">
                                  ({slot.required ? 'Mandatory' : 'Optional'})
                                </span>
                                <span className="text-slate-600 ml-2">
                                  {item ? item.fileName : 'Pending'}
                                </span>
                              </div>
                              {(item?.publicUrl || item?.dataUrl) && (
                                <a
                                  href={item.publicUrl || item.dataUrl}
                                  download={item.fileName || `${slot.id}.pdf`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                                >
                                  Download
                                </a>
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
          </section>
        )}

        {/* ==================== ADMIN PORTAL (/admin) ==================== */}
        {portalMode === 'admin' && (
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
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm"
                  >
                    Unlock Admin Dashboard
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 text-white p-6 rounded-2xl">
                  <div>
                    <h1 className="text-2xl font-bold">
                      Onshore Admissions — Admin Dashboard
                    </h1>
                    <p className="text-sm text-slate-300 mt-1">
                      Employee Portal Link:{' '}
                      <span className="font-mono text-amber-300">
                        {typeof window !== 'undefined'
                          ? `${window.location.origin}/${EMPLOYEE_PORTAL_SLUG}`
                          : `/${EMPLOYEE_PORTAL_SLUG}`}
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={fetchApplications}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-4 h-4" /> Refresh Data
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAdminUnlocked(false);
                        clearSessionKey(ADMIN_SESSION_KEY);
                      }}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-sm font-semibold"
                    >
                      Lock Admin
                    </button>
                  </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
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
                            {unreadAdminRepliesTotal}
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
                      onClick={() => setAdminSidebarSection('team')}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                        adminSidebarSection === 'team'
                          ? 'bg-slate-900 text-white shadow-sm'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <UserPlus className="w-4 h-4" />
                        Team ({employees.length})
                      </span>
                      {unreadEmpRepliesForAdmin > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px]">
                          {unreadEmpRepliesForAdmin} reply
                        </span>
                      )}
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

                  <div className="lg:col-span-9 space-y-6">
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
                        {/* Live Employee Presence & Working Hours */}
                    {(() => {
                      const todayStr = new Date().toISOString().slice(0, 10);
                      const nowMs = Date.now();
                      const byEmp = new Map();

                      employeeSessions.forEach((s) => {
                        const code = (s.emp_id || '').toUpperCase();
                        if (!code) return;
                        const isToday = String(s.work_date || s.login_at || '').slice(0, 10) === todayStr;
                        const lastSeenMs = s.last_seen ? new Date(s.last_seen).getTime() : 0;
                        const activeNow = Boolean(s.is_online) && nowMs - lastSeenMs <= 2 * 60 * 1000;

                        const entry = byEmp.get(code) || {
                          empId: code,
                          name: s.emp_name || code,
                          isOnline: false,
                          todayMinutes: 0,
                          lastSeenMs: 0,
                        };

                        if (activeNow) entry.isOnline = true;
                        if (isToday) {
                          const liveElapsed = activeNow && s.login_at
                            ? Math.max(0, Math.floor((nowMs - new Date(s.login_at).getTime()) / 60000))
                            : 0;
                          entry.todayMinutes += Math.max(Number(s.total_minutes) || 0, liveElapsed);
                        }
                        if (lastSeenMs > entry.lastSeenMs) {
                          entry.lastSeenMs = lastSeenMs;
                          if (s.emp_name) entry.name = s.emp_name;
                        }
                        byEmp.set(code, entry);
                      });

                      const rows = Array.from(byEmp.values()).sort(
                        (a, b) => Number(b.isOnline) - Number(a.isOnline) || b.todayMinutes - a.todayMinutes
                      );
                      const onlineRows = rows.filter((r) => r.isOnline);

                      return (
                        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                            <div>
                              <h3 className="text-base font-bold text-slate-900">
                                Live Employee Activity & Working Hours
                              </h3>
                              <p className="text-xs text-slate-500">
                                Online Now: <span className="font-semibold text-emerald-600">{onlineRows.length}</span>
                                {onlineRows.length > 0 && (
                                  <span> — {onlineRows.map((r) => `${r.name} (${r.empId})`).join(', ')}</span>
                                )}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={fetchEmployeeSessions}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              Sync Sessions
                            </button>
                          </div>

                          {rows.length === 0 ? (
                            <p className="text-sm text-slate-500">
                              Abhi tak koi employee session record nahi mila.
                            </p>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-sm">
                                <thead>
                                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                                    <th className="py-2 pr-4">Employee</th>
                                    <th className="py-2 pr-4">Status</th>
                                    <th className="py-2 pr-4">Today's Working Time</th>
                                    <th className="py-2">Last Seen</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {rows.map((r) => (
                                    <tr key={r.empId} className="border-b border-slate-100">
                                      <td className="py-2.5 pr-4 font-medium text-slate-900">
                                        {r.name} <span className="text-xs text-slate-400">({r.empId})</span>
                                      </td>
                                      <td className="py-2.5 pr-4">
                                        {r.isOnline ? (
                                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Online
                                          </span>
                                        ) : (
                                          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                                            <span className="h-2 w-2 rounded-full bg-slate-400" /> Offline
                                          </span>
                                        )}
                                      </td>
                                      <td className="py-2.5 pr-4 font-semibold text-slate-800">
                                        {formatDuration(r.todayMinutes)}
                                      </td>
                                      <td className="py-2.5 text-xs text-slate-500">
                                        {r.lastSeenMs ? new Date(r.lastSeenMs).toLocaleTimeString() : '—'}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      );
                    })()}
<div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
                          <div>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                              Payment Summary (Total &amp; Received)
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
                              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                                <p className="text-[11px] font-bold uppercase text-amber-800">
                                  Total Pending Payment
                                </p>
                                <p className="text-xl font-extrabold text-amber-900 mt-1">
                                  {paymentSummary.pendingLabel}
                                </p>
                              </div>
                              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                                <p className="text-[11px] font-bold uppercase text-blue-800">
                                  Monthly Received
                                </p>
                                <p className="text-xl font-extrabold text-blue-900 mt-1">
                                  {paymentSummary.monthlyLabel}
                                </p>
                              </div>
                              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200">
                                <p className="text-[11px] font-bold uppercase text-indigo-800">
                                  Yearly Received
                                </p>
                                <p className="text-xl font-extrabold text-indigo-900 mt-1">
                                  {paymentSummary.yearlyLabel}
                                </p>
                              </div>
                              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                                <p className="text-[11px] font-bold uppercase text-emerald-800">
                                  Total Received Till Date
                                </p>
                                <p className="text-xl font-extrabold text-emerald-900 mt-1">
                                  {paymentSummary.totalReceivedLabel}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-slate-100">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                              Employee-Wise Pending &amp; Received Payments
                            </h3>
                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-xs">
                                <thead>
                                  <tr className="border-b border-slate-200 text-slate-500 uppercase">
                                    <th className="py-2 pr-4">Employee</th>
                                    <th className="py-2 pr-4">Pending Files</th>
                                    <th className="py-2 pr-4">Pending Amount</th>
                                    <th className="py-2 pr-4">Paid Files</th>
                                    <th className="py-2">Received Amount</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {Object.values(paymentSummary.byEmployee).map((row) => {
                                    const empObj = employees.find(
                                      (e) => (e.empId || '').toUpperCase() === row.empId
                                    );
                                    return (
                                      <tr key={row.empId}>
                                        <td className="py-2.5 pr-4 font-semibold text-slate-900">
                                          {empObj ? `${empObj.name} (${row.empId})` : row.empId}
                                        </td>
                                        <td className="py-2.5 pr-4 font-bold text-amber-700">
                                          {row.pendingCount}
                                        </td>
                                        <td className="py-2.5 pr-4 font-semibold text-amber-900">
                                          {paymentSummary.formatTotals(row.pending)}
                                        </td>
                                        <td className="py-2.5 pr-4 font-bold text-emerald-700">
                                          {row.paidCount}
                                        </td>
                                        <td className="py-2.5 font-semibold text-emerald-900">
                                          {paymentSummary.formatTotals(row.received)}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                            Applications by Country
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                            {['Canada', 'USA', 'Australia', 'UK', 'India'].map((country) => (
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

                          {['All', 'Canada', 'USA', 'Australia', 'UK', 'India'].map((country) => (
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
                                {adminCountryTab === 'All'
                                  ? 'Student Applications'
                                  : `${adminCountryTab} Applications`}{' '}
                                ({filteredAdminApplications.length})
                              </h2>
                              <p className="text-xs text-slate-500 mt-0.5">
                                Assign applications to Team members, update status, or send notes to
                                students.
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
                            <div className="p-8 text-center text-sm text-slate-500">
                              No matching applications found.
                            </div>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                                    <th className="py-3.5 px-4">Ref ID</th>
                                    <th className="py-3.5 px-4">Student</th>
                                    <th className="py-3.5 px-4">Country</th>
                                    <th className="py-3.5 px-4">Target Institution</th>
                                    <th className="py-3.5 px-4">Assign Employee</th>
                                    <th className="py-3.5 px-4">Update Status</th>
                                    <th className="py-3.5 px-4">Notes &amp; Docs</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-sm">
                                  {filteredAdminApplications.map((app) => {
                                    const threadForApp = studentNotes.filter(
                                      (n) => n.appId === app.id
                                    );
                                    const unreadReplyCount = threadForApp.filter(
                                      (n) => n.sender === 'student' && !n.adminRead
                                    ).length;
                                    const assignedEmpId = (
                                      appAssignments[app.id] || ''
                                    ).toUpperCase();
                                    return (
                                      <tr key={app.id}>
                                        <td className="py-4 px-4 font-mono font-bold text-blue-700">
                                          {app.id}
                                        </td>
                                        <td className="py-4 px-4">
                                          <p className="font-semibold">{app.student_name}</p>
                                          <p className="text-xs text-slate-500">
                                            {app.student_email}
                                          </p>
                                        </td>
                                        <td className="py-4 px-4">
                                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                                            {app.current_country || 'N/A'}
                                            {app.target_country &&
                                            app.target_country !== app.current_country
                                              ? ` → ${app.target_country}`
                                              : ''}
                                          </span>
                                        </td>
                                        <td className="py-4 px-4">
                                          <p className="font-semibold">
                                            {app.target_university}
                                          </p>
                                          <p className="text-xs text-slate-500">{app.course}</p>
                                        </td>
                                        <td className="py-4 px-4">
                                          <select
                                            value={assignedEmpId}
                                            onChange={(e) =>
                                              handleAssignApplicationToEmployee(
                                                app.id,
                                                e.target.value
                                              )
                                            }
                                            className={`px-2.5 py-2 rounded-xl border text-xs font-semibold ${
                                              assignedEmpId
                                                ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                                                : 'bg-white text-slate-600 border-slate-300'
                                            }`}
                                          >
                                            <option value="">-- Unassigned --</option>
                                            {employees.map((emp) => (
                                              <option key={emp.empId} value={emp.empId}>
                                                {emp.name} ({emp.empId})
                                              </option>
                                            ))}
                                          </select>
                                        </td>
                                        <td className="py-4 px-4">
                                          <select
                                            value={app.status}
                                            onChange={(e) =>
                                              updateApplicationStatus(app.id, e.target.value)
                                            }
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
                                                className={
                                                  st === 'Rejected'
                                                    ? 'text-red-700 font-semibold bg-red-50'
                                                    : 'text-slate-900 bg-white'
                                                }
                                              >
                                                {st}
                                              </option>
                                            ))}
                                          </select>
                                          {(() => {
  const isPendingPay =
    app.payment_status === 'Pending Payment' || app.status === 'Pending Payment';
  const amountVal = Number(app.payment_amount ?? app.profile?.payment_amount) || 0;
  const curVal =
    app.payment_currency ||
    getCurrencyForCountry(app.target_country || app.current_country);

  return (
    <div className="flex flex-wrap items-center gap-2 mt-2">
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
          isPendingPay
            ? 'bg-amber-100 text-amber-800 border border-amber-200'
            : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
        }`}
      >
        {isPendingPay ? 'Pending Payment' : 'Paid'}
        {amountVal > 0 ? ` • ${amountVal} ${curVal}` : ''}
      </span>

      {isPendingPay && (
        <button
          type="button"
          onClick={() => handleMarkApplicationPaid(app.id)}
          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition"
        >
          Mark Paid
        </button>
      )}
    </div>
  );
})()}
                                          {app.profile?.payment_receipt?.fileName && (
  <div className="w-full mt-1.5 flex flex-wrap items-center gap-2 text-[11px]">
    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
      Receipt: {app.profile.payment_receipt.fileName}
    </span>
    {app.profile.payment_receipt.url && (
      <a
        href={app.profile.payment_receipt.url}
        target="_blank"
        rel="noopener noreferrer"
        className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-semibold hover:bg-slate-800"
      >
        View Receipt
      </a>
    )}
  </div>
)}
                                          {(app.status === 'Conditional Offer Issued' ||
                                            app.status ===
                                              'Unconditional Offer Letter Ready') && (
                                            <div className="mt-2 space-y-1">
                                              <label className="block text-[11px] font-semibold text-emerald-700">
                                                Upload Offer Letter
                                              </label>
                                              <input
                                                type="file"
                                                accept=".pdf,.png,.jpg,.jpeg"
                                                onChange={(e) =>
                                                  handleUploadOfferLetter(
                                                    app.id,
                                                    e.target.files?.[0]
                                                  )
                                                }
                                                className="block w-full text-[11px] text-slate-600"
                                              />
                                              {offerLetters?.[app.id]?.fileName && (
                                                <p className="text-[11px] text-emerald-800 truncate">
                                                  Uploaded: {offerLetters[app.id].fileName}
                                                </p>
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
                                              Notes ({threadForApp.length})
                                              {unreadReplyCount > 0 && (
                                                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px]">
                                                  New
                                                </span>
                                              )}
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                setOpenDocStudentEmail(
                                                  openDocStudentEmail ===
                                                    (app.student_email || '').toLowerCase()
                                                    ? null
                                                    : (app.student_email || '').toLowerCase()
                                                )
                                              }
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
                              <h3 className="font-bold text-base text-slate-900">
                                Student Documents: {openDocStudentEmail}
                              </h3>
                              <button
                                type="button"
                                onClick={() => setOpenDocStudentEmail(null)}
                                className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                              >
                                Close
                              </button>
                            </div>
                            {!studentDocs[openDocStudentEmail] ||
                            Object.keys(studentDocs[openDocStudentEmail]).length === 0 ? (
                              <p className="text-sm text-slate-500">
                                This student has not uploaded any documents yet.
                              </p>
                            ) : (
                              <div className="space-y-2">
                                {ALL_DOC_SLOTS.map((slot) => {
                                  const item = studentDocs[openDocStudentEmail]?.[slot.id];
                                  if (!item && slot.id === 'current_visa') return null;
                                  return (
                                    <div
                                      key={slot.id}
                                      className="flex flex-wrap items-center justify-between gap-2 text-sm py-2 px-3 rounded-xl border border-slate-100 bg-slate-50/50"
                                    >
                                      <div>
                                        <span className="font-medium text-slate-800">
                                          {slot.label}
                                        </span>
                                        <span className="text-xs text-slate-500 ml-1">
                                          ({slot.required ? 'Mandatory' : 'Optional'})
                                        </span>
                                        <span className="text-slate-600 ml-2">
                                          {item ? item.fileName : 'Pending'}
                                        </span>
                                      </div>
                                      {(item?.publicUrl || item?.dataUrl) && (
                                        <a
                                          href={item.publicUrl || item.dataUrl}
                                          download={item.fileName || `${slot.id}.pdf`}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                                        >
                                          Download
                                        </a>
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

                    {adminSidebarSection === 'team' && (
                      <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                          <div>
                            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                              <UserPlus className="w-5 h-5 text-blue-700" /> Create New Employee
                              Login
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Employees log in at{' '}
                              <span className="font-mono font-semibold text-blue-700">
                                /{EMPLOYEE_PORTAL_SLUG}
                              </span>{' '}
                              using their Employee ID (or email) and Password.
                            </p>
                          </div>

                          <form
                            onSubmit={handleCreateEmployee}
                            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                          >
                            <div>
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Employee Name *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. Amanpreet Kaur"
                                value={newEmpForm.name}
                                onChange={(e) =>
                                  setNewEmpForm({ ...newEmpForm, name: e.target.value })
                                }
                                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Employee ID *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. EMP-1001"
                                value={newEmpForm.empId}
                                onChange={(e) =>
                                  setNewEmpForm({ ...newEmpForm, empId: e.target.value })
                                }
                                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Contact Number *
                              </label>
                              <input
                                type="tel"
                                required
                                placeholder="+91 98765 43210"
                                value={newEmpForm.phone}
                                onChange={(e) =>
                                  setNewEmpForm({ ...newEmpForm, phone: e.target.value })
                                }
                                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                required
                                placeholder="employee@onshoreadmissions.com"
                                value={newEmpForm.email}
                                onChange={(e) =>
                                  setNewEmpForm({ ...newEmpForm, email: e.target.value })
                                }
                                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Employee Country *
                              </label>
                              <select
                                value={newEmpForm.country}
                                onChange={(e) =>
                                  setNewEmpForm({ ...newEmpForm, country: e.target.value })
                                }
                                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                              >
                                <option value="Canada">Canada</option>
                                <option value="USA">USA</option>
                                <option value="Australia">Australia</option>
                                <option value="UK">UK</option>
                                <option value="India">India</option>
                                <option value="All Countries">All Countries</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                New Password *
                              </label>
                              <input
                                type="text"
                                required
                                minLength={4}
                                placeholder="Create login password"
                                value={newEmpForm.password}
                                onChange={(e) =>
                                  setNewEmpForm({ ...newEmpForm, password: e.target.value })
                                }
                                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                            </div>

                            <div className="sm:col-span-2 lg:col-span-3 flex justify-end pt-1">
                              <button
                                type="submit"
                                className="px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center gap-2"
                              >
                                <UserPlus className="w-4 h-4" /> Generate Employee Login
                              </button>
                            </div>
                          </form>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                          <div className="p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h2 className="font-bold text-lg text-slate-900">
                                Total Team Employees ({employees.length})
                              </h2>
                              <p className="text-xs text-slate-500 mt-0.5">
                                Track active, accepted, and rejected applications per employee and
                                send direct instructions.
                              </p>
                            </div>
                          </div>

                          {employees.length === 0 ? (
                            <div className="p-8 text-center text-sm text-slate-500">
                              No employees created yet. Use the form above to generate your first
                              employee login.
                            </div>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                                    <th className="py-3.5 px-4">Employee</th>
                                    <th className="py-3.5 px-4">Contact &amp; Country</th>
                                    <th className="py-3.5 px-4">Password</th>
                                    <th className="py-3.5 px-4">Active</th>
                                    <th className="py-3.5 px-4">Accepted</th>
                                    <th className="py-3.5 px-4">Rejected</th>
                                    <th className="py-3.5 px-4">Actions</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-sm">
                                  {employees.map((emp) => {
                                    const empApps = applications.filter(
                                      (a) =>
                                        (appAssignments[a.id] || '').toUpperCase() ===
                                        (emp.empId || '').toUpperCase()
                                    );
                                    const acceptedCount = empApps.filter(
                                      (a) =>
                                        a.status === 'Conditional Offer Issued' ||
                                        a.status === 'Unconditional Offer Letter Ready'
                                    ).length;
                                    const rejectedCount = empApps.filter(
                                      (a) => a.status === 'Rejected'
                                    ).length;
                                    const activeCount =
                                      empApps.length - acceptedCount - rejectedCount;

                                    const unreadReply = empAdminNotes.filter(
                                      (m) =>
                                        (m.empId || '').toUpperCase() ===
                                          (emp.empId || '').toUpperCase() &&
                                        m.sender === 'employee' &&
                                        !m.adminRead
                                    ).length;

                                    return (
                                      <tr key={emp.empId}>
                                        <td className="py-4 px-4">
                                          <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                                            {emp.empId}
                                          </span>
                                          <p className="font-semibold text-slate-900 mt-1">
                                            {emp.name}
                                          </p>
                                        </td>
                                        <td className="py-4 px-4 text-xs">
                                          <p className="text-slate-800">{emp.email}</p>
                                          <p className="text-slate-500">
                                            {emp.phone} • <strong>{emp.country}</strong>
                                          </p>
                                        </td>
                                        <td className="py-4 px-4 font-mono text-xs text-slate-700">
                                          {emp.password}
                                        </td>
                                        <td className="py-4 px-4">
                                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                                            {activeCount}
                                          </span>
                                        </td>
                                        <td className="py-4 px-4">
                                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                                            {acceptedCount}
                                          </span>
                                        </td>
                                        <td className="py-4 px-4">
                                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700">
                                            {rejectedCount}
                                          </span>
                                        </td>
                                        <td className="py-4 px-4">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <button
                                              type="button"
                                              onClick={() => handleOpenAdminEmployeeChat(emp)}
                                              className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold flex items-center gap-1"
                                            >
                                              <MessageSquarePlus className="w-3.5 h-3.5" />
                                              Add Note
                                              {unreadReply > 0 && (
                                                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px]">
                                                  New
                                                </span>
                                              )}
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => handleToggleEmployeeStatus(emp.empId)}
                                              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                                emp.active === false
                                                  ? 'bg-emerald-50 text-emerald-700'
                                                  : 'bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-700'
                                              }`}
                                            >
                                              {emp.active === false ? 'Enable' : 'Disable'}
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
                      </div>
                    )}

                    {adminSidebarSection === 'institutions' && (
                      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                          <Building2 className="w-5 h-5 text-blue-700" /> Bulk Upload
                          Universities / Colleges (JSON)
                        </h2>
                        <p className="text-xs text-slate-500 mb-4">
                          Paste JSON array with name, type (University/College), country, city,
                          eligibility, and courses.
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
                          <button
                            type="submit"
                            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
                          >
                            Import Bulk Institutions
                          </button>
                        </form>
                      </div>
                    )}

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
                            onChange={(e) =>
                              setNewBlog({ ...newBlog, title: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                          />
                          <select
                            value={newBlog.category}
                            onChange={(e) =>
                              setNewBlog({ ...newBlog, category: e.target.value })
                            }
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
                            onChange={(e) =>
                              setNewBlog({ ...newBlog, content: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                          />
                          <button
                            type="submit"
                            className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold"
                          >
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

        {/* ==================== HOME PAGE ==================== */}
        {portalMode === 'public' && activePage === 'home' && (
          <div>
            <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white py-20 px-4">
              <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Direct Onshore &amp; Global Admissions • {universities.length}+ Partner Courses
                    &amp; Institutions
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                    Studying or Applying from{' '}
                    <span className="text-blue-400">
                      India, Canada, USA, Australia, or UK?
                    </span>
                  </h1>
                  <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                    Compare {universities.length}+ partner programs across universities and colleges,
                    transfer institutions or countries, extend your study permit, and track your
                    offer letter live.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('student-portal')}
                      className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg flex items-center gap-2 transition"
                    >
                      Apply / Student Portal <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('universities')}
                      className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/15 transition"
                    >
                      Browse {universities.length}+ Programs
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 space-y-4">
                    <h3 className="font-bold text-lg text-white">
                      Why Students &amp; Transfers Choose Us
                    </h3>
                    {[
                      {
                        title: 'Verified Partner Programs',
                        desc: 'Filter institutions across Canada, USA, Australia & UK by course, intake, and admission rules.',
                      },
                      {
                        title: '100% Digital Document Portal',
                        desc: 'Upload passport, academic transcripts & scores online and track every stage live.',
                      },
                      {
                        title: 'Onshore & Country Change Support',
                        desc: 'Seamless college transfers, visa extensions, and new country pathways.',
                      },
                    ].map((feat, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 flex gap-3.5"
                      >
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
                    alt="International students counseling and admissions support"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                    Who We Are
                  </span>
                  <h2 className="text-3xl font-bold text-slate-900 leading-tight">
                    Helping Students Transition &amp; Study Abroad Smoothly
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    Onshore Admissions supports students already studying in the USA, Canada,
                    Australia, and the UK — as well as students applying from India or switching
                    countries — with clear guidance and direct institutional admissions.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('universities')}
                      className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"
                    >
                      Explore Partner Institutions
                    </button>
                    <button
                      type="button"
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
                  <h2 className="text-3xl font-bold text-slate-900">
                    Specialized Study &amp; Transfer Destinations
                  </h2>
                  <p className="text-slate-600 mt-2">
                    Slide across all 4 destinations to browse partner universities, colleges, and
                    eligibility.
                  </p>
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
                          <li
                            key={pIdx}
                            className="text-sm text-slate-600 flex items-center gap-2"
                          >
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
                      activeDestinationIndex === idx
                        ? 'w-8 bg-blue-700'
                        : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== UNIVERSITIES & COURSES ==================== */}
        {portalMode === 'public' && activePage === 'universities' && (
          <section className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Partner Universities &amp; Colleges ({filteredUniversities.length} of{' '}
                  {universities.length})
                </h1>
                <p className="text-slate-600 mt-1">
                  Filter by country, institution type (University/College), course, location, or
                  eligibility.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Canada', 'USA', 'Australia', 'UK'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCountryFilter(c)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                      countryFilter === c
                        ? 'bg-blue-700 text-white'
                        : 'bg-white border border-slate-200 text-slate-700'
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
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                      typeFilter === t
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700'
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
                  placeholder="Filter by course, university, city, or eligibility..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Province / State
          </label>
          <select
            value={portalProvinceFilter}
            onChange={(e) => {
              setPortalProvinceFilter(e.target.value);
              setPortalCityFilter('All');
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800"
          >
            {portalProvinceOptions.map((prov) => (
              <option key={prov} value={prov}>
                {prov === 'All' ? 'All Provinces / States' : prov}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            City
          </label>
          <select
            value={portalCityFilter}
            onChange={(e) => setPortalCityFilter(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800"
          >
            {portalCityOptions.map((city) => (
              <option key={city} value={city}>
                {city === 'All' ? 'All Cities' : city}
              </option>
            ))}
          </select>
        </div>
      </div>
            <div className="grid md:grid-cols-2 gap-6">
              {filteredUniversities.map((item) => {
                const isCourseCard = Boolean(item.courseName);
                const ukIntakes = [
                  'Jan 2027',
                  'May 2027',
                  'Sep 2027',
                  'Jan 2028',
                  'May 2028',
                  'Sep 2028',
                ];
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
                            {item.location && (
                              <p>
                                <strong className="text-slate-800">Location:</strong>{' '}
                                {item.location}
                              </p>
                            )}
                            {item.tuitionFeePerYear && (
                              <p>
                                <strong className="text-slate-800">
                                  Tuition Fees / Year ({item.currency || item.country}):
                                </strong>{' '}
                                {item.tuitionFeePerYear}
                              </p>
                            )}
                            {item.applicationFee && (
                              <p>
                                <strong className="text-slate-800">Application Fees:</strong>{' '}
                                <span className="text-emerald-700 font-semibold">
                                  {item.applicationFee}
                                </span>
                              </p>
                            )}
                            {(item.minDeposit || item.minDepositForCAS) && (
                              <p>
                                <strong className="text-slate-800">{depositLabel}</strong>{' '}
                                {item.minDeposit || item.minDepositForCAS}
                              </p>
                            )}
                            {item.duration && (
                              <p>
                                <strong className="text-slate-800">Duration:</strong>{' '}
                                {item.duration}
                              </p>
                            )}
                            {intakesDisplay && (
                              <p>
                                <strong className="text-slate-800">Upcoming Intakes:</strong>{' '}
                                {intakesDisplay}
                              </p>
                            )}
                            {item.englishRequirement && (
                              <p>
                                <strong className="text-slate-800">English Requirement:</strong>{' '}
                                {item.englishRequirement}
                              </p>
                            )}
                            {item.eligibility && (
                              <p>
                                <strong className="text-slate-800">Onshore Eligibility:</strong>{' '}
                                {item.eligibility}
                              </p>
                            )}
                          </div>
                        </>
                      ) : (
                        <>
                          <h3 className="text-xl font-bold text-slate-900 mt-3">{item.name}</h3>
                          <div className="flex flex-wrap gap-4 text-xs text-slate-500 mt-2">
                            {item.city && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {item.city}
                              </span>
                            )}
                            {intakesDisplay && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {intakesDisplay}
                              </span>
                            )}
                            {item.tuition && (
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-3.5 h-3.5" />
                                {item.tuition}
                              </span>
                            )}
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
                              <li
                                key={idx}
                                className="text-sm text-slate-700 flex items-center gap-2"
                              >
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
                        setAppForm((prev) => {
                          const needCountryChange = prev.currentCountry === 'India';
                          return {
                            ...prev,
                            currentCountry: needCountryChange ? 'India' : item.country,
                            applicationPurpose: needCountryChange
                              ? 'I want to change my Country'
                              : 'I want to change my Institute',
                            targetCountry: item.country,
                            targetUniversity: isCourseCard
                              ? item.universityName
                              : item.name,
                            course: isCourseCard
                              ? item.courseName
                              : (item.courses && item.courses[0]) || '',
                          };
                        });
                        navigate('student-portal');
                      }}
                      className="mt-6 w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"
                    >
                      Apply to{' '}
                      {isCourseCard
                        ? `${item.courseName} (${item.universityName})`
                        : item.name.split(' (')[0]}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== STUDENT PORTAL ==================== */}
        {portalMode === 'public' && activePage === 'student-portal' && (
          <section className="max-w-7xl mx-auto px-4 py-12">
            {!currentUser ? (
              <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-5">
                <div className="flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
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
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                      authMode === 'signup'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMode === 'signup' && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name
                        </label>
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
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 ... / +1 ..."
                          value={authForm.phone || ''}
                          onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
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
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="Canada">Canada</option>
                          <option value="USA">USA</option>
                          <option value="Australia">Australia</option>
                          <option value="UK">UK</option>
                          <option value="India">India</option>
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
                      placeholder="you@example.com"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Password (Min. 6 characters)
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        placeholder="••••••••"
                        value={authForm.password}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, password: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-slate-400"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition"
                  >
                    {authLoading
                      ? 'Please wait...'
                      : authMode === 'login'
                      ? 'Sign In to Student Portal'
                      : 'Create Account & Continue'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-8">
              

              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-extrabold text-lg flex items-center justify-center shadow-sm shrink-0">
      {(currentUser.name || 'S').charAt(0).toUpperCase()}
    </div>
    <div>
      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
        Student Account
      </span>
      <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 leading-tight">
        Welcome back, {currentUser.name}
      </h1>
      <p className="text-xs sm:text-sm text-slate-500">{currentUser.email}</p>
    </div>
  </div>
  <div className="flex items-center gap-2.5 self-start sm:self-auto">
    <button
      type="button"
      onClick={handleOpenBellPopup}
      className="relative px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-900 text-xs sm:text-sm font-semibold flex items-center gap-2 transition shadow-xs"
    >
      <Bell className="w-4 h-4 text-amber-600" />
      <span>Messages</span>
      {unreadStudentNotesCount > 0 && (
        <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-bold">
          {unreadStudentNotesCount}
        </span>
      )}
    </button>
    <button
      type="button"
      onClick={handleLogout}
      className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-2 transition"
    >
      <LogOut className="w-4 h-4" /> Logout
    </button>
  </div>
</div>
                  <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
  {[
    { id: 'overview', label: 'Overview' },
    { id: 'profile', label: 'My Profile' },
    { id: 'apply', label: 'New Application' },
    { id: 'applications', label: `My Applications (${studentApplications.length})` },
  ].map((tab) => (
    <button
      key={tab.id}
      type="button"
      onClick={() => setActiveStudentTab(tab.id)}
      className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
        activeStudentTab === tab.id
          ? 'bg-blue-700 text-white shadow-sm'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {tab.label}
    </button>
  ))}
</div>
                {activeStudentTab === 'overview' && (
  <div className="space-y-6">
{(() => {
  const coreFields = [
    profileForm.fullNamePassport,
    profileForm.passportNumber,
    profileForm.passportExpiry,
    profileForm.englishExamType,
    profileForm.overallScore,
  ];
  const filledCount = coreFields.filter((v) => v && String(v).trim() !== '').length;
  const profilePct = Math.round((filledCount / coreFields.length) * 100);

  const pendingApp = studentApplications.find(
    (a) => a.payment_status === 'Pending Payment' || a.status === 'Pending Payment'
  );
  const draftApp = studentApplications.find(
    (a) => a.status === 'Draft - Pending Student Review'
  );

  let badge = 'Active File';
  let title = 'Application in Progress';
  let desc = 'Your counselor is reviewing your submitted details and documents.';
  let ctaLabel = 'View Applications';
  let targetId = 'my-applications-section';

  if (!profileUpdated || profilePct < 100) {
    badge = 'Step 1 • Profile';
    title = 'Complete Your Profile to Unlock Submission';
    desc = `Profile is ${profilePct}% complete. Fill missing passport or test details and click Update.`;
    ctaLabel = 'Complete Profile';
    targetId = 'student-profile-section';
  } else if (pendingApp) {
    const amt = Number(pendingApp.payment_amount ?? pendingApp.profile?.payment_amount) || 0;
    const cur =
      pendingApp.payment_currency ||
      getCurrencyForCountry(pendingApp.target_country || pendingApp.current_country);
    badge = 'Step 2 • Payment';
    title = `Upload Payment Receipt for ${pendingApp.target_university || pendingApp.id}`;
    desc =
      amt > 0
        ? `Pending verification: ${amt} ${cur}. Upload your receipt inside the application card.`
        : 'Pending payment verification. Upload your receipt inside the application card.';
    ctaLabel = 'Upload Receipt';
    targetId = 'my-applications-section';
  } else if (draftApp) {
    badge = 'Step 2 • Review';
    title = `Review & Confirm ${draftApp.id}`;
    desc = 'Your file is ready for review before final submission.';
    ctaLabel = 'Open Applications';
    targetId = 'my-applications-section';
  } else if (studentApplications.length === 0) {
    badge = 'Step 2 • Apply';
    title = 'Start Your First Transfer or Admission Application';
    desc = 'Select your country, institution, course, and upload required documents.';
    ctaLabel = 'Go to Form';
    targetId = 'my-applications-section';
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 rounded-2xl border border-blue-200/90 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 px-2.5 py-0.5 rounded-full">
            {badge}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-xs sm:text-sm text-slate-600">{desc}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition"
        >
          {ctaLabel}
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-center shadow-xs">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
          <span>Profile Completion</span>
          <span className="text-blue-700">{profilePct}%</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${profilePct}%` }}
          />
        </div>
        <p className="text-[11px] text-slate-500 mt-2">
          {filledCount} of {coreFields.length} core fields filled
          {profileUpdated ? ' • Saved' : ' • Needs Update'}
        </p>
      </div>
    </div>
  );
})()}
<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
  <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition flex items-center justify-between">
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
        Total Applications
      </p>
      <p className="text-3xl font-extrabold text-slate-900 mt-1.5">
        {studentTotalSubmitted}
      </p>
    </div>
    <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
      <FileText className="w-5 h-5" />
    </div>
  </div>

  <div className="bg-white rounded-2xl p-5 border border-emerald-200/80 shadow-xs hover:shadow-md transition flex items-center justify-between">
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
        Accepted / Offers
      </p>
      <p className="text-3xl font-extrabold text-emerald-700 mt-1.5">
        {studentTotalAccepted}
      </p>
    </div>
    <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
      <CheckCircle2 className="w-5 h-5" />
    </div>
  </div>

  <div className="bg-white rounded-2xl p-5 border border-red-200/80 shadow-xs hover:shadow-md transition flex items-center justify-between">
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
        Total Rejected
      </p>
      <p className="text-3xl font-extrabold text-red-600 mt-1.5">
        {studentTotalRejected}
      </p>
    </div>
    <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
      <X className="w-5 h-5" />
    </div>
  </div>
</div>
    </div>
)}

                {activeStudentTab === 'profile' && (
                <div id="student-profile-section" className="bg-white rounded-2xl p-6 border border-slate-200 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Student Profile &amp; Test Details
                      </h2>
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
                    <div className="flex flex-wrap gap-2">
  {[
    { id: 'personal', label: '1. Personal & Passport' },
    { id: 'refusal', label: '2. Refusal History' },
    { id: 'english', label: '3. English Test & Notes' },
  ].map((tab) => (
    <button
      key={tab.id}
      type="button"
      onClick={() => setOpenProfileSection(tab.id)}
      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
        openProfileSection === tab.id
          ? 'bg-slate-900 text-white border-slate-900'
          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
      }`}
    >
      {tab.label}
    </button>
  ))}
</div>
                    {openProfileSection === 'personal' && (
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name as per Passport
                        </label>
                        <input
                          type="text"
                          required
                          value={profileForm.fullNamePassport}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, fullNamePassport: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Alternate Contact Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={profileForm.altPhone}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, altPhone: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Current Address
                        </label>
                        <input
                          type="text"
                          required
                          value={profileForm.currentAddress}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              currentAddress: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Permanent Address
                        </label>
                        <input
                          type="text"
                          required
                          value={profileForm.permanentAddress}
                          onChange={(e) =>
                            setProfileForm({
                              ...profileForm,
                              permanentAddress: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Passport Number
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
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Passport Expiry Date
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
                    </div>
)}
                    {openProfileSection === 'refusal' && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                      <div className="flex flex-wrap items-center gap-6">
                        <span className="text-xs font-semibold text-slate-700">
                          Any Refusal?
                        </span>
                        <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="radio"
                            name="anyRefusal"
                            checked={profileForm.anyRefusal === 'Yes'}
                            onChange={() =>
                              setProfileForm({ ...profileForm, anyRefusal: 'Yes' })
                            }
                          />
                          Yes
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="radio"
                            name="anyRefusal"
                            checked={profileForm.anyRefusal === 'No'}
                            onChange={() =>
                              setProfileForm({
                                ...profileForm,
                                anyRefusal: 'No',
                                refusalLetter: '',
                              })
                            }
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
                              setProfileForm({
                                ...profileForm,
                                refusalLetter: e.target.files?.[0]?.name || '',
                              })
                            }
                            className="w-full text-xs text-slate-600"
                          />
                          {profileForm.refusalLetter && (
                            <p className="text-xs text-emerald-700 mt-1">
                              Selected: {profileForm.refusalLetter}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
)}
                   {openProfileSection === 'english' && (
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              English Exam Type
                            </label>
                            <select
                              value={profileForm.englishExamType}
                              onChange={(e) =>
                                setProfileForm({
                                  ...profileForm,
                                  englishExamType: e.target.value,
                                })
                              }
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
                              <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Other Test Name
                              </label>
                              <input
                                type="text"
                                placeholder="Enter test name"
                                value={profileForm.otherTestName}
                                onChange={(e) =>
                                  setProfileForm({
                                    ...profileForm,
                                    otherTestName: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                            </div>
                          )}

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Test Exam Date
                            </label>
                            <input
                              type="date"
                              value={profileForm.englishExamDate}
                              onChange={(e) =>
                                setProfileForm({
                                  ...profileForm,
                                  englishExamDate: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Overall Score
                            </label>
                            <input
                              type="text"
                              value={profileForm.overallScore}
                              onChange={(e) =>
                                setProfileForm({ ...profileForm, overallScore: e.target.value })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Reading Score
                            </label>
                            <input
                              type="text"
                              value={profileForm.readingScore}
                              onChange={(e) =>
                                setProfileForm({ ...profileForm, readingScore: e.target.value })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Listening Score
                            </label>
                            <input
                              type="text"
                              value={profileForm.listeningScore}
                              onChange={(e) =>
                                setProfileForm({
                                  ...profileForm,
                                  listeningScore: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Writing Score
                            </label>
                            <input
                              type="text"
                              value={profileForm.writingScore}
                              onChange={(e) =>
                                setProfileForm({ ...profileForm, writingScore: e.target.value })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Speaking Score
                            </label>
                            <input
                              type="text"
                              value={profileForm.speakingScore}
                              onChange={(e) =>
                                setProfileForm({ ...profileForm, speakingScore: e.target.value })
                              }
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
                            onChange={(e) =>
                              setProfileForm({ ...profileForm, otherDetails: e.target.value })
                            }
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                          />
                        </div>
                      </div>
                    )}
                    
                    <button
                      type="submit"
                      disabled={updatingProfile}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm disabled:opacity-50"
                    >
                      {updatingProfile ? 'Updating...' : 'Update'}
                    </button>
                  </form>
                </div>
                )}

                <div className="grid lg:grid-cols-12 gap-8">
                  {activeStudentTab === 'apply' && (
                  <div className="lg:col-span-12 bg-white rounded-2xl p-6 border border-slate-200 h-fit">
                    <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Upload className="w-5 h-5 text-blue-700" /> Submit New Transfer
                      Application
                    </h2>
                    <form onSubmit={handleApplicationSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Current Study Country
                        </label>
                        <select
                          value={appForm.currentCountry}
                          onChange={(e) => {
                            const selectedCountry = e.target.value;
                            const nextPurpose =
                              selectedCountry === 'India' &&
                              appForm.applicationPurpose !== 'I want to change my Country'
                                ? 'I want to change my Country'
                                : appForm.applicationPurpose;
                            const nextTargetCountry =
                              selectedCountry === 'India'
                                ? appForm.targetCountry === 'India'
                                  ? 'Canada'
                                  : appForm.targetCountry || 'Canada'
                                : nextPurpose === 'I want to change my Country'
                                ? appForm.targetCountry || selectedCountry
                                : selectedCountry;

                            syncSelectionForTargetCountry(nextTargetCountry, {
                              currentCountry: selectedCountry,
                              applicationPurpose: nextPurpose,
                            });
                          }}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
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
                          What would you like to do?
                        </label>
                        <select
                          value={appForm.applicationPurpose}
                          onChange={(e) => {
                            const nextPurpose = e.target.value;
                            const nextTargetCountry =
                              nextPurpose === 'I want to change my Country'
                                ? appForm.targetCountry === 'India'
                                  ? 'Canada'
                                  : appForm.targetCountry || 'Canada'
                                : appForm.currentCountry === 'India'
                                ? 'Canada'
                                : appForm.currentCountry;

                            syncSelectionForTargetCountry(nextTargetCountry, {
                              applicationPurpose: nextPurpose,
                            });
                          }}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        >
                          <option value="I want to change my Institute">
                            I want to change my Institute
                          </option>
                          <option value="I want to extend my visa">
                            I want to extend my visa
                          </option>
                          <option value="I want to change my Country">
                            I want to change my Country
                          </option>
                        </select>
                      </div>

                      {isCountryChangeOrOffshore && (
                        <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-1.5">
                          <label className="block text-xs font-bold text-blue-900">
                            Which Country Do You Want to Go To?
                          </label>
                          <select
                            required
                            value={effectiveTargetCountry}
                            onChange={(e) => syncSelectionForTargetCountry(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-blue-300 bg-white text-sm font-medium"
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
                            Current College / University
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Conestoga College"
                            value={appForm.currentInstitution}
                            onChange={(e) =>
                              setAppForm({
                                ...appForm,
                                currentInstitution: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                          />
                        </div>
                      )}

                      <div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Province / State
                </label>
                <select
                  value={appProvinceFilter}
                  onChange={(e) => {
                    setAppProvinceFilter(e.target.value);
                    setAppCityFilter('All');
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                >
                  {appProvinceOptions.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov === 'All' ? `All Provinces (${effectiveTargetCountry})` : prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  City
                </label>
                <select
                  value={appCityFilter}
                  onChange={(e) => setAppCityFilter(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm"
                >
                  {appCityOptions.map((city) => (
                    <option key={city} value={city}>
                      {city === 'All' ? 'All Cities' : city}
                    </option>
                  ))}
                </select>
              </div>
            </div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Target Institution ({uniqueTargetCountryInstitutions.length} Available
                          in {effectiveTargetCountry})
                        </label>
                        <select
                          required
                          value={
                            uniqueTargetCountryInstitutions.includes(appForm.targetUniversity)
                              ? appForm.targetUniversity
                              : uniqueTargetCountryInstitutions[0] || ''
                          }
                          onChange={(e) => {
                            const chosenUniName = e.target.value;
                            const matchedItems = targetCountryFilteredInstitutions.filter(
                              (u) => (u.universityName || u.name) === chosenUniName
                            );
                            const allCoursesForUni = [
                              ...new Set(
                                matchedItems
                                  .flatMap((u) =>
                                    u.courseName ? [u.courseName] : u.courses || []
                                  )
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
                          {uniqueTargetCountryInstitutions.map((uniName) => (
                            <option key={uniName} value={uniName}>
                              {uniName} ({effectiveTargetCountry})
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
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Preferred Intake
                        </label>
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
                            <p className="text-xs font-bold text-slate-800">
                              Required Documents
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Upload required files or click Change Document to replace.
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

                        {activeDocSlots.map((slot) => {
                          const uploaded = studentDocs[ownerDocKey]?.[slot.id];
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
                                  {uploaded
                                    ? `Uploaded: ${uploaded.fileName}`
                                    : 'Not uploaded yet'}
                                </div>
                              </div>

                              <label className="shrink-0 cursor-pointer px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold">
                                {uploaded ? 'Change Document' : 'Upload'}
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={(e) =>
                                    handleDocUpload(slot.id, slot.label, e.target.files?.[0])
                                  }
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
)}
                  {activeStudentTab === 'applications' && (
                 <div id="my-applications-section" className="lg:col-span-12 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-bold text-slate-900">
                        My Applications ({studentApplications.length})
                      </h2>
                      <button
                        type="button"
                        onClick={fetchApplications}
                        className="text-xs font-semibold text-blue-700 hover:underline"
                      >
                        Refresh Status
                      </button>
                    </div>

                    {loadingApps ? (
                      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-sm text-slate-500">
                        Loading...
                      </div>
                    ) : studentApplications.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                        <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                        <p className="font-semibold text-slate-700">
                          No Applications Submitted Yet
                        </p>
                      </div>
                    ) : (
                      studentApplications.map((app) => {
                        const appNotes = myStudentNotes.filter((n) => n.appId === app.id);
                        return (
                          <div
                            key={app.id}
                            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">
                                  {app.id}
                                </span>
                                <h3 className="text-lg font-bold text-slate-900 mt-2">
                                  {app.target_university}
                                </h3>
                                <p className="text-sm text-slate-600">
                                  {app.course} • {app.intake}
                                </p>
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${
                                  app.status === 'Rejected'
                                    ? 'bg-red-50 text-red-700 border-red-200'
                                    : app.status === 'Unconditional Offer Letter Ready' ||
                                      app.status === 'Conditional Offer Issued'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-amber-50 text-amber-800 border-amber-200'
                                }`}
                              >
                                <Clock className="w-3.5 h-3.5" /> {app.status}
                              </span>
                            </div>
                            {(() => {
  const stepIdx =
    app.status === 'Draft - Pending Student Review' ? 0 :
    app.status === 'Pending Payment' ? 1 :
    app.status === 'Application Submitted' || app.status === 'Under Review' ? 2 :
    app.status === 'Conditional Offer Issued' || app.status === 'Unconditional Offer Letter Ready' ? 3 : 1;
  const labels = ['Profile', 'Payment', 'Review', 'Offer'];
  return (
    <div className="pt-1">
      <div className="grid grid-cols-4 gap-2 text-[11px] font-semibold">
        {labels.map((lbl, idx) => (
          <div key={lbl} className="space-y-1.5">
            <div className={`h-1.5 rounded-full ${idx <= stepIdx ? 'bg-blue-600' : 'bg-slate-200'}`} />
            <span className={idx <= stepIdx ? 'text-slate-900' : 'text-slate-400'}>{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  );
})()}
{(() => {
  const isPendingPay =
    app.payment_status === 'Pending Payment' ||
    app.status === 'Pending Payment';
  const amountVal =
    Number(app.payment_amount ?? app.profile?.payment_amount) || 0;
  const curVal =
    app.payment_currency ||
    getCurrencyForCountry(app.target_country || app.current_country);
  const receiptDoc =
    app.profile?.payment_receipt ||
    studentDocs[ownerDocKey]?.[`payment_receipt_${app.id}`];

  return (
   <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-blue-50/40 border border-slate-200/90 flex flex-wrap items-center justify-between gap-3 text-xs shadow-2xs">
      <div className="space-y-0.5">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700">Payment Status:</span>
          <span
            className={`px-2.5 py-0.5 rounded-full font-bold ${
              isPendingPay
                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}
          >
            {isPendingPay ? 'Pending Payment' : 'Paid'}
          </span>
        </div>
        <p className="text-slate-600">
          Amount: <strong>{amountVal > 0 ? `${amountVal} ${curVal}` : 'To be confirmed'}</strong>
          {receiptDoc?.fileName ? ` • Receipt: ${receiptDoc.fileName}` : ''}
        </p>
      </div>

      {isPendingPay && (
        <div className="flex flex-wrap items-center gap-2">
          <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold">
            {receiptDoc ? 'Replace Receipt' : 'Upload Receipt'}
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                await handleDocUpload(
                  `payment_receipt_${app.id}`,
                  `Payment Receipt (${app.id})`,
                  file
                );
                
                 
                 const receiptSlotId = `payment_receipt_${app.id}`;
const receiptStoragePath = `student-docs/${sanitizeFileName(ownerDocKey)}/${receiptSlotId}-${Date.now()}-${sanitizeFileName(file.name)}`;

let receiptUrl = '';
try {
  receiptUrl = await uploadFileToSupabaseStorage(receiptStoragePath, file);
} catch (err) {
  console.error('Receipt storage upload error:', err);
}

const updatedProfile = {
  ...(app.profile || {}),
  payment_receipt: {
    fileName: file.name,
    uploadedAt: new Date().toLocaleString(),
    storagePath: receiptStoragePath,
    url: receiptUrl,
  },
};

setApplications((prev) => {
  const next = prev.map((item) =>
    item.id === app.id ? { ...item, profile: updatedProfile } : item
  );
  safeWriteJson('onshore_applications_v1', next);
  return next;
});

supabase
  .from('applications')
  .update({ profile: updatedProfile })
  .eq('id', app.id)
  .then(({ error }) => {
    if (error) console.error('Receipt sync error:', error);
  });
                showToast('Receipt Attached', `${file.name} uploaded for ${app.id}.`);
              }}
            />
          </label>
          <a
            href={whatsappInquiryUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
          >
            Payment Help
          </a>
        </div>
      )}
    </div>
  );
})()}
                            <div className="pt-3 border-t border-slate-100 space-y-2.5">
                              <p className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <Bell className="w-3.5 h-3.5 text-amber-600" /> Messages &amp;
                                Document Requirements ({appNotes.length})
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
                                            {isStudent
                                              ? 'You'
                                              : note.senderLabel || 'Admissions Team'}
                                          </span>
                                          <span className="text-[10px] text-slate-400">
                                            {note.createdAt}
                                          </span>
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
                                <span className="text-xs font-semibold text-emerald-700">
                                  Offer Letter Ready
                                </span>
                                <button
                                  type="button"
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
             )}
           </div>
        </div>
       )}
     </section>
   )}
       

        {/* ==================== OTHER PUBLIC PAGES ==================== */}
        {portalMode === 'public' && activePage === 'faqs' && (
       <section className="max-w-4xl mx-auto px-4 py-12 space-y-6">
         <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-2">
           <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
             Help Center
           </span>
           <h1 className="text-3xl font-bold text-slate-900">
             Frequently Asked Questions (FAQs)
           </h1>
           <p className="text-sm text-slate-600">
             Common questions about onshore college/university transfers, study permit extensions,
             country changes, fees, and offer letters.
           </p>
         </div>

         <div className="space-y-4">
           {[
             {
               q: 'Can I transfer colleges or universities onshore without losing my study status?',
               a: 'Yes, in most cases you can apply for an onshore transfer while keeping your enrollment active and following your country’s DLI/SEVIS/CoE rules.',
             },
             {
               q: 'Can I apply from India or switch to a new country?',
               a: 'Yes. Select India as your current country or choose "I want to change my Country" in the student portal to view eligible partner institutions.',
             },
             {
               q: 'Which documents are required to submit an application?',
               a: 'Passport copy, transcripts/certificates, current study permit or visa documents (for onshore transfers), and English test scores if available.',
             },
             {
               q: 'How do I track my offer letter and application status?',
               a: 'Sign in to the Student Portal and open My Applications to check live status updates, counselor messages, and offer letter downloads.',
             },
           ].map((item) => (
             <div
               key={item.q}
               className="bg-white rounded-2xl p-6 border border-slate-200 space-y-2"
             >
               <h2 className="text-base font-bold text-slate-900">{item.q}</h2>
               <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
             </div>
           ))}
         </div>
       </section>
     )}
        {portalMode === 'public' && activePage === 'providers' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                <Building2 className="w-4 h-4" /> Institutional Partnerships
              </div>
              <h1 className="text-3xl font-bold text-slate-900">
                Partner With Onshore Admissions
              </h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('Partnership Inquiry Sent', 'We will reach out soon.');
                  e.currentTarget.reset();
                }}
                className="grid sm:grid-cols-2 gap-4"
              >
                <input
                  required
                  placeholder="Institution Name"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  required
                  placeholder="Contact Person"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <select className="px-4 py-3 rounded-xl border border-slate-300 text-sm">
                  <option>Canada</option>
                  <option>USA</option>
                  <option>Australia</option>
                  <option>UK</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Partnership details..."
                  className="sm:col-span-2 px-4 py-3 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 py-3 rounded-xl bg-blue-700 text-white font-semibold text-sm"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </section>
        )}

        {portalMode === 'public' && activePage === 'blogs' && (
          <section className="max-w-5xl mx-auto px-4 py-12">
            {selectedBlog ? (
              <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-4">
                <button
                  type="button"
                 onClick={() => {
  setSelectedBlog(null);
  window.history.pushState({}, '', '/blogs');
}}
                  className="text-sm font-semibold text-blue-700 hover:underline"
                >
                  ← Back to All Blogs
                </button>
                <h1 className="text-3xl font-bold text-slate-900">{selectedBlog.title}</h1>
                <p className="text-xs text-slate-400">
                  {selectedBlog.date} • {selectedBlog.readTime}
                </p>
               <p className="text-slate-700 leading-relaxed pt-4 border-t border-slate-100 whitespace-pre-line">
  {selectedBlog.content}
</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                        {blog.category}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mt-3">{blog.title}</h3>
                      <p className="text-sm text-slate-600 mt-2">{blog.excerpt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
  setSelectedBlog(blog);
  window.history.pushState({}, '', `/blogs/${blog.slug || createSlug(blog.title)}`);
}}
                      className="mt-5 text-sm font-semibold text-blue-700 hover:underline flex items-center gap-1"
                    >
                      Read Full Blog <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {portalMode === 'public' && activePage === 'careers' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                <Briefcase className="w-4 h-4" /> Careers
              </div>
              <h1 className="text-3xl font-bold text-slate-900">Join Onshore Admissions</h1>
              <p className="text-sm text-slate-600">
                Reach out for counselor and admissions coordinator opportunities.
              </p>
            </div>
          </section>
        )}

        {portalMode === 'public' && activePage === 'contact' && (
          <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
                <p className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <Phone className="w-4 h-4 text-blue-700" /> +{WHATSAPP_NUMBER}
                </p>
                <p className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <Mail className="w-4 h-4 text-blue-700" /> {ALERT_EMAIL}
                </p>
                <p className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <Globe className="w-4 h-4 text-blue-700" /> www.onshoreadmissions.com
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('Message Sent!', 'We will reply soon.');
                  e.currentTarget.reset();
                }}
                className="space-y-3"
              >
                <input
                  required
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Your message..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Inquiry
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

     <footer className="bg-slate-950 text-slate-400 py-10 px-4 border-t border-slate-900">
     <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
       {/* Left: Copyright */}
       <p className="text-slate-300 font-semibold">
         © 2026 Onshore Admissions. All rights reserved.
       </p>

       {/* Middle: Page Links */}
       <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
         <button
           type="button"
           onClick={() => navigate('providers')}
           className="hover:text-white transition"
         >
           Partners
         </button>
         <button
           type="button"
           onClick={() => navigate('blogs')}
           className="hover:text-white transition"
         >
           Blogs
         </button>
         <button
           type="button"
           onClick={() => navigate('careers')}
           className="hover:text-white transition"
         >
           Careers
         </button>
         <button
           type="button"
           onClick={() => navigate('faqs')}
           className="hover:text-white transition"
         >
           FAQs
         </button>
       </div>

       {/* Right: Social Media Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 pr-28 sm:pr-32">
<a
  href="https://www.instagram.com/onshoreadmissions?fqnt=MWhrb2tpbWdlOXZrNg%3D%3D&utm_source=qr"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram"
  title="Instagram"
  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-pink-500 hover:bg-pink-600 hover:text-white"
>
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
</a>

  <a
    href="https://www.facebook.com/share/1R3psvt6kN/?mibextid=wwXIfr"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    title="Facebook"
    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
  >
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
    </svg>
  </a>

  <a
    href="https://www.linkedin.com/in/onshore-admissions-155531458?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    title="LinkedIn"
    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-sky-500 hover:bg-sky-600 hover:text-white"
  >
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.9 8.5H3.8V19h3.1V8.5zM5.3 4A1.8 1.8 0 1 0 5.3 7.6 1.8 1.8 0 0 0 5.3 4zM20.2 13c0-2.9-1.5-4.7-4-4.7-1.8 0-2.7 1-3.2 1.7V8.5h-3V19h3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.6 1.8 3V19h3.5V13z" />
    </svg>
  </a>

  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_TEXT)}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
    title="WhatsApp"
    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-emerald-500 hover:bg-emerald-600 hover:text-white"
  >
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4zM12 21.8c-1.8 0-3.6-.5-5.2-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 7 2.9s2.9 4.4 2.9 7c0 5.4-4.4 9.7-9.9 9.7zm5.4-7.3c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-1 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4 0-.1-.2-.2-.5-.3z" />
    </svg>
  </a>
</div>
     </div>
   </footer>
{/* Concept 1: Mobile Sticky Bottom Navigation (Sirf Mobile Par) */}
{currentUser && (
  <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-4 py-2 flex items-center justify-around shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-slate-600 hover:text-blue-700 transition"
    >
      <LayoutDashboard className="w-5 h-5" />
      <span className="text-[10px] font-bold">Home</span>
    </button>

    <button
      type="button"
      onClick={() => window.scrollTo({ top: 550, behavior: 'smooth' })}
      className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-slate-600 hover:text-blue-700 transition"
    >
      <GraduationCap className="w-5 h-5" />
      <span className="text-[10px] font-bold">Apply</span>
    </button>

    <button
      type="button"
      onClick={() => {
        const el = document.getElementById('required-docs-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 1100, behavior: 'smooth' });
      }}
      className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-slate-600 hover:text-blue-700 transition"
    >
      <FileText className="w-5 h-5" />
      <span className="text-[10px] font-bold">Docs</span>
    </button>

    <button
      type="button"
      onClick={handleOpenBellPopup}
      className="relative flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-slate-600 hover:text-blue-700 transition"
    >
      <div className="relative">
        <Bell className="w-5 h-5" />
        {unreadStudentNotesCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
            {unreadStudentNotesCount}
          </span>
        )}
      </div>
      <span className="text-[10px] font-bold">Messages</span>
    </button>
  </div>
)}
      {portalMode === 'public' && activePage === 'home' && (
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            WHATSAPP_DEFAULT_TEXT
          )}`}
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
