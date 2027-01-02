import React, { useState } from 'react';

const WEB3FORMS_ACCESS_KEY = '37257863-3b36-4456-a110-a04fe32b8272';

const COUNTRIES = [
  {
    name: 'Canada',
    flag: '🇨🇦',
    highlight: 'PGWP-Eligible Transfers',
    points: ['College/University change', 'Study permit extensions', 'Intakes: Jan, May, Sep'],
  },
  {
    name: 'Australia',
    flag: '🇦🇺',
    highlight: 'Onshore Course Change',
    points: ['Release letter guidance', 'PR-pathway courses', 'Fast CoE processing'],
  },
  {
    name: 'USA',
    flag: '🇺🇸',
    highlight: 'SEVIS Transfer Support',
    points: ['I-20 transfer smoothly', 'STEM & CPT options', 'Flexible fee plans'],
  },
  {
    name: 'UK',
    flag: '🇬🇧',
    highlight: 'CAS & Visa Extension',
    points: ['University switching', 'Placement year options', 'Quick offer letters'],
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Free Profile Assessment',
    desc: 'Apna current country, college, aur course details share karo. Hum eligibility aur best options check karte hain.',
  },
  {
    step: '02',
    title: 'Shortlist & Offer Letter',
    desc: 'Tumhare budget aur goals ke hisaab se approved colleges/universities shortlist karke offer letter process karte hain.',
  },
  {
    step: '03',
    title: 'Smooth Transfer & Extension',
    desc: 'Admission finalize karne ke baad transfer/extension documentation mein poori help milti hai.',
  },
];

const FAQS = [
  {
    q: 'Kya main already abroad reh kar college change kar sakta hoon?',
    a: 'Haan, Canada, Australia, USA aur UK mein rules ke mutabik onshore transfer aur course change possible hai. Hum tumhari current status check karke sahi process guide karte hain.',
  },
  {
    q: 'Kya initial assessment ke liye koi fee hai?',
    a: 'Nahi, initial profile assessment bilkul free hai. Tum bina kisi commitment ke apne transfer ya extension options jaan sakte ho.',
  },
  {
    q: 'Offer letter aane mein kitna time lagta hai?',
    a: 'College aur country ke hisaab se usually 1 se 3 weeks lagte hain. Fast-track intakes mein isse jaldi bhi offer aa jaata hai.',
  },
];

export default function HomePage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'Canada',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, success: null, text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, text: '' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Quick Assessment: ${formData.name} (${formData.country})`,
          from_name: 'Onshore Admissions Website',
          ...formData,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({
          loading: false,
          success: true,
          text: 'Request mil gayi! Humari team jaldi hi contact karegi.',
        });
        setFormData({ name: '', email: '', phone: '', country: 'Canada', message: '' });
      } else {
        setStatus({
          loading: false,
          success: false,
          text: 'Kuch problem aayi, please dobara try karo.',
        });
      }
    } catch {
      setStatus({
        loading: false,
        success: false,
        text: 'Network error. Please thodi der baad try karo.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wide mb-5">
              USA • Canada • Australia • UK
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Already Abroad? <span className="text-blue-400">Change College</span> or Extend Your Study Easily.
            </h1>
            <p className="mt-5 text-slate-300 text-lg leading-relaxed">
              International students ke liye stress-free onshore college transfers, course changes, aur study extensions — direct institutional admissions support ke saath.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#assessment"
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 transition"
              >
                Free Profile Assessment
              </a>
              <button
                onClick={() => onNavigate?.('/student-portal')}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition"
              >
                Student Portal Login
              </button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-2xl font-bold text-white">4 Countries</div>
                <div className="text-xs text-slate-400">USA, CA, AU, UK</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100% Free</div>
                <div className="text-xs text-slate-400">Initial Assessment</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">Direct</div>
                <div className="text-xs text-slate-400">College Admissions</div>
              </div>
            </div>
          </div>

          {/* Quick Assessment Card */}
          <div id="assessment" className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h2 className="text-2xl font-bold">Get a Free Assessment</h2>
            <p className="text-sm text-slate-500 mt-1">
              Details fill karo — hum best transfer ya extension options share karenge.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp / Phone</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 / +61 / +44"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Current Country</label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
                >
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>USA</option>
                  <option>UK</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">What do you need help with?</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="College change, course switch, or study extension..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm transition"
              >
                {status.loading ? 'Submitting...' : 'Submit Free Request'}
              </button>
              {status.text && (
                <p className={`text-xs font-medium ${status.success ? 'text-green-600' : 'text-red-600'}`}>
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Study Destinations We Support</h2>
          <p className="text-slate-600 mt-2">
            Har country ke onshore transfer aur extension rules alag hote hain — hum unke hisaab se guide karte hain.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COUNTRIES.map((c) => (
            <div
              key={c.name}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-md transition"
            >
              <div className="text-3xl mb-3">{c.flag}</div>
              <h3 className="text-xl font-bold">{c.name}</h3>
              <p className="text-xs font-semibold text-blue-600 mt-1">{c.highlight}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {c.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
            <p className="text-slate-600 mt-2">3 simple steps mein apna transfer ya extension process start karo.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.step} className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-3xl font-extrabold text-blue-600/30">{s.step}</div>
                <h3 className="text-lg font-bold mt-2">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div key={item.q} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 text-left flex justify-between items-center font-semibold text-sm sm:text-base"
              >
                <span>{item.q}</span>
                <span className="text-blue-600 text-lg">{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
