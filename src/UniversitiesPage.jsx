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
  RotateCcw,
  ArrowUpDown,
} from 'lucide-react';
import * as universitiesDataModule from './universitiesData';

const WEB3FORMS_ACCESS_KEY = '37257863-3b36-4456-a110-a04fe32b8272';

const rawUniversities =
  universitiesDataModule.UNIVERSITIES_DATA ||
  universitiesDataModule.universities ||
  universitiesDataModule.default ||
  [];

const COUNTRIES = ['All', 'Canada', 'Australia', 'USA', 'UK'];

const BUDGET_PRESETS = [
  { label: 'Any Budget', value: Infinity },
  { label: 'Up to 15k', value: 15000 },
  { label: 'Up to 25k', value: 25000 },
  { label: 'Up to 35k', value: 35000 },
  { label: 'Up to 50k', value: 50000 },
];

const MONTH_TOKENS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function normalizeText(val = '') {
  return String(val).toLowerCase().replace(/\s+/g, ' ').trim();
}

function normalizeCountry(value = '') {
  const v = normalizeText(value);
  if (v.includes('united states') || v === 'usa' || v === 'us') return 'USA';
  if (v.includes('united kingdom') || v === 'uk' || v === 'britain' || v === 'england') return 'UK';
  if (v.includes('canada')) return 'Canada';
  if (v.includes('australia')) return 'Australia';
  return value || 'International';
}

function getLevelBucket(rawLevel = '', rawType = '', courseName = '') {
  const text = normalizeText(`${rawLevel} ${rawType} ${courseName}`);
  if (
    text.includes('phd') ||
    text.includes('doctor') ||
    text.includes('mres') ||
    text.includes('research')
  ) {
    return 'Doctoral / Research';
  }
  if (
    text.includes('master') ||
    text.includes('msc') ||
    text.includes('mba') ||
    text.includes('meng') ||
    text.includes('ma ') ||
    text.startsWith('ma ')
  ) {
    return "Master's";
  }
  if (
    text.includes('pg') ||
    text.includes('postgrad') ||
    text.includes('post-grad') ||
    text.includes('graduate certificate') ||
    text.includes('graduate diploma')
  ) {
    return 'PG Diploma';
  }
  if (
    text.includes('bachelor') ||
    text.includes('undergraduate degree') ||
    text.includes('bsc') ||
    text.includes('beng') ||
    text.includes('ba ') ||
    text.includes('honours') ||
    text.includes('hons')
  ) {
    return "Bachelor's";
  }
  if (text.includes('diploma') || text.includes('certificate') || text.includes('associate')) {
    return 'Diploma / Certificate';
  }
  return rawLevel || rawType || 'Other';
}

