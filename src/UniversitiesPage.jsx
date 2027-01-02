import React, { useMemo, useState } from 'react';
import {
  Search,
  Globe2,
  GraduationCap,
  MapPin,
  ArrowUpRight,
  SlidersHorizontal,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';
import * as universitiesDataModule from './universitiesData';

const WEB3FORMS_ACCESS_KEY = '37257863-3b36-4456-a110-a04fe32b8272';

const rawUniversities =
  universitiesDataModule.UNIVERSITIES_DATA ||
  universitiesDataModule.universities ||
  universitiesDataModule.default ||
  [];

const COUNTRIES = ['All', 'Canada', 'Australia', 'USA', 'UK'];

function normalizeCountry(value = '') {
  const v = String(value).toLowerCase().trim();
  if (v.includes('united states') || v === 'usa' || v === 'us') return 'USA';
  if (v.includes('united kingdom') || v === 'uk' || v === 'britain') return 'UK';
  if (v.includes('canada')) return 'Canada';
  if (v.includes('australia')) return 'Australia';
  return value || 'International';
}

function normalizeList(list = []) {
  const items = Array.isArray(list) ? list : [];
  return items.map((item, idx) => ({
    id: item.id ?? idx + 1,
    name:
      item.courseName ||
      item.name ||
      item.institution ||
      'Partner Institution',
    universityName: item.universityName || '',
    country: normalizeCountry(item.country),
    city: item.location || item.city || item.province || 'Major Study Hub',
    type: item.type || item.level || item.institutionType || 'University / College',
    tuition:
      item.tuitionFeePerYear ||
      item.tuition ||
      item.annualFee ||
      item.fees ||
      'Varies by program',
    intakes: Array.isArray(item.intakes)
      ? item.intakes.join(', ')
      : item.intakes || item.intake || 'Jan, May, Sep',
    transferSupport:
      item.eligibility ||
      item.transferSupport ||
      item.onshoreSupport ||
      'Onshore transfer & course change supported',
    programs: Array.isArray(item.programs)
      ? item.programs
      : [item.universityName, item.level, item.applicationFee].filter(Boolean),
    pgwpOrVisaNote:
      item.duration ||
      item.visaNote ||
      item.postStudyNote ||
      'Check eligibility with advisor',
  }));
}

export default function UniversitiesPage({ onNavigate }) {
  const institutions = useMemo(() => normalizeList(rawUniversities), []);

  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [query, setQuery] = useState('');
  const [activeInstitution, setActiveInstitution] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [submitStatus, setSubmitStatus] = useState({
    loading: false,
    success: null,
    message: '',
  });

  const types = useMemo(() => {
    const unique = new Set(institutions.map((i) => i.type).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [institutions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return institutions.filter((inst) => {
      const matchesCountry =
        selectedCountry === 'All' || inst.country === selectedCountry;
      const matchesType = selectedType === 'All' || inst.type === selectedType;
      const matchesQuery =
        !q ||
        inst.name.toLowerCase().includes(q) ||
        inst.universityName.toLowerCase().includes(q) ||
        inst.city.toLowerCase().includes(q) ||
        inst.country.toLowerCase().includes(q) ||
        inst.programs.some((p) => String(p).toLowerCase().includes(q));
      return matchesCountry && matchesType && matchesQuery;
    });
  }, [institutions, selectedCountry, selectedType, query]);

  const openInquiry = (institution) => {
    setActiveInstitution(institution);
    setSubmitStatus({ loading: false, success: null, message: '' });
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!activeInstitution) return;
    setSubmitStatus({ loading: true, success: null, message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Institution Inquiry: ${activeInstitution.name} (${activeInstitution.country})`,
          from_name: 'Onshore Admissions Universities Page',
          institution: activeInstitution.universityName || activeInstitution.name,
          course: activeInstitution.name,
          country: activeInstitution.country,
          ...formState,
        }),
      });
      const data = await response.json();

      if (data.success) {
        setSubmitStatus({
          loading: false,
          success: true,
          message: 'Inquiry sent. Our admissions team will follow up shortly.',
        });
        setFormState({ name: '', email: '', phone: '', notes: '' });
      } else {
        setSubmitStatus({
          loading: false,
          success: false,
          message: 'Could not submit inquiry. Please try again.',
        });
      }
    } catch {
      setSubmitStatus({
        loading: false,
        success: false,
        message: 'Network error. Please retry in a moment.',
      });
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Partner Institutions Directory
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Universities &amp; Colleges
              </h1>
              <p className="mt-3 text-slate-300 max-w-2xl text-base sm:text-lg">
                Compare onshore transfer-friendly institutions, intake windows, and tuition
                estimates across Canada, Australia, the USA, and the UK.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm">
                <span className="font-bold text-white">{filtered.length}</span>{' '}
                <span className="text-slate-300">of {institutions.length} shown</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate?.('home')}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold transition"
              >
                Free Assessment
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.map((country) => {
                const active = selectedCountry === country;
                return (
                  <button
                    key={country}
                    type="button"
                    onClick={() => setSelectedCountry(country)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {country}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search college, city, or course..."
                  className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="pl-9 pr-8 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  {types.map((t) => (
                    <option key={t} value={t}>
                      {t === 'All' ? 'All Institution Types' : t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold">No matching institutions found</h2>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search keyword or switching the country filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCountry('All');
                setSelectedType('All');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((inst) => (
              <article
                key={inst.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                        <Globe2 className="w-3.5 h-3.5" />
                        {inst.country}
                      </span>
                      <h2 className="text-xl font-bold text-slate-900 mt-1">
                        {inst.name}
                      </h2>
                      {inst.universityName && (
                        <p className="text-xs font-semibold text-slate-600 mt-0.5">
                          {inst.universityName}
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 shrink-0">
                      {inst.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mt-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{inst.city}</span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs">
                    <div>
                      <div className="text-slate-500">Est. Tuition</div>
                      <div className="font-bold text-slate-900 mt-0.5">
                        {inst.tuition}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Intakes</div>
                      <div className="font-bold text-slate-900 mt-0.5">
                        {inst.intakes}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {inst.programs.slice(0, 3).map((prog) => (
                      <span
                        key={prog}
                        className="text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{inst.transferSupport}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 truncate">
                    {inst.pgwpOrVisaNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => openInquiry(inst)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition shrink-0"
                  >
                    Check Eligibility
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {activeInstitution && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {activeInstitution.country} • {activeInstitution.city}
                </div>
                <h3 className="text-xl font-bold mt-1">{activeInstitution.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveInstitution(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Current Status &amp; Target Intake
                </label>
                <textarea
                  rows={3}
                  value={formState.notes}
                  onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                  placeholder="Onshore transfer, course switch, or study extension details..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitStatus.loading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm transition"
              >
                {submitStatus.loading ? 'Sending...' : 'Request Eligibility Check'}
              </button>

              {submitStatus.message && (
                <p
                  className={`text-xs font-medium ${
                    submitStatus.success ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {submitStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
