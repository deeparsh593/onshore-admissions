import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Clock,
  FileCheck2,
  ChevronDown,
  Sparkles,
  GraduationCap,
  Quote,
} from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '37257863-3b36-4456-a110-a04fe32b8272';

const STATS = [
  { label: 'Core Destinations', value: '4 Countries', sub: 'USA, Canada, Australia, UK' },
  { label: 'Initial Review', value: '100% Free', sub: 'Eligibility & pathway check' },
  { label: 'Average Offer Turnaround', value: '5–15 Days', sub: 'Partner institution dependent' },
  { label: 'Guidance Model', value: 'Direct', sub: 'Institutional admissions support' },
];

const COUNTRIES = [
  {
    name: 'Canada',
    flag: '🇨🇦',
    tag: 'PGWP-Aligned Pathways',
    summary: 'Seamless onshore college/university transfers, program switches, and study permit extension guidance.',
    items: [
      'DLI-to-DLI transfer shortlisting',
      'Study permit extension readiness',
      'January, May & September intakes',
    ],
  },
  {
    name: 'Australia',
    flag: '🇦🇺',
    tag: 'Onshore CoE Transitions',
    summary: 'Structured support for course changes, provider transfers, and release-letter documentation.',
    items: [
      'PR-aware & career-focused programs',
      'CoE & fee-structure comparison',
      'Compliance-first counseling',
    ],
  },
  {
    name: 'United States',
    flag: '🇺🇸',
    tag: 'SEVIS & I-20 Transfers',
    summary: 'Smooth F-1 transfers between accredited institutions with clarity on CPT, OPT, and STEM tracks.',
    items: [
      'SEVIS transfer coordination',
      'STEM-designated degree options',
      'Transparent tuition breakdowns',
    ],
  },
  {
    name: 'United Kingdom',
    flag: '🇬🇧',
    tag: 'CAS & Visa Extensions',
    summary: 'Practical guidance for switching universities, extending study routes, and placement-year degrees.',
    items: [
      'Fast-track offer & CAS guidance',
      'Graduate & undergraduate switches',
      'Dedicated document checklist',
    ],
  },
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Compliance-First Advising',
    desc: 'Every transfer and extension recommendation is mapped against current institutional and visa rules.',
  },
  {
    icon: FileCheck2,
    title: 'Clear Documentation',
    desc: 'Know exact transcripts, letters of enrollment, and deadlines upfront—no guesswork or hidden loops.',
  },
  {
    icon: Clock,
    title: 'Intake-Ready Speed',
    desc: 'Priority shortlisting for upcoming onshore intakes so your academic timeline stays uninterrupted.',
  },
  {
    icon: Globe2,
    title: 'Multi-Country Coverage',
    desc: 'One unified admissions desk supporting students across North America, Oceania, and the UK.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Submit Your Profile',
    desc: 'Share your current country, institution, study level, and transfer or extension goal in under two minutes.',
  },
  {
    num: '02',
    title: 'Compare Verified Options',
    desc: 'Receive tailored college and university matches with tuition ranges, intake dates, and admission criteria.',
  },
  {
    num: '03',
    title: 'Secure Offer & Transition',
    desc: 'Complete your application, receive your offer letter, and execute your onshore transition with confidence.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'I needed to switch colleges onshore without losing my semester timeline. The shortlisting and document checklist made the entire process straightforward.',
    name: 'Harpreet K.',
    meta: 'College Transfer • Canada',
  },
  {
    quote:
      'Clear communication on tuition, intake dates, and CoE requirements. Everything felt organized from the very first assessment call.',
    name: 'Rohan M.',
    meta: 'Course Change • Australia',
  },
  {
    quote:
      'Having one place to compare transfer options and track my next steps saved weeks of back-and-forth research.',
    name: 'Simran D.',
    meta: 'Program Switch • United Kingdom',
  },
];

const FAQS = [
  {
    q: 'Can I transfer colleges or change my course while already onshore?',
    a: 'Yes. Depending on your country, visa conditions, and current academic standing, onshore transfers and program switches are commonly available. We review your profile before recommending any institution.',
  },
  {
    q: 'Is there a fee for the initial profile assessment?',
    a: 'No. Your initial assessment and pathway review are completely free, with no obligation to proceed.',
  },
  {
    q: 'How long does it take to receive a conditional or unconditional offer?',
    a: 'Most partner institutions issue decisions within 5 to 15 business days once complete transcripts and required documents are submitted.',
  },
  {
    q: 'Do you also help students planning a study permit or visa extension?',
    a: 'Yes. We help align your new enrollment documentation and timelines so you can prepare your extension filing with your authorized advisor or legal representative.',
  },
];