function extractIntakeTokens(intakeText = '') {
  const raw = String(intakeText);
  const found = new Set();

  MONTH_TOKENS.forEach((m) => {
    const re = new RegExp(`\\b${m}[a-z]*\\b`, 'i');
    if (re.test(raw)) found.add(m);
  });

  ['Spring', 'Summer', 'Fall', 'Autumn', 'Winter', 'Rolling', 'Year-Round'].forEach((term) => {
    const re = new RegExp(`\\b${term}\\b`, 'i');
    if (re.test(raw)) found.add(term);
  });

  if (found.size === 0 && raw.trim()) {
    raw
      .split(/[,/|•;]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((part) => found.add(part));
  }

  return Array.from(found);
}

function parseTuitionNumber(tuitionText = '') {
  const cleaned = String(tuitionText).replace(/,/g, '');
  const match = cleaned.match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : null;
}

function normalizeList(list = []) {
  const items = Array.isArray(list) ? list : [];
  return items.map((item, idx) => {
    const courseName =
      item.courseName ||
      item.name ||
      item.institution ||
      'Partner Institution';
    const rawLevel = item.level || item.programLevel || '';
    const rawType = item.type || item.institutionType || 'Course';
    const tuitionStr =
      item.tuitionFeePerYear ||
      item.tuition ||
      item.annualFee ||
      item.fees ||
      'Varies by program';
    const intakeStr = Array.isArray(item.intakes)
      ? item.intakes.join(', ')
      : item.intakes || item.intake || 'Check with advisor';
    const eligibilityStr =
      item.eligibility ||
      item.transferSupport ||
      item.onshoreSupport ||
      'Onshore transfer & course change supported';

    return {
      id: item.id ?? idx + 1,
      name: courseName,
      universityName: item.universityName || '',
      country: normalizeCountry(item.country),
      province: (item.province || item.state || '').trim(),
      city: (item.location || item.city || item.province || 'Major Study Hub').trim(),
      type: String(rawType).trim(),
      rawLevel: String(rawLevel).trim(),
      levelBucket: getLevelBucket(rawLevel, rawType, courseName),
      tuition: tuitionStr,
      tuitionNumeric: parseTuitionNumber(tuitionStr),
      applicationFee: item.applicationFee || '',
      intakes: intakeStr,
      intakeTokens: extractIntakeTokens(intakeStr),
      pgwpEligible: /pgwp|post.?study|work permit|graduate route/i.test(
        `${eligibilityStr} ${item.visaNote || ''} ${item.postStudyNote || ''}`
      ),
      transferSupport: eligibilityStr,
      programs: Array.isArray(item.programs)
        ? item.programs
        : [item.universityName, rawLevel, item.applicationFee].filter(Boolean),
      pgwpOrVisaNote:
        item.duration ||
        item.visaNote ||
        item.postStudyNote ||
        'Check eligibility with advisor',
    };
  });
}

export default function UniversitiesPage({ onNavigate }) {
  const institutions = useMemo(() => normalizeList(rawUniversities), []);

  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedLevelBucket, setSelectedLevelBucket] = useState('All');
  const [selectedRawLevel, setSelectedRawLevel] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedIntake, setSelectedIntake] = useState('All');
  const [maxBudget, setMaxBudget] = useState(Infinity);
  const [pgwpOnly, setPgwpOnly] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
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

  // Country-scoped dynamic options
  const scopedItems = useMemo(() => {
    if (selectedCountry === 'All') return institutions;
    return institutions.filter((i) => i.country === selectedCountry);
  }, [institutions, selectedCountry]);

  const regions = useMemo(() => {
    const set = new Set(
      scopedItems.map((i) => i.province || i.city).filter(Boolean)
    );
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [scopedItems]);

  const levelBuckets = useMemo(() => {
    const order = [
      "Bachelor's",
      "Master's",
      'PG Diploma',
      'Diploma / Certificate',
      'Doctoral / Research',
      'Other',
    ];
    const present = new Set(scopedItems.map((i) => i.levelBucket).filter(Boolean));
    const ordered = order.filter((k) => present.has(k));
    const extra = Array.from(present).filter((k) => !order.includes(k));
    return ['All', ...ordered, ...extra];
  }, [scopedItems]);

  const rawLevels = useMemo(() => {
    const set = new Set(scopedItems.map((i) => i.rawLevel).filter(Boolean));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [scopedItems]);

  const types = useMemo(() => {
    const set = new Set(scopedItems.map((i) => i.type).filter(Boolean));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [scopedItems]);

  const intakeOptions = useMemo(() => {
    const set = new Set();
    scopedItems.forEach((item) => {
      item.intakeTokens.forEach((tok) => set.add(tok));
    });
    const monthRank = new Map(MONTH_TOKENS.map((m, i) => [m, i]));
    const sorted = Array.from(set).sort((a, b) => {
      const ra = monthRank.has(a) ? monthRank.get(a) : 999;
      const rb = monthRank.has(b) ? monthRank.get(b) : 999;
      if (ra !== rb) return ra - rb;
      return a.localeCompare(b);
    });
    return ['All', ...sorted];
  }, [scopedItems]);

  const handleCountryChange = (country) => {
    setSelectedCountry(country);
    setSelectedRegion('All');
    setSelectedLevelBucket('All');
    setSelectedRawLevel('All');
    setSelectedType('All');
    setSelectedIntake('All');
  };

  const resetAllFilters = () => {
    setSelectedCountry('All');
    setSelectedRegion('All');
    setSelectedLevelBucket('All');
    setSelectedRawLevel('All');
    setSelectedType('All');
    setSelectedIntake('All');
    setMaxBudget(Infinity);
    setPgwpOnly(false);
    setSortBy('relevance');
    setQuery('');
  };

  const activeFilterChips = useMemo(() => {
    const chips = [];
    if (selectedCountry !== 'All') {
      chips.push({
        key: 'country',
        label: `Country: ${selectedCountry}`,
        clear: () => handleCountryChange('All'),
      });
    }
    if (selectedRegion !== 'All') {
      chips.push({
        key: 'region',
        label: `Location: ${selectedRegion}`,
        clear: () => setSelectedRegion('All'),
      });
    }
    if (selectedLevelBucket !== 'All') {
      chips.push({
        key: 'levelBucket',
        label: `Category: ${selectedLevelBucket}`,
        clear: () => setSelectedLevelBucket('All'),
      });
    }
    if (selectedRawLevel !== 'All') {
      chips.push({
        key: 'rawLevel',
        label: `Exact Level: ${selectedRawLevel}`,
        clear: () => setSelectedRawLevel('All'),
      });
    }
    if (selectedType !== 'All') {
      chips.push({
        key: 'type',
        label: `Type: ${selectedType}`,
        clear: () => setSelectedType('All'),
      });
    }
    if (selectedIntake !== 'All') {
      chips.push({
        key: 'intake',
        label: `Intake: ${selectedIntake}`,
        clear: () => setSelectedIntake('All'),
      });
    }
    if (Number.isFinite(maxBudget)) {
      chips.push({
        key: 'budget',
        label: `Tuition <= ${(maxBudget / 1000).toFixed(0)}k`,
        clear: () => setMaxBudget(Infinity),
      });
    }
    if (pgwpOnly) {
      chips.push({
        key: 'pgwp',
        label: 'PGWP / Post-Study Eligible',
        clear: () => setPgwpOnly(false),
      });
    }
    if (query.trim()) {
      chips.push({
        key: 'q',
        label: `Search: "${query.trim()}"`,
        clear: () => setQuery(''),
      });
    }
    return chips;
  }, [
    selectedCountry,
    selectedRegion,
    selectedLevelBucket,
    selectedRawLevel,
    selectedType,
    selectedIntake,
    maxBudget,
    pgwpOnly,
    query,
  ]);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    const list = institutions.filter((inst) => {
      if (selectedCountry !== 'All' && inst.country !== selectedCountry) return false;
      if (
        selectedRegion !== 'All' &&
        inst.province !== selectedRegion &&
        inst.city !== selectedRegion
      ) {
        return false;
      }
      if (selectedLevelBucket !== 'All' && inst.levelBucket !== selectedLevelBucket) {
        return false;
      }
      if (selectedRawLevel !== 'All' && inst.rawLevel !== selectedRawLevel) {
        return false;
      }
      if (selectedType !== 'All' && inst.type !== selectedType) return false;

      if (selectedIntake !== 'All') {
        const hasToken = inst.intakeTokens.includes(selectedIntake);
        const hasSubstring = normalizeText(inst.intakes).includes(
          normalizeText(selectedIntake)
        );
        if (!hasToken && !hasSubstring) return false;
      }

      if (
        Number.isFinite(maxBudget) &&
        inst.tuitionNumeric !== null &&
        inst.tuitionNumeric > maxBudget
      ) {
        return false;
      }
      if (pgwpOnly && !inst.pgwpEligible) return false;

      if (q) {
        const hay = normalizeText(
          [
            inst.name,
            inst.universityName,
            inst.city,
            inst.province,
            inst.country,
            inst.rawLevel,
            inst.levelBucket,
            inst.transferSupport,
            ...inst.programs,
          ].join(' ')
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'tuition-asc') {
      return [...list].sort(
        (a, b) => (a.tuitionNumeric ?? Infinity) - (b.tuitionNumeric ?? Infinity)
      );
    }
    if (sortBy === 'tuition-desc') {
      return [...list].sort(
        (a, b) => (b.tuitionNumeric ?? -1) - (a.tuitionNumeric ?? -1)
      );
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [
    institutions,
    selectedCountry,
    selectedRegion,
    selectedLevelBucket,
    selectedRawLevel,
    selectedType,
    selectedIntake,
    maxBudget,
    pgwpOnly,
    sortBy,
    query,
  ]);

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
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-12 sm:py-16">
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
                Filter onshore transfer-friendly courses by country, location, study level,
                dynamic intakes, tuition budget, and post-study eligibility.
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
          {/* Row 1: Country pills + Search + Sort */}
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.map((country) => {
                const active = selectedCountry === country;
                return (
                  <button
                    key={country}
                    type="button"
                    onClick={() => handleCountryChange(country)}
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
                  placeholder="Search course, university, city..."
                  className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="relative flex items-center">
                <ArrowUpDown className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-9 pr-8 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="relevance">Sort: Default</option>
                  <option value="tuition-asc">Tuition: Low to High</option>
                  <option value="tuition-desc">Tuition: High to Low</option>
                  <option value="name-asc">Course: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Row 2: Dynamic faceted filters */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 pt-1">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === 'All' ? 'All Locations' : r}
                </option>
              ))}
            </select>

            <select
              value={selectedLevelBucket}
              onChange={(e) => {
                setSelectedLevelBucket(e.target.value);
                setSelectedRawLevel('All');
              }}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {levelBuckets.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 'All' ? 'All Levels' : lvl}
                </option>
              ))}
            </select>

            <select
              value={selectedRawLevel}
              onChange={(e) => setSelectedRawLevel(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {rawLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === 'All' ? 'Exact Degree' : lvl}
                </option>
              ))}
            </select>

            <div className="relative flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All Types' : t}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={selectedIntake}
              onChange={(e) => setSelectedIntake(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {intakeOptions.map((intake) => (
                <option key={intake} value={intake}>
                  {intake === 'All' ? 'Any Intake' : `${intake} Intake`}
                </option>
              ))}
            </select>

            <select
              value={String(maxBudget)}
              onChange={(e) =>
                setMaxBudget(
                  e.target.value === 'Infinity' ? Infinity : Number(e.target.value)
                )
              }
              className="px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {BUDGET_PRESETS.map((preset) => (
                <option key={preset.label} value={String(preset.value)}>
                  {preset.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setPgwpOnly((v) => !v)}
              className={`px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition ${
                pgwpOnly
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              PGWP / Visa Ready
            </button>
          </div>

          {/* Row 3: Active filter chips */}
          {activeFilterChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {activeFilterChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-medium hover:bg-blue-100"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="w-3 h-3" />
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <GraduationCap className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold">No matching institutions found</h2>
            <p className="text-sm text-slate-500 mt-1">
              Try loosening budget, intake, degree level, or location filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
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
                      {inst.rawLevel || inst.levelBucket}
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