export default function HomePage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'Canada',
    service: 'College / University Transfer',
    notes: '',
  });
  const [status, setStatus] = useState({ loading: false, success: null, message: '' });

  const handleNavigate = (target) => {
    if (typeof onNavigate === 'function') {
      onNavigate(target);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Onshore Assessment: ${formData.name} (${formData.country})`,
          from_name: 'Onshore Admissions Homepage',
          ...formData,
        }),
      });
      const result = await response.json();

      if (result.success) {
        setStatus({
          loading: false,
          success: true,
          message: 'Assessment request received. An admissions advisor will reach out shortly.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          country: 'Canada',
          service: 'College / University Transfer',
          notes: '',
        });
      } else {
        setStatus({
          loading: false,
          success: false,
          message: 'Unable to submit your request right now. Please try again.',
        });
      }
    } catch {
      setStatus({
        loading: false,
        success: false,
        message: 'Network error while submitting. Please check your connection and retry.',
      });
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 text-xs font-semibold tracking-wide uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Onshore Admissions &amp; Transfer Desk
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Transfer Colleges or Extend Your Study{' '}
              <span className="text-blue-400">Without Losing Momentum.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Dedicated institutional admissions support for international students in the USA, Canada,
              Australia, and the UK seeking onshore college transfers, course switches, or study extensions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#quick-assessment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 transition"
              >
                Start Free Assessment
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => handleNavigate('universities')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold transition"
              >
                Explore Institutions
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('student-portal')}
                className="px-4 py-3.5 text-sm font-semibold text-blue-200 hover:text-white transition"
              >
                Student Portal →
              </button>
            </div>
          </div>

          {/* Quick Assessment Form */}
          <div id="quick-assessment" className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-100">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                Free Eligibility Check
              </div>
              <h2 className="text-2xl font-bold mt-1">Request a Transfer Review</h2>
              <p className="text-sm text-slate-500 mt-1">
                Get matched with eligible programs, tuition estimates, and intake timelines.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 / +61 / +44"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>USA</option>
                      <option>UK</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Requirement</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option>College / University Transfer</option>
                      <option>Course / Program Change</option>
                      <option>Study Permit Extension</option>
                      <option>New International Admission</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Current Institution &amp; Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Share your current program, target intake, or budget preferences..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm transition"
                >
                  {status.loading ? 'Submitting Request...' : 'Get Free Assessment'}
                </button>

                {status.message && (
                  <p
                    className={`text-xs font-medium ${
                      status.success ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="border-l-2 border-blue-600 pl-4">
              <div className="text-2xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-sm font-semibold text-slate-700">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Destinations We Support
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            Tailored Onshore Pathways by Country
          </h2>
          <p className="text-slate-600 mt-3">
            Transfer rules, offer timelines, and documentation standards vary by market. Explore how we
            support students in each destination.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COUNTRIES.map((country) => (
            <div
              key={country.name}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-500 hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{country.flag}</span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                    {country.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-4">{country.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{country.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {country.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => handleNavigate('universities')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View {country.name} options <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Why Onshore Admissions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              Built for Clarity, Speed, and Accountability
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold mt-4">{benefit.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Process</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            How Your Transition Works
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div key={step.num} className="bg-white rounded-2xl p-7 border border-slate-200">
              <div className="text-4xl font-black text-blue-600/20">{step.num}</div>
              <h3 className="text-xl font-bold mt-3">{step.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Student Outcomes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              Trusted by Students Navigating Change
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-blue-400 mb-4" />
                  <p className="text-sm text-slate-200 leading-relaxed">“{item.quote}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="font-semibold text-white">{item.name}</div>
                  <div className="text-xs text-slate-400">{item.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-600 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to plan your next academic move?
            </h2>
            <p className="text-blue-100 mt-2 max-w-xl">
              Speak with an admissions advisor or submit your details for a tailored onshore transfer
              and extension review.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#quick-assessment"
              className="px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-blue-50 transition"
            >
              Free Assessment
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-white/15 border border-white/25 text-white font-semibold hover:bg-white/25 transition"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
