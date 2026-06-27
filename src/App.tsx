/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Flame, 
  CupSoda, 
  Waves, 
  HeartPulse, 
  Info, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  RotateCcw, 
  Lock, 
  Unlock, 
  BookOpen, 
  Brain, 
  Wind, 
  ShieldAlert,
  Compass,
  ArrowRight,
  TrendingDown,
  Trash2,
  Users,
  Check,
  Plus,
  Minus,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Award,
  Calendar,
  TrendingUp,
  Heart,
  History,
  Globe,
  ExternalLink,
  Share2,
  Copy,
  Twitter,
  Facebook
} from 'lucide-react';
import { QuestionnaireState, ExposureMode, OrganRisk, MitigationAlternative } from './types';
import { PANJGUR_METRICS, GLOBAL_DEFAULT_METRICS, ORGAN_RISKS, MITIGATION_ALTERNATIVES } from './data';

export default function App() {
  const [copied, setCopied] = useState<boolean>(false);
  
  const [mode, setMode] = useState<ExposureMode>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const modeParam = params.get('mode');
    if (modeParam === 'global' || modeParam === 'panjgur') {
      return modeParam as ExposureMode;
    }
    return 'global';
  });

  const [metrics, setMetrics] = useState<QuestionnaireState>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const modeParam = params.get('mode');
    const initialMetrics = modeParam === 'panjgur' ? { ...PANJGUR_METRICS } : { ...GLOBAL_DEFAULT_METRICS };
    
    const sliderKeys: Array<keyof QuestionnaireState> = [
      'ppHeating', 'hotLiquids', 'trashBurning', 'plasticStorage', 
      'sunBottles', 'syntheticFibers', 'packagedFoodIngestion'
    ];
    
    sliderKeys.forEach(key => {
      const val = params.get(key);
      if (val !== null) {
        const num = parseInt(val, 10);
        if (!isNaN(num)) {
          initialMetrics[key] = Math.max(0, Math.min(10, num));
        }
      }
    });
    return initialMetrics;
  });

  const [selectedOrganId, setSelectedOrganId] = useState<string>('brain');
  const [hoveredOrganId, setHoveredOrganId] = useState<string | null>(null);
  
  // Custom states for user interactions
  const [inputTab, setInputTab] = useState<'daily' | 'lifestyle'>('daily');
  const [activeTab, setActiveTab] = useState<'diagnosis' | 'mitigation'>('diagnosis');
  const [savedAudits, setSavedAudits] = useState<Array<{ date: string; score: number; mode: string }>>([
    { date: "09:45 AM", score: 52, mode: "Global Custom" },
    { date: "Yesterday", score: 65, mode: "Global Custom" },
    { date: "June 03", score: 78, mode: "Panjgur Case Study" },
  ]);
  const [auditBanner, setAuditBanner] = useState<string | null>(null);

  // Alternatives & Sustainability Dashboard States
  const [clayPotsUsed, setClayPotsUsed] = useState<number>(4);
  const [cottonClothesUsed, setCottonClothesUsed] = useState<number>(3);
  const [paperWrapsUsed, setPaperWrapsUsed] = useState<number>(5);
  const [stainlessSteelUsed, setStainlessSteelUsed] = useState<number>(2);
  const [biodegradableUsed, setBiodegradableUsed] = useState<number>(3);

  const [pledges, setPledges] = useState<Record<string, boolean>>({
    clayPot: true,
    cottonBlanket: false,
    paperPackaging: true,
    stainlessSteelKettle: true,
    juteGroceries: false
  });

  // Daily plastic interactive tracker counters (habits logged in real-time)
  const [dailyBottles, setDailyBottles] = useState<number>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const val = params.get('dailyBottles');
    return val !== null && !isNaN(parseInt(val, 10)) ? Math.max(0, parseInt(val, 10)) : 3;
  });

  const [dailyChipsWraps, setDailyChipsWraps] = useState<number>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const val = params.get('dailyChipsWraps');
    return val !== null && !isNaN(parseInt(val, 10)) ? Math.max(0, parseInt(val, 10)) : 1;
  });

  const [dailyHotTeaBags, setDailyHotTeaBags] = useState<number>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const val = params.get('dailyHotTeaBags');
    return val !== null && !isNaN(parseInt(val, 10)) ? Math.max(0, parseInt(val, 10)) : 2;
  });

  const [dailyTrashBurns, setDailyTrashBurns] = useState<number>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const val = params.get('dailyTrashBurns');
    return val !== null && !isNaN(parseInt(val, 10)) ? Math.max(0, parseInt(val, 10)) : 0;
  });

  const [dailyStorageContainers, setDailyStorageContainers] = useState<number>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const val = params.get('dailyStorageContainers');
    return val !== null && !isNaN(parseInt(val, 10)) ? Math.max(0, parseInt(val, 10)) : 2;
  });

  const [dailyPouchedSeasonings, setDailyPouchedSeasonings] = useState<number>(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const val = params.get('dailyPouchedSeasonings');
    return val !== null && !isNaN(parseInt(val, 10)) ? Math.max(0, parseInt(val, 10)) : 1;
  });

  // Environmental disposal simulation states
  const [ecoDisposalMethod, setEcoDisposalMethod] = useState<'burning' | 'landfill' | 'rivers' | 'recycle'>('burning');
  const [ecoDisposalKg, setEcoDisposalKg] = useState<number>(15);

  // Learn More educational resource state
  const [learnTab, setLearnTab] = useState<'polymers' | 'balochistan' | 'toxicology'>('polymers');
  const [showLearnMore, setShowLearnMore] = useState<boolean>(false);
  const [mainTab, setMainTab] = useState<'auditor' | 'sustainability' | 'ecology' | 'clinical'>('auditor');

  // Today's Date and History state
  const [dailyLogs, setDailyLogs] = useState<Array<{
    date: string;
    bottles: number;
    wraps: number;
    teaBags: number;
    burns: number;
    containers: number;
    pouches: number;
    totalCount: number;
    medicalRisk: number;
    ecologicalRisk: number;
  }>>([
    {
      date: 'May 28, 2026 (2 days ago)',
      bottles: 6,
      wraps: 3,
      teaBags: 3,
      burns: 1,
      containers: 2,
      pouches: 3,
      totalCount: 18,
      medicalRisk: 86,
      ecologicalRisk: 79
    },
    {
      date: 'May 29, 2026 (Yesterday)',
      bottles: 3,
      wraps: 2,
      teaBags: 1,
      burns: 0,
      containers: 1,
      pouches: 2,
      totalCount: 9,
      medicalRisk: 43,
      ecologicalRisk: 38
    }
  ]);

  // Synchronize values when mode changes
  useEffect(() => {
    if (mode === 'panjgur') {
      setMetrics({ ...PANJGUR_METRICS });
      setSelectedOrganId('lungs'); // Focus on lungs because waste burning is huge in Panjgur
    } else {
      // Keep metrics as is, or reset if they are exactly matching panjgur so user has a fresh slate
      const isExactlyPanjgur = JSON.stringify(metrics) === JSON.stringify(PANJGUR_METRICS);
      if (isExactlyPanjgur) {
        setMetrics({ ...GLOBAL_DEFAULT_METRICS });
      }
    }
  }, [mode]);

  // Display banner if page loaded with pre-filled parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.size > 0 && (params.has('mode') || params.has('ppHeating') || params.has('dailyBottles'))) {
      setAuditBanner("Assessment & exposure rates successfully pre-filled from shared clinical report!");
      setTimeout(() => setAuditBanner(null), 5000);
    }
  }, []);

  // Handle slider changes
  const handleSliderChange = (key: keyof QuestionnaireState, value: number) => {
    if (mode === 'panjgur') return; // Read-only in Panjgur Mode
    setMetrics(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Calculate Weighted Exposure Risk Score (0 - 100)
  const ppWeight = 0.20;
  const hotLiquidsWeight = 0.25;
  const trashWeight = 0.20;
  const storageWeight = 0.10;
  const sunWeight = 0.10;
  const fibersWeight = 0.08;
  const foodWeight = 0.07;

  const calculateScore = () => {
    const rawSlidersScore = 
      (metrics.ppHeating * 10 * ppWeight) +
      (metrics.hotLiquids * 10 * hotLiquidsWeight) +
      (metrics.trashBurning * 10 * trashWeight) +
      (metrics.plasticStorage * 10 * storageWeight) +
      (metrics.sunBottles * 10 * sunWeight) +
      (metrics.syntheticFibers * 10 * fibersWeight) +
      (metrics.packagedFoodIngestion * 10 * foodWeight);
    
    // Add additional organic micro-load from immediate daily tracker
    const dailyContribution = 
      (dailyBottles * 2.5) +
      (dailyChipsWraps * 2.0) +
      (dailyHotTeaBags * 4.5) +
      (dailyTrashBurns * 8.0) +
      (dailyStorageContainers * 1.5) +
      (dailyPouchedSeasonings * 1.0);

    return Math.min(100, Math.round(rawSlidersScore + dailyContribution));
  };

  const score = calculateScore();

  // Dynamic helper calculations for daily plastic usage tracker
  const dailyMedicalRisk = Math.min(100, Math.round((dailyBottles * 8) + (dailyChipsWraps * 6) + (dailyHotTeaBags * 15) + (dailyTrashBurns * 28) + (dailyStorageContainers * 5) + (dailyPouchedSeasonings * 4)));
  const dailyEcologicalRisk = Math.min(100, Math.round((dailyTrashBurns * 32) + (dailyBottles * 10) + (dailyChipsWraps * 12) + (dailyHotTeaBags * 10) + (dailyStorageContainers * 8) + (dailyPouchedSeasonings * 6)));
  const dailyTotalCount = dailyBottles + dailyChipsWraps + dailyHotTeaBags + dailyTrashBurns + dailyStorageContainers + dailyPouchedSeasonings;

  const logCurrentDay = () => {
    // Generate a simple date string like "May 30, 2026 (Today)"
    const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' (Today)';
    
    // Check if we've already logged today. If so, replace it; otherwise prepend.
    const existsIndex = dailyLogs.findIndex(log => log.date.includes('(Today)') || log.date.startsWith(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })));
    
    const newLog = {
      date: todayLabel,
      bottles: dailyBottles,
      wraps: dailyChipsWraps,
      teaBags: dailyHotTeaBags,
      burns: dailyTrashBurns,
      containers: dailyStorageContainers,
      pouches: dailyPouchedSeasonings,
      totalCount: dailyTotalCount,
      medicalRisk: dailyMedicalRisk,
      ecologicalRisk: dailyEcologicalRisk
    };

    if (existsIndex >= 0) {
      const updated = [...dailyLogs];
      updated[existsIndex] = newLog;
      setDailyLogs(updated);
      setAuditBanner("Daily Progress Saved: Updated counts recorded for Today.");
    } else {
      // Remove any trailing '(Today)' tags from older logs to make sure there's only one 'Today'
      const sanitizedLogs = dailyLogs.map(log => ({
        ...log,
        date: log.date.replace(' (Today)', '')
      }));
      setDailyLogs([newLog, ...sanitizedLogs]);
      setAuditBanner("Daily Progress Saved: Today's counts successfully recorded in your history tracker!");
    }
    
    setTimeout(() => setAuditBanner(null), 3500);
  };

  const clearCurrentDay = () => {
    setDailyBottles(0);
    setDailyChipsWraps(0);
    setDailyHotTeaBags(0);
    setDailyTrashBurns(0);
    setDailyStorageContainers(0);
    setDailyPouchedSeasonings(0);
    setAuditBanner("Daily counter reset to zero: Ready for a fresh start!");
    setTimeout(() => setAuditBanner(null), 3500);
  };

  // Determine Risk Tier
  const getRiskTier = (scoreVal: number) => {
    if (scoreVal <= 25) return { label: 'Low Ingress', color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', hex: '#10b981', desc: 'Minimal localized synthetic breakdown. Normal baseline exposure.' };
    if (scoreVal <= 50) return { label: 'Moderate Exposure', color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30', hex: '#f59e0b', desc: 'Standard urban exposure and minor plasticizer migration.' };
    if (scoreVal <= 75) return { label: 'High Exposure', color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30', hex: '#f97316', desc: 'Elevated particle inhalation and active thermal polymer leaching.' };
    return { label: 'Critical Risk', color: 'text-pink-500', bg: 'bg-pink-500/10', border: 'border-pink-500/30', hex: '#ec4899', desc: 'Severe multi-pathway plastic breakdown and hazardous airborne ingestion.' };
  };

  const risk = getRiskTier(score);

  // Retrieve current active organ details
  const activeOrgan = ORGAN_RISKS.find(o => o.id === selectedOrganId) || ORGAN_RISKS[0];
  const hoveredOrgan = ORGAN_RISKS.find(o => o.id === hoveredOrganId);

  // Trigger quick habits reset
  const handleReset = () => {
    if (mode === 'panjgur') return;
    setMetrics({ ...GLOBAL_DEFAULT_METRICS });
    setAuditBanner("Auditor metrics restored to base baseline.");
    setTimeout(() => setAuditBanner(null), 3000);
  };

  // Safe Audit Save simulation
  const handleSaveAudit = () => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSavedAudits(prev => [
      { date: timestamp, score, mode: mode === 'panjgur' ? 'Panjgur Case Study' : 'Global Custom' },
      ...prev.slice(0, 4)
    ]);
    setAuditBanner("Exposure report flagged and saved to trace logs.");
    setTimeout(() => setAuditBanner(null), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white from-50% to-slate-955 to-50% text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-900 antialiased relative overflow-hidden flex flex-col">
      
      {/* Background ambient grid design elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))]" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
      <div className="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Header Container */}
      <header className="border-b border-slate-800/80 bg-slate-950 relative z-10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Headline */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500/20 to-sky-500/20 border border-teal-500/30 shadow-[0_0_15px_rgba(20,184,166,0.1)]">
              <Activity className="h-6 w-6 text-teal-400 animate-pulse-slow" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-100 to-teal-400 bg-clip-text text-transparent font-display">
                  EcoMinds
                </h1>
                <span className="text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700/80 text-teal-300">
                  Global & Regional MNP Exposure Tracker
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">
                Quantifying Micro- & Nanoplastic micro-ingestion risks in household practices
              </p>
            </div>
          </div>

          {/* Mode & Learn More Selector Row */}
          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-end">
            <div className="flex items-center p-1.5 bg-slate-950 border border-slate-800 rounded-xl relative shadow-inner">
              <button
                onClick={() => setMode('global')}
                id="global-mode-btn"
                className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${
                  mode === 'global'
                    ? 'bg-gradient-to-r from-teal-500/20 to-teal-600/10 border border-teal-500/30 text-teal-300 shadow-[0_2px_10px_rgba(20,184,166,0.1)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Compass className="h-4 w-4" />
                Global Auditor Mode
              </button>
              <button
                onClick={() => setMode('panjgur')}
                id="panjgur-mode-btn"
                className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer ${
                  mode === 'panjgur'
                    ? 'bg-gradient-to-r from-amber-500/20 to-amber-600/10 border border-amber-500/30 text-amber-300 shadow-[0_2px_10px_rgba(245,158,11,0.1)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Activity className="h-4 w-4" />
                Panjgur Case Study Mode
              </button>
            </div>

            <button
              onClick={() => {
                if (mainTab === 'clinical') {
                  setMainTab('auditor');
                } else {
                  setMainTab('clinical');
                  setShowLearnMore(true);
                }
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-all duration-300 cursor-pointer ${
                mainTab === 'clinical' 
                  ? 'bg-gradient-to-r from-sky-500/20 to-teal-600/10 border-teal-500/40 text-teal-300 shadow-[0_2px_10px_rgba(20,184,166,0.15)] font-bold' 
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <BookOpen className="h-4 w-4 text-teal-400" />
              <span>Clinical Library</span>
            </button>
          </div>

        </div>
      </header>

      {/* Saved Report Alert Banner */}
      {auditBanner && (
        <div className="bg-teal-950/90 border-b border-teal-500/30 text-teal-300 px-4 py-2.5 text-center text-xs font-mono animate-fade-in relative z-20 flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-teal-400" />
          {auditBanner}
        </div>
      )}

      {/* Main Container Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col gap-8 relative z-10">

        {/* Modern Tabbed Navigation Bar */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-1.5 flex flex-wrap md:flex-nowrap gap-1.5 md:gap-2 shadow-sm relative z-10 w-full" id="main-navigation-tabs">
          <button
            onClick={() => setMainTab('auditor')}
            id="tab-auditor"
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer select-none border ${
              mainTab === 'auditor'
                ? 'bg-slate-900 text-teal-300 border-teal-300/40 shadow-sm font-extrabold'
                : 'bg-transparent text-slate-400 hover:text-slate-300 hover:bg-slate-900 border-transparent'
            }`}
          >
            <Activity className="h-4 w-4 text-teal-300" />
            <span>Biometric Auditor</span>
          </button>

          <button
            onClick={() => setMainTab('sustainability')}
            id="tab-sustainability"
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer select-none border ${
              mainTab === 'sustainability'
                ? 'bg-slate-900 text-teal-300 border-teal-300/40 shadow-sm font-extrabold'
                : 'bg-transparent text-slate-400 hover:text-slate-300 hover:bg-slate-900 border-transparent'
            }`}
          >
            <Leaf className="h-4 w-4 text-emerald-300" />
            <span>Sustainability Hub</span>
          </button>

          <button
            onClick={() => setMainTab('ecology')}
            id="tab-ecology"
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer select-none border ${
              mainTab === 'ecology'
                ? 'bg-slate-900 text-teal-300 border-teal-300/40 shadow-sm font-extrabold'
                : 'bg-transparent text-slate-400 hover:text-slate-300 hover:bg-slate-900 border-transparent'
            }`}
          >
            <Globe className="h-4 w-4 text-sky-455" />
            <span>Ecosystem Compass</span>
          </button>

          <button
            onClick={() => setMainTab('clinical')}
            id="tab-clinical"
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 cursor-pointer select-none border ${
              mainTab === 'clinical'
                ? 'bg-slate-900 text-teal-300 border-teal-300/40 shadow-sm font-extrabold'
                : 'bg-transparent text-slate-400 hover:text-slate-300 hover:bg-slate-900 border-transparent'
            }`}
          >
            <BookOpen className="h-4 w-4 text-indigo-400" />
            <span>Clinical Science</span>
          </button>
        </div>

        {/* ================= EXTRA SECTION: SMALL LEARN MORE DRAWER AT THE TOP ================= */}
        {mainTab === 'clinical' && (
          <div className="bg-slate-950 rounded-2xl border border-slate-800/80 p-5 shadow-xl relative overflow-hidden transition-all duration-300 animate-fade-in" id="learn-more-resource-registry">
          {/* Ambient background glow */}
          <div className="absolute top-0 right-1/3 w-[250px] h-[250px] bg-teal-500/5 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute bottom-0 right-10 w-[200px] h-[200px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-teal-500/10 rounded-xl border border-teal-500/25 text-teal-400 mt-0.5 sm:mt-0">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 font-display">
                  EcoMinds Educational Resource Center
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Deconstruct polymer physics, local Balochistan arid waste dynamics, and clinical cellular translocation risks with peer-reviewed scientific studies.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowLearnMore(!showLearnMore)}
              className={`px-4 py-2 text-xs sm:text-xs font-mono font-bold rounded-xl border transition-all duration-300 cursor-pointer whitespace-nowrap self-start sm:self-auto ${
                showLearnMore 
                  ? 'bg-rose-500/15 border-rose-500/35 text-rose-300 hover:bg-rose-500/25' 
                  : 'bg-teal-500/15 border border-teal-500/35 text-teal-300 hover:bg-teal-500/25'
              }`}
            >
              {showLearnMore ? '✦ Collapse Guide' : '✦ Learn More'}
            </button>
          </div>

          {/* Conditionally Expanded Content - Polymer Science, Balochistan, and Pathology */}
          {showLearnMore && (
            <div className="mt-6 pt-6 border-t border-slate-800 animate-fade-in">
              <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs font-mono w-max max-w-full overflow-x-auto mb-6">
                <button 
                  onClick={() => setLearnTab('polymers')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${learnTab === 'polymers' ? 'bg-teal-500/15 text-teal-300 border border-teal-500/35 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Polymer Catalog
                </button>
                <button 
                  onClick={() => setLearnTab('balochistan')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${learnTab === 'balochistan' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Balochistan Impact
                </button>
                <button 
                  onClick={() => setLearnTab('toxicology')}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${learnTab === 'toxicology' ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/35 font-semibold shadow' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Human Pathology
                </button>
              </div>

              <div className="relative z-10">
                {/* TAB 1: POLYMER CATALOG */}
                {learnTab === 'polymers' && (
                  <div className="space-y-6">
                    <p className="text-xs text-slate-350 leading-relaxed max-w-4xl">
                      Synthetic plastics are macromolecular polymers configured from chain-linked hydrocarbon monomers. Due to their durable chemical bonding, they do not biodegrade but rather undergo physical mechanical breakdown into nano-scale particulate shavings. 
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* PET */}
                      <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">
                              Resin Code: 1
                            </span>
                            <span className="text-xs font-bold text-slate-100">PET / PETE</span>
                          </div>
                          <h4 className="text-xs font-semibold text-slate-300">Polyethylene Terephthalate</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
                            Commonly used in Single-use water bottles, bottled beverage containers, and polyester garments.
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-850/80 text-[10px] text-slate-400 leading-tight">
                          <span className="text-rose-400 font-mono font-bold">Risk Factor:</span> Under daytime ultraviolet solar heating, PET continuously outgasses trace antimony trioxide and prompts mechanical polymer-slip shed into raw drinking liquids.
                        </div>
                      </div>

                      {/* PVC */}
                      <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">
                              Resin Code: 3
                            </span>
                            <span className="text-xs font-bold text-slate-100">PVC</span>
                          </div>
                          <h4 className="text-xs font-semibold text-slate-300">Polyvinyl Chloride</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
                            Used in piping, cable insulation, medical tubing, synthetic leather goods, and hard shells.
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-850/80 text-[10px] text-slate-400 leading-tight">
                          <span className="text-rose-400 font-mono font-bold">Risk Factor:</span> Synthesized with highly carcinogenic phthalate plasticizers. When incinerated or broken down, it releases toxic organochlorines and chlorine dioxins into sub-atmospheric vapors.
                        </div>
                      </div>

                      {/* LDPE & HDPE */}
                      <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-mono font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded">
                              Resin Code: 2/4
                            </span>
                            <span className="text-xs font-bold text-slate-100">HDPE / LDPE</span>
                          </div>
                          <h4 className="text-xs font-semibold text-slate-300">Polyethylenes</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
                            Found in grocery polythene bags, cosmetic containers, squeezy jars, and transport crates.
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-850/80 text-[10px] text-slate-400 leading-tight">
                          <span className="text-rose-400 font-mono font-bold">Risk Factor:</span> Low thermal threshold causes micro-particle flaking under mild friction. Re-use of thin LDPE plastics exposes fats and warm foods to dense particle migration.
                        </div>
                      </div>

                      {/* Polystyrene */}
                      <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-mono font-bold bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded">
                              Resin Code: 6
                            </span>
                            <span className="text-xs font-bold text-slate-100">PS / Styrofoam</span>
                          </div>
                          <h4 className="text-xs font-semibold text-slate-300">Polystyrene</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
                            Sourced in thermal takeaway trays, insulating cups, foam packaging blocks, and disposable cups.
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-850/80 text-[10px] text-slate-400 leading-tight">
                          <span className="text-rose-400 font-mono font-bold">Risk Factor:</span> Thermal stress breaks down polystyrene polymers into active neurotoxic styrene monomers, mimicking cellular lipid chains and migrating directly into organs.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: BALOCHISTAN CRISIS */}
                {learnTab === 'balochistan' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950/30 px-3 py-1 rounded border border-emerald-500/25 w-max">
                        <span>CASE STUDY ANALYSIS: REMOTENESS AND ARID DISPOSAL TRAPS</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-slate-100 font-sans tracking-tight">
                        Balochistan's Fragile Dryland Ecosystems and Arid Trash Burn Loops
                      </h4>
                      <p className="text-xs text-slate-350 leading-relaxed">
                        Remote rural sectors of Balochistan (such as around the arid mountain plateaus of Panjgur) rely on communal open-air areas for trash disposal due to the complete absence of centralized municipal recycling or sanitary landfill grids. High-volume synthetic purchases (like packaged biscuits, carbonated sodas, and PET mineral waters) end up in informal dune piles.
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="bg-slate-900/55 border border-slate-800 p-3.5 rounded-xl">
                          <h5 className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
                            <Flame className="h-4 w-4 text-rose-400" />
                            Atmospheric Trade-winds & Burning
                          </h5>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            To control accumulating heap volume, communities burn plastic heaps in open-air pits at temperatures below 400°C. This low-temperature combustion produces toxic particulate soot (PM2.5) carrying chlorine dioxins, settling directly onto regional cotton gardens and sweet palms.
                          </p>
                        </div>

                        <div className="bg-slate-900/55 border border-slate-800 p-3.5 rounded-xl">
                          <h5 className="text-xs font-bold text-slate-300 flex items-center gap-1.5 font-mono">
                            <Waves className="h-4 w-4 text-sky-400" />
                            Date Palms and Subsoil Karez
                          </h5>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                            Canal blockages from floating PET bottles stunt slow gravity-fed Karez water-wells. Under high solar radiation, these stranded plastics undergo physical ultraviolet shedding, poisoning aquifer basins supplying remote date palm groves.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-12 xl:col-span-5 bg-gradient-to-br from-slate-900 to-emerald-950/20 border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between self-stretch relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                      <div>
                        <h5 className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest border-b border-slate-850/20 pb-2">
                          Local Arid Metrics
                        </h5>
                        
                        <div className="space-y-3 mt-4">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">Total Unmanaged Plastic Waste:</span>
                            <span className="font-mono text-slate-100 font-bold">~84% in remote tracts</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">Primary Local Disposal:</span>
                            <span className="font-mono text-rose-300 font-bold">Unregulated Open Burn-outs</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">Secondary Agricultural Risk:</span>
                            <span className="font-mono text-amber-300 font-bold">Date aquifer micro-silt</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-[10px] text-slate-300 leading-relaxed font-mono italic">
                        🌾 "When we burn synthetic rubbish on our sands, the trade-wind carries the toxic soot straight into our sweet date groves. What we burn in the air inevitably returns into our digestive tract."
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: HUMAN PATHOLOGY */}
                {learnTab === 'toxicology' && (
                  <div className="space-y-6">
                    <p className="text-xs text-slate-350 leading-relaxed max-w-4xl">
                      Recent breakthroughs in laboratory toxicology demonstrate that micro-plastics & nanoplastics (particles less than 1µm) cross crucial biological barriers, inducing cellular stress, auto-inflammatory signaling cascades, and cardiovascular blockages.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-850/60">
                            <Activity className="h-4.5 w-4.5 text-rose-400" />
                            <h5 className="text-xs font-bold text-slate-100 uppercase font-mono">Arterial Plaque Build-Up</h5>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Nano-particle matrices are lipid-soluble. When ingested, they cross intestinal epithelial membranes, bind with chylomicrons, and migrate directly into atherosclerotic plaques.
                          </p>
                        </div>
                        <p className="text-[10px] text-rose-300 mt-4 font-mono leading-tight">
                          ⚠ Multiplies risk of acute myocardial infarction and arterial thrombosis (NEJM trial reference).
                        </p>
                      </div>

                      <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-850/60">
                            <Brain className="h-4.5 w-4.5 text-indigo-400" />
                            <h5 className="text-xs font-bold text-slate-100 uppercase font-mono">Blood-Brain Barrier (BBB)</h5>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Acoustic friction and high lipid binding coefficients allow polystyrene monomers (styrene molecules from foam cups) to bypass the BBB, settling into neural lipid vaults.
                          </p>
                        </div>
                        <p className="text-[10px] text-indigo-300 mt-4 font-mono leading-tight">
                          ⚠ Triggers auto-immune microglial activation and slows default cellular synapses over time.
                        </p>
                      </div>

                      <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl flex flex-col justify-between hover:border-slate-700/60 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-850/60">
                            <Wind className="h-4.5 w-4.5 text-sky-400" />
                            <h5 className="text-xs font-bold text-slate-100 uppercase font-mono">Alveolar Inflammation</h5>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            Inhaling airborne plastic lint (nylon or polyester clothing sheds under thermal sun friction) clogs lung branches, where respiratory macrophages fail to split the inert plastic material.
                          </p>
                        </div>
                        <p className="text-[10px] text-sky-300 mt-4 font-mono leading-tight">
                          ⚠ Induces local fibrotic scarring and chronic restrictive respiratory decline.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= REPUTABLE PEER-REVIEWED LITERATURE & LINK REGISTRY ================= */}
                <div className="mt-8 pt-5 border-t border-slate-800/85">
                  <h4 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <Info className="h-4 w-4 text-teal-400" />
                    Reputable Scientific References & Further Reading
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Reference 1: NEJM */}
                    <a 
                      href="https://www.nejm.org/doi/full/10.1056/NEJMoa2309822"
                      className="group block bg-slate-900/50 hover:bg-slate-950/70 border border-slate-850 hover:border-teal-500/30 rounded-xl p-3.5 transition-all duration-300 shadow-sm"
                      referrerPolicy="no-referrer"
                      target="_blank"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded tracking-widest uppercase">
                          NEJM (2024)
                        </span>
                        <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-teal-450 transition-colors" />
                      </div>
                      <h5 className="text-xs font-bold text-slate-200 mt-2 line-clamp-2 group-hover:text-teal-300 transition-colors">
                        Microplastics and Nanoplastics in Atheromas
                      </h5>
                      <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
                        New England Journal of Medicine trial discovering polyethylene in human carotid plaques, increasing cardiovascular hazards.
                      </p>
                    </a>

                    {/* Reference 2: Nature Nanotechnology */}
                    <a 
                      href="https://www.nature.com/articles/s41565-023-01443-4"
                      className="group block bg-slate-900/50 hover:bg-slate-950/70 border border-slate-850 hover:border-teal-500/30 rounded-xl p-3.5 transition-all duration-300 shadow-sm"
                      referrerPolicy="no-referrer"
                      target="_blank"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] font-mono font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded tracking-widest uppercase">
                          Nature Nano
                        </span>
                        <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-teal-450 transition-colors" />
                      </div>
                      <h5 className="text-xs font-bold text-slate-200 mt-2 line-clamp-2 group-hover:text-teal-300 transition-colors">
                        Biological Membrane Ingress
                      </h5>
                      <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
                        Mapping pathways through which nanoplastics breach vital cell membranes, causing cell cycle arrests and stress responses.
                      </p>
                    </a>

                    {/* Reference 3: Lancet */}
                    <a 
                      href="https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(23)00219-5/fulltext"
                      className="group block bg-slate-900/50 hover:bg-slate-950/70 border border-slate-850 hover:border-teal-500/30 rounded-xl p-3.5 transition-all duration-300 shadow-sm"
                      referrerPolicy="no-referrer"
                      target="_blank"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded tracking-widest uppercase">
                          Lancet Planet
                        </span>
                        <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-teal-450 transition-colors" />
                      </div>
                      <h5 className="text-xs font-bold text-slate-200 mt-2 line-clamp-2 group-hover:text-teal-300 transition-colors">
                        Microplastics & Global Planetary Welfare
                      </h5>
                      <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
                        Comprehensive systematic review of exposure burdens, air/food path contamination, and public health guidelines.
                      </p>
                    </a>

                    {/* Reference 4: UNEP */}
                    <a 
                      href="https://www.unep.org/resources/report/from-pollution-to-solution-global-assessment-marine-litter-and-plastic-pollution"
                      className="group block bg-slate-900/50 hover:bg-slate-950/70 border border-slate-850 hover:border-teal-500/30 rounded-xl p-3.5 transition-all duration-300 shadow-sm"
                      referrerPolicy="no-referrer"
                      target="_blank"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded tracking-widest uppercase">
                          UNEP Report
                        </span>
                        <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-teal-450 transition-colors" />
                      </div>
                      <h5 className="text-xs font-bold text-slate-200 mt-2 line-clamp-2 group-hover:text-teal-300 transition-colors">
                        Dryland & Global Waste Assessment 
                      </h5>
                      <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
                        United Nations environmental roadmap exploring plastic lifecycle threats, dryland desertification trends, and remote grids.
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        )}

        {/* Diagnostics & Biometric Atlas Grid */}
        {mainTab === 'auditor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
          
          {/* ================= COLUMN 1: QUESTIONNAIRE (lg:col-span-6) ================= */}
          <section className="lg:col-span-6 flex flex-col gap-6" id="habits-questionnaire-card">
          <div className="bg-slate-950 rounded-2xl border border-slate-800/80 p-5 flex flex-col flex-1 shadow-lg relative overflow-hidden">
            
            {/* Top Info Header */}
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3 h-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <h2 className="text-sm font-bold tracking-wider uppercase text-slate-300 font-mono">
                  Exposure Input Center
                </h2>
              </div>
              
              {mode === 'panjgur' ? (
                <div className="flex items-center gap-1.5 text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 font-mono">
                  <Lock className="h-3 w-3" />
                  Locked (Case Study)
                </div>
              ) : (
                <button 
                  onClick={inputTab === 'lifestyle' ? handleReset : clearCurrentDay}
                  className="text-[11px] font-mono text-slate-400 hover:text-teal-450 flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded border border-slate-700/80 transition-colors cursor-pointer"
                  title={inputTab === 'lifestyle' ? "Reset questionnaire to default blank state" : "Reset daily trackers to default zero"}
                >
                  <RotateCcw className="h-3 w-3" />
                  {inputTab === 'lifestyle' ? 'Reset Sliders' : 'Clear Counters'}
                </button>
              )}
            </div>

            {/* Clean, modern sub-navigation buttons */}
            <div className="grid grid-cols-2 gap-2 bg-slate-900/40 p-1.5 rounded-xl border border-slate-800/80 mb-5 relative z-10">
              <button
                onClick={() => setInputTab('daily')}
                className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all duration-300 cursor-pointer ${
                  inputTab === 'daily'
                    ? 'bg-gradient-to-r from-teal-500/15 via-sky-500/10 to-sky-500/5 border border-teal-500/30 text-teal-300 shadow-md font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent'
                }`}
              >
                <Calendar className="h-4 w-4" />
                Immediate Daily Tracker
              </button>
              <button
                onClick={() => setInputTab('lifestyle')}
                className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold rounded-lg transition-all duration-300 cursor-pointer ${
                  inputTab === 'lifestyle'
                    ? 'bg-gradient-to-r from-teal-500/15 via-sky-500/10 to-sky-500/5 border border-teal-500/30 text-teal-300 shadow-md font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent'
                }`}
              >
                <Compass className="h-4 w-4" />
                Long-Term Lifestyle Auditor
              </button>
            </div>

            {/* If in Panjgur mode, show researchers notes with authentic local background */}
            {mode === 'panjgur' && (
              <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-4 mb-5 text-xs text-amber-100/90 leading-relaxed font-sans relative overflow-hidden transition-all duration-300 animate-slide-up">
                <div className="absolute top-0 right-0 p-1 opacity-10">
                  <BookOpen className="h-16 w-16 text-amber-400" />
                </div>
                <div className="flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-bold text-amber-300 mb-1 font-display">Balochistan Research Context (District Panjgur)</h5>
                    <p className="mb-2">
                      In dry, inland south-western Pakistan, extreme summer heat (45°C+) merges with a lack of municipal landfills. This results in critical local scenarios researched in District Panjgur:
                    </p>
                    <ul className="space-y-1 list-disc pl-4 text-amber-200/80 font-mono text-[10px]">
                      <li>Continuous open combustion of domestic plastics and trash right beside homes.</li>
                      <li>Transport of superheated traditional greasy tea (Dhaba carry) in low-grade hanging nylon packets.</li>
                      <li>Sourcing hot local Sajji, Nan, or soft Halwabegwrapped tightly in recycled blue polyethylene bags.</li>
                      <li>High-intensity solar UV breaking down structural polyethylene water storage tanks over brief seasons.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Immediate Daily Tracker (click counters, risk meters, progression logs) */}
            {inputTab === 'daily' && (
              <div className="flex-1 flex flex-col justify-between space-y-5 animate-fade-in">
                
                {/* 1. Counter grid */}
                <div>
                  <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                    <ShoppingBag className="h-4 w-4 text-teal-400" />
                    1. Direct Log Counters (Today's Habits)
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    
                    {/* Hot Liquids Counter */}
                    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800/85 p-2.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg border border-rose-500/20">
                          <Flame className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-200 block leading-none">Hot Liquids / Tea</span>
                          <span className="text-[9px] text-slate-300 block font-mono">Boiling tea or curry in poly</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDailyHotTeaBags(prev => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-mono font-bold text-slate-100">{dailyHotTeaBags}</span>
                        <button 
                          onClick={() => setDailyHotTeaBags(prev => prev + 1)}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Degraded Plastics Counter */}
                    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800/85 p-2.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/20">
                          <Lock className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-200 block leading-none">Degraded PVC Storage</span>
                          <span className="text-[9px] text-slate-300 block font-mono">Fatty oils, dates in hot plastic</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDailyStorageContainers(prev => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-mono font-bold text-slate-100">{dailyStorageContainers}</span>
                        <button 
                          onClick={() => setDailyStorageContainers(prev => prev + 1)}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Burned Plastic Waste Counter */}
                    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800/85 p-2.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                          <Trash2 className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-200 block leading-none">Burned Plastic Waste</span>
                          <span className="text-[9px] text-slate-300 block font-mono">Open garbage fire smoke inhaled</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDailyTrashBurns(prev => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-mono font-bold text-slate-100">{dailyTrashBurns}</span>
                        <button 
                          onClick={() => setDailyTrashBurns(prev => prev + 1)}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Water Bottles Counter */}
                    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800/85 p-2.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-sky-500/10 text-sky-400 rounded-lg border border-sky-500/20">
                          <Waves className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-200 block leading-none">Plastic Bottle Refills</span>
                          <span className="text-[9px] text-slate-300 block font-mono">Sourced from sun-baked PET</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDailyBottles(prev => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-mono font-bold text-slate-100">{dailyBottles}</span>
                        <button 
                          onClick={() => setDailyBottles(prev => prev + 1)}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Bags & Packaging Counter */}
                    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800/85 p-2.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-orange-500/10 text-orange-400 rounded-lg border border-orange-500/20">
                          <ShoppingBag className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-200 block leading-none">Bags & Snack Wrappers</span>
                          <span className="text-[9px] text-slate-300 block font-mono">Single-use polythene carrier/chips</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDailyChipsWraps(prev => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-mono font-bold text-slate-100">{dailyChipsWraps}</span>
                        <button 
                          onClick={() => setDailyChipsWraps(prev => prev + 1)}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Pouched Dry Ingredients Counter */}
                    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800/85 p-2.5 rounded-xl">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-teal-500/10 text-teal-400 rounded-lg border border-teal-500/20">
                          <Sparkles className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-200 block leading-none">Pouched Dry Spices/Salt</span>
                          <span className="text-[9px] text-slate-300 block font-mono">Salt or fine herbs in storage films</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setDailyPouchedSeasonings(prev => Math.max(0, prev - 1))}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-4 text-center text-xs font-mono font-bold text-slate-100">{dailyPouchedSeasonings}</span>
                        <button 
                          onClick={() => setDailyPouchedSeasonings(prev => prev + 1)}
                          className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-xs cursor-pointer active:scale-95 transition-all"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* 2. Medical & Ecological Risk progress indicators */}
                <div className="bg-slate-900/20 p-4 rounded-2xl border border-slate-800/80 space-y-3.5">
                  <h4 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-800/50 pb-1.5">
                    <HeartPulse className="h-4 w-4 text-rose-450 animate-pulse" />
                    2. Dynamic Toxic-Load Indexes
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Medical Risk progress */}
                    <div>
                      <div className="flex justify-between items-center mb-1 text-[10px] font-mono">
                        <span className="text-slate-400">Medical Absorption load</span>
                        <span className={`font-bold ${dailyMedicalRisk > 75 ? 'text-rose-450' : dailyMedicalRisk > 40 ? 'text-amber-400' : 'text-teal-400'}`}>
                          {dailyMedicalRisk > 75 ? 'Toxic Level' : dailyMedicalRisk > 40 ? 'Moderate Absorption' : 'Low Bio-Load'}
                        </span>
                      </div>
                      <div className="h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-[1px] relative">
                        <div 
                          className={`h-full rounded-full transition-all duration-300 ${
                            dailyMedicalRisk > 75 ? 'bg-gradient-to-r from-orange-400 to-rose-500' : dailyMedicalRisk > 40 ? 'bg-amber-500' : 'bg-teal-400'
                          }`}
                          style={{ width: `${dailyMedicalRisk}%` }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-mono font-bold text-white leading-none">
                          {dailyMedicalRisk}% RISK EXP
                        </span>
                      </div>
                    </div>

                    {/* Ecological Risk progress */}
                    <div>
                      <div className="flex justify-between items-center mb-1 text-[10px] font-mono">
                        <span className="text-slate-400">Environmental Burden index</span>
                        <span className={`font-bold ${dailyEcologicalRisk > 75 ? 'text-rose-400' : dailyEcologicalRisk > 40 ? 'text-amber-450' : 'text-emerald-400'}`}>
                          {dailyEcologicalRisk > 75 ? 'Severe Impact' : dailyEcologicalRisk > 40 ? 'Heavy Footprint' : 'Eco Balanced'}
                        </span>
                      </div>
                      <div className="h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-[1px] relative">
                        <div 
                          className={`h-full rounded-full transition-all duration-300 ${
                            dailyEcologicalRisk > 75 ? 'bg-gradient-to-r from-orange-400 to-rose-500' : dailyEcologicalRisk > 40 ? 'bg-amber-500' : 'bg-emerald-400'
                          }`}
                          style={{ width: `${dailyEcologicalRisk}%` }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-mono font-bold text-white leading-none">
                          {dailyEcologicalRisk}% DISCHARGE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Action Buttons & Saved logs container */}
                <div className="space-y-3">
                  <div className="p-2.5 rounded-xl bg-sky-950/20 border border-sky-500/25 text-[10px] leading-relaxed text-slate-350">
                    <span className="font-bold text-sky-400 font-mono uppercase tracking-wider block mb-0.5">
                      Progression Feedback Analysis
                    </span>
                    {(() => {
                      const yesterdayLog = dailyLogs.find(log => !log.date.includes('(Today)'));
                      if (yesterdayLog) {
                        const diff = yesterdayLog.totalCount - dailyTotalCount;
                        if (diff > 0) {
                          const percent = Math.round((diff / yesterdayLog.totalCount) * 100);
                          return (
                            <span className="text-emerald-400 font-medium">
                              ✓ Progress Detected! Your plastic usage today ({dailyTotalCount} items) is <span className="font-bold underline">{diff} items lower</span> than your yesterday baseline. This is a <span className="font-bold">{percent}% decrease</span> in toxic biological exposure pathways!
                            </span>
                          );
                        } else if (diff < 0) {
                          return (
                            <span className="text-amber-400 font-medium">
                              ⚠ Higher exposure threat: Your plastic count ({dailyTotalCount}) has elevated by <span className="font-bold">{Math.abs(diff)} items</span> than past days. Adopt traditional woven galeems or clay matkas!
                            </span>
                          );
                        } else {
                          return "✦ Your daily plastic usage matches yesterday's exact load level. Try skipping one PET bottle or single-use bag today to shift your progress curve green!";
                        }
                      }
                      return "No historical comparative logs present. Hit 'Save Today's Progress Logs' below to baseline your counts.";
                    })()}
                  </div>

                  <button 
                    onClick={logCurrentDay}
                    className="w-full py-2.5 px-3 text-xs font-bold text-slate-950 bg-gradient-to-r from-teal-400 to-sky-400 hover:from-teal-300 hover:to-sky-300 rounded-xl shadow-md hover:shadow-teal-500/15 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1.5 font-sans"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Save Today's Progress Logs
                  </button>

                  {/* Daily Log History inside Exposure Input Center */}
                  {dailyLogs.length > 0 && (
                    <div className="mt-3 bg-slate-900/10 p-2.5 rounded-xl border border-slate-800/40">
                      <span className="text-[9px] font-mono text-slate-500 uppercase block font-bold tracking-wider mb-2">
                        Saved Ingestion History Tracker Logs
                      </span>
                      <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                        {dailyLogs.map((log, index) => (
                          <div key={index} className="p-2 rounded bg-slate-950/50 border border-slate-900 flex justify-between items-center text-[10px] font-mono">
                            <div>
                              <span className="text-slate-355 font-bold block">{log.date}</span>
                              <span className="text-[9px] text-slate-500 block italic leading-none mt-0.5">
                                {log.bottles} Bott, {log.wraps} Wrap, {log.teaBags} Tea, {log.burns} Burn, {log.containers} Cont, {log.pouches} Pouch
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="font-semibold text-slate-300 block">{log.totalCount} items</span>
                              <span className="text-[8px] block text-slate-500 font-bold">{log.medicalRisk}% Med / {log.ecologicalRisk}% Env</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB CONTENT: Long-Term Lifestyle Auditor (1-10 range sliders, snapshots list) */}
            {inputTab === 'lifestyle' && (
              <div className="flex-1 flex flex-col justify-between space-y-5 animate-fade-in">
                
                <div className="space-y-5 select-none">
                  
                  {/* Question 1 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">01.</span>
                        <span>PP Food Heating Frequency</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">Thermal Plasticizer Migration</p>
                            Heating food in rigid polypropylene (PP) accelerates kinetic energy and polymer hydrolysis, causing microplastics and endocrine-disrupting chemicals (EDCs) to leach directly into warm meals.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.ppHeating}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.ppHeating}
                      onChange={(e) => handleSliderChange('ppHeating', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Heating meals or packing boiling gravies in rigid PP containers or plastic wrap.
                    </p>
                  </div>

                  {/* Question 2 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">02.</span>
                        <span>Chai/Hot Liquids in Thin Plastics</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">High-Temp LDPE Leaching</p>
                            Pouring boiling liquids (&gt;80°C) into thin Low-Density Polyethylene (LDPE) bags triggers rapid thermal degradation, releasing antimony catalysts and toxic oligomers into hot beverages.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.hotLiquids}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.hotLiquids}
                      onChange={(e) => handleSliderChange('hotLiquids', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Transporting boiling local chai or hot soups in transparent LDPE hanging bags.
                    </p>
                  </div>

                  {/* Question 3 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">03.</span>
                        <span>Trash/Plastic Burning Proximity</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">Dioxin &amp; Furan Inhalation</p>
                            Open-air combustion of municipal plastics and nylon wrappers emits highly toxic polychlorinated dibenzo-p-dioxins (PCDDs), volatile organic compounds (VOCs), and carcinogenic particulate matter.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.trashBurning}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.trashBurning}
                      onChange={(e) => handleSliderChange('trashBurning', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Proximity/frequency of open burning of nylon wrappers, packaging, and sorting debris near home.
                    </p>
                  </div>

                  {/* Question 4 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">04.</span>
                        <span>Plastic Storage Degradation</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">Long-Term Chemical Leaching</p>
                            Prolonged contact between food acids/oils and recycled colored plastics promotes continuous diffusion of phthalates, heavy metal colorants, and unreacted monomers into stored rations.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.plasticStorage}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.plasticStorage}
                      onChange={(e) => handleSliderChange('plasticStorage', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Storing food items long-term inside recycled, cheap colored plastic containers or barrels.
                    </p>
                  </div>

                  {/* Question 5 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">05.</span>
                        <span>Sun-Exposed Water Containers Usage</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">UV &amp; Photo-Oxidative Breakdown</p>
                            Solar UV radiation and high ambient heat break down polyethylene terephthalate (PET) ester bonds, causing estrogenic compounds and antimony catalysts to leach into drinking water.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.sunBottles}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.sunBottles}
                      onChange={(e) => handleSliderChange('sunBottles', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Drinking water sourced from PET bottles or plastic drums baked under direct strong sunlight and high heat.
                    </p>
                  </div>

                  {/* Question 6 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">06.</span>
                        <span>Synthetic Textile Inhalation (Dust)</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">Airborne Microfiber Shedding</p>
                            Friction from polyester fleece, nylon carpets, and synthetic blankets sheds respirable microplastic fibers (&lt;5µm) carrying flame retardants directly into deep lung alveolar tissue.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.syntheticFibers}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.syntheticFibers}
                      onChange={(e) => handleSliderChange('syntheticFibers', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Exposure to fuzzy blankets, polyester fleece wear, and nylon carpets releasing synthetic dust.
                    </p>
                  </div>

                  {/* Question 7 */}
                  <div className="group relative hover:z-50 transition-all">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 group-hover:text-teal-300 transition-colors">
                        <span className="text-[10px] font-mono text-slate-500">07.</span>
                        <span>Packaged Ingredients Ingestion</span>
                        <div className="relative group/tooltip inline-flex items-center ml-0.5">
                          <Info className="h-3.5 w-3.5 text-slate-500 group-hover/tooltip:text-teal-400 transition-colors cursor-help" />
                          <div className="absolute left-0 bottom-full mb-2 hidden group-hover/tooltip:block w-64 p-2.5 bg-slate-900 text-slate-200 text-[11px] leading-relaxed rounded-xl border border-slate-700 shadow-2xl z-50 pointer-events-none normal-case font-sans font-normal animate-fade-in">
                            <p className="font-bold text-teal-300 mb-1 font-mono text-[10px] tracking-wider uppercase">Trophic Abrasion Contamination</p>
                            Mechanical abrasion inside cheap plastic packaging leaches micro-fragments and phthalate plasticizers into fine-grained staples like table salt, spices, and dried fruits.
                          </div>
                        </div>
                      </label>
                      <span className={`text-xs font-mono font-bold ${mode === 'panjgur' ? 'text-amber-400' : 'text-teal-400'}`}>
                        {metrics.packagedFoodIngestion}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      disabled={mode === 'panjgur'}
                      value={metrics.packagedFoodIngestion}
                      onChange={(e) => handleSliderChange('packagedFoodIngestion', parseInt(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-75"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                      Consuming fine ingredients like table salts or dry dates stored or packaged inside cheap plastic pouches.
                    </p>
                  </div>

                </div>

                {/* Bottom Section: Save Report Log */}
                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <button
                    onClick={handleSaveAudit}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold tracking-wider font-mono bg-slate-900 hover:bg-slate-850 text-teal-300 hover:text-teal-200 border border-teal-500/25 hover:border-teal-500/45 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-teal-500/5 active:scale-98"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Snapshot Daily Log Report
                  </button>
                  
                  {savedAudits.length > 0 && (
                    <div className="mt-4 animate-fade-in">
                      <p className="text-[10px] text-slate-400 mb-2 uppercase font-mono tracking-wider font-bold">
                        Logged Snapshots ({savedAudits.length})
                      </p>
                      <div className="space-y-1.5">
                        {savedAudits.map((audit, i) => (
                          <div key={i} className="flex justify-between items-center text-[10px] font-mono bg-slate-950/90 border border-slate-800/60 p-1.5 rounded-lg">
                            <span className="text-slate-400">{audit.date} — {audit.mode}</span>
                            <span className={`font-bold ${getRiskTier(audit.score).color}`}>
                              Score: {audit.score}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        </section>

        {/* ================= COLUMN 3: CLINICAL DIAGNOSIS & REVIEWS (lg:col-span-6) ================= */}
        <section className="lg:col-span-6 flex flex-col gap-6" id="scoring-remedy-card">
          
          {/* Dynamic Score Panel */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800/80 p-5 shadow-lg relative overflow-hidden animate-fade-in">
            
            {/* Minimal ambient background grid for score */}
            <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
              <Sparkles className="h-28 w-28 text-slate-100" />
            </div>

            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
              Exposure Index Score
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-900 border border-slate-800 text-slate-400">
                Weighted index
              </span>
            </h3>

            {/* Radial-styled Gauge Header layout */}
            <div className="flex items-center gap-5 my-2">
              <div className="w-20 h-20 rounded-full border-4 border-slate-800 flex items-center justify-center relative flex-shrink-0" style={{ borderColor: `${risk.hex}22`, borderTopColor: risk.hex }}>
                <span className="text-2xl font-black font-mono tracking-tight text-slate-100">
                  {score}%
                </span>
              </div>
              <div>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${risk.bg} ${risk.color} ${risk.border}`}>
                  {risk.label}
                </span>
                <p className="text-xs text-slate-300 mt-1.5 font-sans leading-relaxed">
                  {risk.desc}
                </p>
              </div>
            </div>

            {/* Visual multi-segment bar */}
            <div className="mt-4">
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mb-1">
                <span>Safe</span>
                <span>Moderate</span>
                <span>Severe</span>
                <span>Critical</span>
              </div>
              {/* Segments gradient */}
              <div className="h-2 w-full bg-slate-900 rounded-lg overflow-hidden flex gap-0.5 p-0.5 border border-slate-800">
                <div className={`h-full rounded-l transition-all duration-300 ${score <= 25 ? 'bg-emerald-500' : 'bg-slate-800'}`} style={{ width: '25%' }} />
                <div className={`h-full transition-all duration-300 ${score > 25 && score <= 50 ? 'bg-amber-400' : score > 50 ? 'bg-amber-500/40' : 'bg-slate-800'}`} style={{ width: '25%' }} />
                <div className={`h-full transition-all duration-300 ${score > 50 && score <= 75 ? 'bg-orange-500' : score > 75 ? 'bg-orange-500/40' : 'bg-slate-800'}`} style={{ width: '25%' }} />
                <div className={`h-full rounded-r transition-all duration-300 ${score > 75 ? 'bg-pink-500 animate-pulse' : 'bg-slate-800'}`} style={{ width: '25%' }} />
              </div>
            </div>

            {/* Share & Impact Advocacy Link */}
            <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-col gap-3" id="advocacy-sharing-portal">
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 justify-between">
                  <span className="flex items-center gap-1.5 text-teal-400">
                    <Share2 className="h-3.5 w-3.5" />
                    Share Report & Advocacy
                  </span>
                  <span className="text-[9px] font-mono font-normal bg-teal-500/10 text-teal-300 px-1.5 py-0.5 rounded border border-teal-500/20">
                    Live Dynamic Pre-fill
                  </span>
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                  Generate a pre-filled link featuring your exact risk parameters, calculated <strong className="text-teal-300 font-bold">{score}% exposure score</strong> ({risk.label}), and targeted mitigation actions. Interacting with the sliders above updates this link in real time!
                </p>
              </div>

              {/* Shareable Link Input & Copy Action */}
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  readOnly
                  value={(() => {
                    if (typeof window === 'undefined') return '';
                    const base = window.location.origin + window.location.pathname;
                    const params = new URLSearchParams();
                    params.set('mode', mode);
                    
                    // sliders
                    params.set('ppHeating', metrics.ppHeating.toString());
                    params.set('hotLiquids', metrics.hotLiquids.toString());
                    params.set('trashBurning', metrics.trashBurning.toString());
                    params.set('plasticStorage', metrics.plasticStorage.toString());
                    params.set('sunBottles', metrics.sunBottles.toString());
                    params.set('syntheticFibers', metrics.syntheticFibers.toString());
                    params.set('packagedFoodIngestion', metrics.packagedFoodIngestion.toString());
                    
                    // trackers
                    params.set('dailyBottles', dailyBottles.toString());
                    params.set('dailyChipsWraps', dailyChipsWraps.toString());
                    params.set('dailyHotTeaBags', dailyHotTeaBags.toString());
                    params.set('dailyTrashBurns', dailyTrashBurns.toString());
                    params.set('dailyStorageContainers', dailyStorageContainers.toString());
                    params.set('dailyPouchedSeasonings', dailyPouchedSeasonings.toString());

                    return `${base}?${params.toString()}`;
                  })()}
                  className="flex-1 bg-slate-900 border border-slate-800/80 rounded-xl px-2.5 py-2 text-[10px] font-mono text-slate-400 select-all focus:outline-none focus:border-teal-500/40"
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                />
                <button
                  onClick={() => {
                    const url = (() => {
                      const base = window.location.origin + window.location.pathname;
                      const params = new URLSearchParams();
                      params.set('mode', mode);
                      params.set('ppHeating', metrics.ppHeating.toString());
                      params.set('hotLiquids', metrics.hotLiquids.toString());
                      params.set('trashBurning', metrics.trashBurning.toString());
                      params.set('plasticStorage', metrics.plasticStorage.toString());
                      params.set('sunBottles', metrics.sunBottles.toString());
                      params.set('syntheticFibers', metrics.syntheticFibers.toString());
                      params.set('packagedFoodIngestion', metrics.packagedFoodIngestion.toString());
                      params.set('dailyBottles', dailyBottles.toString());
                      params.set('dailyChipsWraps', dailyChipsWraps.toString());
                      params.set('dailyHotTeaBags', dailyHotTeaBags.toString());
                      params.set('dailyTrashBurns', dailyTrashBurns.toString());
                      params.set('dailyStorageContainers', dailyStorageContainers.toString());
                      params.set('dailyPouchedSeasonings', dailyPouchedSeasonings.toString());
                      return `${base}?${params.toString()}`;
                    })();
                    navigator.clipboard.writeText(url);
                    setCopied(true);
                    setAuditBanner("Shareable advocacy link successfully copied!");
                    setTimeout(() => {
                      setCopied(false);
                      setAuditBanner(null);
                    }, 3000);
                  }}
                  className={`px-3 py-2 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer flex-shrink-0 font-bold transition-all ${
                    copied
                      ? 'bg-emerald-900/20 border-emerald-500/40 text-emerald-300 shadow-[0_2px_10px_rgba(16,185,129,0.1)]'
                      : 'bg-slate-900 border-slate-800 text-teal-300 hover:text-teal-200 hover:border-slate-700 hover:bg-slate-850/80'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>

              {/* Direct Social Media Sharing Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 mt-1">
                <a
                  href={(() => {
                    const url = (() => {
                      if (typeof window === 'undefined') return '';
                      const base = window.location.origin + window.location.pathname;
                      const params = new URLSearchParams();
                      params.set('mode', mode);
                      params.set('ppHeating', metrics.ppHeating.toString());
                      params.set('hotLiquids', metrics.hotLiquids.toString());
                      params.set('trashBurning', metrics.trashBurning.toString());
                      params.set('plasticStorage', metrics.plasticStorage.toString());
                      params.set('sunBottles', metrics.sunBottles.toString());
                      params.set('syntheticFibers', metrics.syntheticFibers.toString());
                      params.set('packagedFoodIngestion', metrics.packagedFoodIngestion.toString());
                      params.set('dailyBottles', dailyBottles.toString());
                      params.set('dailyChipsWraps', dailyChipsWraps.toString());
                      params.set('dailyHotTeaBags', dailyHotTeaBags.toString());
                      params.set('dailyTrashBurns', dailyTrashBurns.toString());
                      params.set('dailyStorageContainers', dailyStorageContainers.toString());
                      params.set('dailyPouchedSeasonings', dailyPouchedSeasonings.toString());
                      return `${base}?${params.toString()}`;
                    })();
                    
                    const text = `My synthetic microplastic ingress score on EcoMinds is ${score}% (${risk.label}) in ${mode === 'panjgur' ? 'Panjgur region' : 'Global Custom assessment'}. Avoid plasticizer health risks! Check your rate and see localized mitigations:`;
                    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
                  })()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1.5 px-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/15 border border-sky-500/25 hover:border-sky-500/40 text-sky-400 text-[10px] font-semibold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
                >
                  <Twitter className="h-3.5 w-3.5 fill-current" />
                  X / Twitter
                </a>
                <a
                  href={(() => {
                    const url = (() => {
                      if (typeof window === 'undefined') return '';
                      const base = window.location.origin + window.location.pathname;
                      const params = new URLSearchParams();
                      params.set('mode', mode);
                      params.set('ppHeating', metrics.ppHeating.toString());
                      params.set('hotLiquids', metrics.hotLiquids.toString());
                      params.set('trashBurning', metrics.trashBurning.toString());
                      params.set('plasticStorage', metrics.plasticStorage.toString());
                      params.set('sunBottles', metrics.sunBottles.toString());
                      params.set('syntheticFibers', metrics.syntheticFibers.toString());
                      params.set('packagedFoodIngestion', metrics.packagedFoodIngestion.toString());
                      params.set('dailyBottles', dailyBottles.toString());
                      params.set('dailyChipsWraps', dailyChipsWraps.toString());
                      params.set('dailyHotTeaBags', dailyHotTeaBags.toString());
                      params.set('dailyTrashBurns', dailyTrashBurns.toString());
                      params.set('dailyStorageContainers', dailyStorageContainers.toString());
                      params.set('dailyPouchedSeasonings', dailyPouchedSeasonings.toString());
                      return `${base}?${params.toString()}`;
                    })();
                    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                  })()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1.5 px-3 rounded-xl bg-blue-600/10 hover:bg-blue-600/15 border border-blue-600/25 hover:border-blue-600/40 text-blue-400 text-[10px] font-semibold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  Facebook
                </a>
              </div>
            </div>

          </div>

          {/* Action Tabs section for Details */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800/80 p-5 flex flex-col flex-1 shadow-lg">
            
            {/* Tabs Selector */}
            <div className="flex border-b border-slate-800 mb-4 p-0.5 bg-slate-950 rounded-xl">
              <button
                onClick={() => setActiveTab('diagnosis')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'diagnosis'
                    ? 'bg-slate-900 text-slate-100 border border-slate-800/80 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Diagnostic Risks - {activeOrgan.name.split(' ')[0]}
              </button>
              <button
                onClick={() => setActiveTab('mitigation')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'mitigation'
                    ? 'bg-slate-900 text-slate-100 border border-slate-800/80 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Low-Cost Mitigation ({MITIGATION_ALTERNATIVES.length})
              </button>
            </div>

            {/* Tab 1 Content: Diagnostic Info for Selected Organ */}
            {activeTab === 'diagnosis' && (
              <div className="flex-1 flex flex-col justify-between space-y-4 animate-fade-in">
                <div>
                  {/* Styled Mini Organ Selector Pills */}
                  <div className="mb-4 bg-slate-900/40 p-3 rounded-xl border border-slate-800/60 shadow-inner">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-2 font-bold select-none">
                      Select Anatomical Target System:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ORGAN_RISKS.map(organ => {
                        const isSelected = selectedOrganId === organ.id;
                        return (
                          <button
                            key={organ.id}
                            onClick={() => setSelectedOrganId(organ.id)}
                            className={`px-2 py-0.5 text-[10px] font-mono rounded-md border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-sky-500/15 border-sky-500/40 text-sky-400 font-semibold'
                                : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {organ.name.split(' ')[0]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-1 rounded bg-sky-500/10 border border-sky-500/20 text-sky-400">
                      <Activity className="h-4 w-4" />
                    </span>
                    <h4 className="text-sm font-bold text-slate-100 font-display">
                      {activeOrgan.name} Target Analysis
                    </h4>
                  </div>
                  
                  {/* Human exposure path details */}
                  <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800/80 mb-3 text-xs leading-relaxed">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider font-bold mb-1">
                      Infiltration Pathway
                    </span>
                    <p className="text-slate-200 font-sans">
                      {activeOrgan.exposurePath}
                    </p>
                  </div>

                  {/* Cellular/Physiological mechanism */}
                  <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800/80 mb-3 text-xs leading-relaxed">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider font-bold mb-1">
                      Biochemical Mechanism
                    </span>
                    <p className="text-slate-200 font-sans italic">
                      " {activeOrgan.mechanism} "
                    </p>
                  </div>

                  {/* Associated Medical Hazard Risks checkboxes list */}
                  <div className="space-y-2 mt-4">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider font-bold mb-1">
                      Clinically Tracked Adverse Effects
                    </span>
                    {activeOrgan.risks.map((riskItem, index) => (
                      <div key={index} className="flex gap-2 text-xs text-slate-300">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-500/80 flex-shrink-0 mt-0.5" />
                        <span>{riskItem}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Literature Reference Citation */}
                <div className="pt-3 border-t border-slate-900 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    Peer-Reviewed Study:
                  </span>
                  <span className="text-sky-400 text-right font-semibold italic">{activeOrgan.reference}</span>
                </div>
              </div>
            )}

            {/* Tab 2 Content: Rural Mitigation Alternatives */}
            {activeTab === 'mitigation' && (
              <div className="flex-1 flex flex-col justify-between space-y-4 animate-fade-in max-h-[420px] overflow-y-auto pr-1">
                <div>
                  <h4 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase mb-3 flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-emerald-400" />
                    Low-Cost Rural Mitigation Matrix
                  </h4>

                  <div className="space-y-4">
                    {MITIGATION_ALTERNATIVES.map((item) => {
                      // Dynamically flag mitigation if specific question slider is active!
                      let isUrgent = false;
                      if (item.id === 'food_wrap' && metrics.ppHeating > 3) isUrgent = true;
                      if (item.id === 'hot_tea' && metrics.hotLiquids > 3) isUrgent = true;
                      if (item.id === 'waste_management' && metrics.trashBurning > 3) isUrgent = true;
                      if (item.id === 'water_containers' && metrics.sunBottles > 3) isUrgent = true;
                      if (item.id === 'tableware' && metrics.plasticStorage > 3) isUrgent = true;
                      if (item.id === 'synthetic_fibers' && metrics.syntheticFibers > 3) isUrgent = true;
                      if (item.id === 'packaged_food' && metrics.packagedFoodIngestion > 3) isUrgent = true;

                      return (
                        <div 
                          key={item.id} 
                          className={`rounded-xl p-3 border transition-all ${
                            isUrgent 
                              ? 'bg-amber-950/10 border-amber-500/30' 
                              : 'bg-slate-900/40 border-slate-800/60'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-1 pb-1.5 border-b border-slate-800/50 mb-2">
                            <span className="text-xs font-bold text-slate-200">
                              {item.title}
                            </span>
                            {isUrgent && (
                              <span className="text-[9px] font-mono bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/20 animate-pulse font-bold">
                                Urgent Fix
                              </span>
                            )}
                          </div>

                          <div className="space-y-2 text-[10px] leading-normal">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-slate-400">
                              <span><strong className="text-rose-400">Hazard:</strong> {item.dangerTarget}</span>
                            </div>
                            
                            <div className="p-1.5 bg-emerald-950/20 border border-emerald-500/15 rounded text-emerald-300">
                              <strong className="text-emerald-400">Mitigation:</strong> {item.safeAlternative}
                            </div>
                            
                            <p className="text-slate-300 italic text-[10px]">
                              {item.description}
                            </p>

                            <div className="pt-1 flex items-center justify-between text-[9px] text-slate-500 font-mono">
                              <span>Cost Rate: <strong className="text-slate-300">{item.costRating}</strong></span>
                              <span>Availability: <strong className="text-teal-400">{item.localAvailability}</strong></span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-900 text-[10px] text-center text-slate-400 font-sans">
                  Rural strategies developed with direct consideration for lack of city plastic collections grids.
                </div>
              </div>
            )}

            {/* ================= DATA VISUALIZATION: HISTORICAL EXP REPORT SNAPSHOTS LINE CHART ================= */}
            <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col gap-3.5">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingDown className="h-4 w-4 text-sky-400" />
                    Exposure Progression Timeline
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                    Long-term trace trajectory of your logged clinical exposure indexes (%)
                  </p>
                </div>
                
                {/* Visual indicator category keys */}
                <div className="flex items-center gap-2.5 text-[9px] font-mono text-slate-400">
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full" />
                    <span>Safe</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 bg-amber-400 rounded-full" />
                    <span>Mod</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 bg-rose-500 rounded-full" />
                    <span>Sev</span>
                  </div>
                </div>
              </div>

              {savedAudits.length === 0 ? (
                <div className="bg-slate-900/15 border border-dashed border-slate-800/80 rounded-xl p-6 text-center text-xs text-slate-400 font-sans">
                  No snapshot logs recorded yet. Snapshot current parameters using the action tool above to calibrate your chronological exposure line over time.
                </div>
              ) : (
                <div className="bg-slate-900/20 border border-slate-800/60 rounded-xl p-3 shadow-inner relative">
                  {/* Dynamic inline SVG Line + Area Chart */}
                  <svg viewBox="0 0 500 170" className="w-full h-auto overflow-visible" role="img" aria-label="Line chart depicting microplastic exposure scores over time">
                    {/* Glowing Area Fill & Stroke Gradients */}
                    <defs>
                      <linearGradient id="chartAreaGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="chartLineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#2dd4bf" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal grid guide lines at standard tiers */}
                    {[0, 25, 50, 75, 100].map((tick) => {
                      const paddingLeft = 40;
                      const paddingRight = 20;
                      const paddingTop = 20;
                      const paddingBottom = 30;
                      const plotHeight = 170 - paddingTop - paddingBottom;
                      const tickY = paddingTop + (plotHeight - (tick / 100) * plotHeight);
                      return (
                        <g key={tick} className="opacity-15">
                          <line 
                            x1={paddingLeft} 
                            y1={tickY} 
                            x2={500 - paddingRight} 
                            y2={tickY} 
                            stroke="#ffffff" 
                            strokeDasharray="4,4" 
                            strokeWidth="0.75" 
                          />
                          <text 
                            x={paddingLeft - 8} 
                            y={tickY + 3} 
                            textAnchor="end" 
                            className="text-[8px] font-mono fill-slate-400 font-semibold"
                          >
                            {tick}%
                          </text>
                        </g>
                      );
                    })}

                    {/* Math engine generating line path points based on real state */}
                    {(() => {
                      const paddingLeft = 40;
                      const paddingRight = 25;
                      const paddingTop = 20;
                      const paddingBottom = 30;
                      
                      const plotWidth = 500 - paddingLeft - paddingRight;
                      const plotHeight = 170 - paddingTop - paddingBottom;

                      const chartData = [...savedAudits].reverse();
                      const nodes = chartData.map((item, idx) => {
                        const step = chartData.length === 1 ? plotWidth / 2 : plotWidth / (chartData.length - 1);
                        const nodeX = paddingLeft + (idx * step);
                        const nodeY = paddingTop + (plotHeight - (item.score / 100) * plotHeight);
                        return { x: nodeX, y: nodeY, ...item };
                      });

                      // Construct single fluid line string
                      const linePathD = nodes.length === 1
                        ? `M ${nodes[0].x - 15} ${nodes[0].y} L ${nodes[0].x + 15} ${nodes[0].y}`
                        : nodes.map((node, i) => `${i === 0 ? 'M' : 'L'} ${node.x} ${node.y}`).join(' ');

                      const areaPathD = nodes.length === 1
                        ? `M ${nodes[0].x - 15} ${nodes[0].y} L ${nodes[0].x + 15} ${nodes[0].y} L ${nodes[0].x + 15} ${170 - paddingBottom} L ${nodes[0].x - 15} ${170 - paddingBottom} Z`
                        : `${linePathD} L ${nodes[nodes.length - 1].x} ${170 - paddingBottom} L ${nodes[0].x} ${170 - paddingBottom} Z`;

                      return (
                        <g>
                          {/* Ambient glow mesh under the trajectory line */}
                          <path d={areaPathD} fill="url(#chartAreaGlow)" />

                          {/* Primary trajectory high-contrast trace line */}
                          <path 
                            d={linePathD} 
                            fill="none" 
                            stroke="url(#chartLineGrad)" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                          />

                          {/* Node highlights */}
                          {nodes.map((node, i) => {
                            const pointColor = node.score > 75 
                              ? '#f43f5e' 
                              : node.score > 50 
                                ? '#fbbf24' 
                                : '#10b981';

                            return (
                              <g key={i} className="group/node">
                                {/* Interactive ripple cursor ring */}
                                <circle 
                                  cx={node.x} 
                                  cy={node.y} 
                                  r="9" 
                                  fill={pointColor} 
                                  opacity="0" 
                                  className="hover:opacity-10 transition-all duration-200 cursor-pointer" 
                                />

                                {/* Pinpoint Core */}
                                <circle 
                                  cx={node.x} 
                                  cy={node.y} 
                                  r="4" 
                                  fill="#020617" 
                                  stroke={pointColor} 
                                  strokeWidth="2" 
                                  className="transition-transform duration-200 hover:scale-[1.3] cursor-pointer"
                                />

                                {/* Exact Score display text directly aligned above point */}
                                <text 
                                  x={node.x} 
                                  y={node.y - 8} 
                                  textAnchor="middle" 
                                  className="text-[9px] font-mono font-bold fill-slate-200 select-none shadow-sm"
                                >
                                  {node.score}%
                                </text>

                                {/* Date/Time tick aligned under chronologically on X-Axis */}
                                <text 
                                  x={node.x} 
                                  y={170 - paddingBottom + 13} 
                                  textAnchor="middle" 
                                  className="text-[8px] font-mono fill-slate-400 tracking-tight font-semibold"
                                >
                                  {node.date}
                                </text>
                                
                                {/* Snapshot Configuration Mode descriptor label */}
                                <text 
                                  x={node.x} 
                                  y={170 - paddingBottom + 21} 
                                  textAnchor="middle" 
                                  className="text-[6.5px] font-mono fill-slate-500 uppercase font-bold tracking-wider"
                                >
                                  {node.mode.split(' ')[0]}
                                </text>
                              </g>
                            );
                          })}
                        </g>
                      );
                    })()}
                  </svg>
                </div>
              )}
              
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 italic bg-slate-950/40 p-2 rounded-lg border border-slate-900/60 mt-0.5">
                <span>✦ Click "Snapshot Daily Log" above to stamp your latest parameters onto the timeline.</span>
                <span>Chronological: Oldest ➔ Newest</span>
              </div>
            </div>

          </div>
        </section>

          </div>
        )} {/* End of Diagnostics & Biometric Atlas Grid */}

        {/* ================= EXTRA SECTION: TRADITIONAL & ECO-FRIENDLY ALTERNATIVES DASHBOARD ================= */}
        {mainTab === 'sustainability' && (
          <section className="bg-slate-950 rounded-2xl border border-slate-800/80 p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-slate-700/60 animate-fade-in" id="solutions-alternatives-dashboard">
          
          {/* Subtle nature gradient highlight */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute top-3 right-4 flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/30 px-3 py-1 rounded-full border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
            <Leaf className="h-3.5 w-3.5 animate-pulse" />
            <span>Eco-Preservation System Active</span>
          </div>

          {/* Section Header */}
          <div className="border-b border-slate-800/80 pb-4 mb-6">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2.5 font-display">
              <Award className="h-5.5 w-5.5 text-emerald-400" />
              Traditional & Eco-Friendly Alternatives Dashboard
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Actively substitute synthetic polymers with non-hazardous materials from traditional crafts. Adopting earthen clay, unbleached papers, raw metals, and local looms stops microplastic migration before it touches organic tissues.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* =============== LEFT: TRADITIONAL MATERIALS CATALOG (lg:col-span-7) =============== */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Substitute Catalog & Commited Pledges
                </h4>
                <span className="text-[10px] font-mono text-slate-500 italic">
                  Select card to activate pledge
                </span>
              </div>

              {/* Grid of the 5 eco materials requested by the user */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* 1. Clay Pots (Matka) */}
                <div 
                  onClick={() => {
                    const updated = !pledges.clayPot;
                    setPledges(prev => ({ ...prev, clayPot: updated }));
                    setAuditBanner(updated ? "Earthen Matka Pledge logged: Bypassing baking PET polymers" : "Matka Pledge paused");
                    setTimeout(() => setAuditBanner(null), 3500);
                  }}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 relative select-none ${
                    pledges.clayPot 
                      ? 'bg-orange-950/10 border-orange-500/40 shadow-sm shadow-orange-500/5' 
                      : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-orange-400/10 text-orange-400 border border-orange-400/20">
                      Clay Pots / Matka
                    </span>
                    <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                      pledges.clayPot ? 'bg-orange-500 border-orange-500 text-slate-950' : 'border-slate-600'
                    }`}>
                      {pledges.clayPot && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>
                  <h5 className="text-xs font-bold text-slate-200 mt-1">Earthen Water Cooling</h5>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                    Replaces PET carry-bottles and PVC dispensers baked under hot sun. Porous clay cools naturally through evaporation with zero plastic leaches.
                  </p>
                  <div className="mt-3 text-[9px] font-mono text-slate-500 flex justify-between">
                    <span>Replaces: PET Water Tanks</span>
                    <span className="text-orange-400 font-semibold flex items-center gap-0.5">
                      ★ Active Relief
                    </span>
                  </div>
                </div>

                {/* 2. Clothes (Cotton / Wool woven rugs) */}
                <div 
                  onClick={() => {
                    const updated = !pledges.cottonBlanket;
                    setPledges(prev => ({ ...prev, cottonBlanket: updated }));
                    setAuditBanner(updated ? "Natural Fibres Pledge logged: Sparing lung alveolar loads" : "Natural Fibres Pledge paused");
                    setTimeout(() => setAuditBanner(null), 3500);
                  }}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 relative select-none ${
                    pledges.cottonBlanket 
                      ? 'bg-teal-950/15 border-teal-500/40 shadow-sm shadow-teal-500/5' 
                      : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-teal-400/10 text-teal-400 border border-teal-400/20">
                      Cotton & Wool Clothes
                    </span>
                    <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                      pledges.cottonBlanket ? 'bg-teal-400 border-teal-400 text-slate-950' : 'border-slate-600'
                    }`}>
                      {pledges.cottonBlanket && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>
                  <h5 className="text-xs font-bold text-slate-200 mt-1">Shed-Resistant Natural Weaves</h5>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                    Replaces low-cost polyester clothing, fleece blankets, and nylon carpets which micro-shed polymer dust during static friction.
                  </p>
                  <div className="mt-3 text-[9px] font-mono text-slate-500 flex justify-between">
                    <span>Replaces: Fleece/Synthetic</span>
                    <span className="text-teal-400 font-semibold flex items-center gap-0.5">
                      ★ Active Relief
                    </span>
                  </div>
                </div>

                {/* 3. Paper Wraps (Kraft Wax Wraps) */}
                <div 
                  onClick={() => {
                    const updated = !pledges.paperPackaging;
                    setPledges(prev => ({ ...prev, paperPackaging: updated }));
                    setAuditBanner(updated ? "Paper Wrap Pledge logged: Halting fatty acid polymer migration" : "Paper Wrap Pledge paused");
                    setTimeout(() => setAuditBanner(null), 3500);
                  }}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 relative select-none ${
                    pledges.paperPackaging 
                      ? 'bg-sky-950/10 border-sky-500/40 shadow-sm shadow-sky-500/5' 
                      : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-sky-400/10 text-sky-400 border border-sky-400/20">
                      Kraft Paper Wraps
                    </span>
                    <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                      pledges.paperPackaging ? 'bg-sky-400 border-sky-400 text-slate-950' : 'border-slate-600'
                    }`}>
                      {pledges.paperPackaging && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>
                  <h5 className="text-xs font-bold text-slate-200 mt-1">Unbleached Food Wraps</h5>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                    Replaces thin plastic cling wrap and blue polyethylene carry sheets. Stops fast transfer under boiling grease contacts.
                  </p>
                  <div className="mt-3 text-[9px] font-mono text-slate-500 flex justify-between">
                    <span>Replaces: PE Food Wraps</span>
                    <span className="text-sky-400 font-semibold flex items-center gap-0.5">
                      ★ Active Relief
                    </span>
                  </div>
                </div>

                {/* 4. Stainless Steel (Kettles/ Flasks) */}
                <div 
                  onClick={() => {
                    const updated = !pledges.stainlessSteelKettle;
                    setPledges(prev => ({ ...prev, stainlessSteelKettle: updated }));
                    setAuditBanner(updated ? "Austenitic Steel Kettle Pledge logged: Safe 100°C boiling" : "Steel Kettle Pledge paused");
                    setTimeout(() => setAuditBanner(null), 3500);
                  }}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 relative select-none ${
                    pledges.stainlessSteelKettle 
                      ? 'bg-indigo-950/10 border-indigo-500/40 shadow-sm shadow-indigo-500/5' 
                      : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-indigo-400/10 text-indigo-400 border border-indigo-400/20">
                      Stainless Steel
                    </span>
                    <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                      pledges.stainlessSteelKettle ? 'bg-indigo-500 border-indigo-500 text-slate-950' : 'border-slate-600'
                    }`}>
                      {pledges.stainlessSteelKettle && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>
                  <h5 className="text-xs font-bold text-slate-200 mt-1">Durability Flasks & Tins</h5>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                    Replaces boiling hot tea dhabas bags or plastic flasks with pure, inert 304/316 austenitic stainless steel containers.
                  </p>
                  <div className="mt-3 text-[9px] font-mono text-slate-500 flex justify-between">
                    <span>Replaces: Tea Polybags</span>
                    <span className="text-indigo-400 font-semibold flex items-center gap-0.5">
                      ★ Active Relief
                    </span>
                  </div>
                </div>

              </div>

              {/* 5. Biodegradable Items (Wide span card) */}
              <div 
                onClick={() => {
                  const updated = !pledges.juteGroceries;
                  setPledges(prev => ({ ...prev, juteGroceries: updated }));
                  setAuditBanner(updated ? "Organic Jute Pledge logged: Zero static charge dry storage" : "Jute Pledge paused");
                  setTimeout(() => setAuditBanner(null), 3500);
                }}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 relative select-none ${
                  pledges.juteGroceries 
                    ? 'bg-emerald-950/10 border-emerald-500/40 shadow-sm shadow-emerald-500/5' 
                    : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                }`}
              >
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                    Biodegradable Items (Jute & Dried Gourd)
                  </span>
                  <div className={`w-4 h-4 rounded border transition-all flex items-center justify-center ${
                    pledges.juteGroceries ? 'bg-emerald-400 border-emerald-400 text-slate-950' : 'border-slate-600'
                  }`}>
                    {pledges.juteGroceries && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </div>
                <h5 className="text-xs font-bold text-slate-200 mt-1">Coarse Bio-Fibre Carrying Systems</h5>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
                  Replacing static-prone brittle seasoning bags or grocery polybags with handlooms, jute sacks, organic dried gourd decanters, and leaf-bowls that decay natively.
                </p>
                <div className="mt-3 flex items-center justify-between text-[9px] font-mono text-slate-500">
                  <span>Replaces: Brittle seasoning films / grocery sacks</span>
                  <span className="text-emerald-400 font-bold">★ Active Relief</span>
                </div>
              </div>

            </div>

            {/* =============== RIGHT: SUBSTITUTIONS & PARTICULATE REDUCTION CALCULATOR (lg:col-span-5) =============== */}
            <div className="lg:col-span-5 bg-slate-900/50 rounded-xl border border-slate-850/80 p-5 flex flex-col justify-between h-full shadow-inner relative">
              
              <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-mono text-slate-500">
                <Activity className="h-3 w-3 text-emerald-400" />
                <span>Simulation Active</span>
              </div>

              <div>
                <h4 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider mb-2">
                  Daily Substitution Units
                </h4>
                <p className="text-[10px] text-slate-400 mb-4 leading-normal">
                  Log your healthy habits substituting plastic to immediately view the biological particle relief.
                </p>

                {/* Sub Counter 1 */}
                <div className="flex justify-between items-center py-2.5 border-b border-slate-800/50">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Matka Clay Coolers</span>
                    <span className="text-[9px] text-slate-400 font-mono italic">Replaces PET bottles</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setClayPotsUsed(c => Math.max(0, c - 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-mono font-bold text-slate-100">{clayPotsUsed}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setClayPotsUsed(c => Math.min(20, c + 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Sub Counter 2 */}
                <div className="flex justify-between items-center py-2.5 border-b border-slate-800/50">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Woven Cotton Weaves</span>
                    <span className="text-[9px] text-slate-400 font-mono italic">Sparing polyester dust</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setCottonClothesUsed(c => Math.max(0, c - 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-mono font-bold text-slate-100">{cottonClothesUsed}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setCottonClothesUsed(c => Math.min(20, c + 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Sub Counter 3 */}
                <div className="flex justify-between items-center py-2.5 border-b border-slate-800/50">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Kraft Paper Waxwraps</span>
                    <span className="text-[9px] text-slate-400 font-mono italic">Instead of oily polybags</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setPaperWrapsUsed(c => Math.max(0, c - 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-mono font-bold text-slate-100">{paperWrapsUsed}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setPaperWrapsUsed(c => Math.min(20, c + 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Sub Counter 4 */}
                <div className="flex justify-between items-center py-2.5 border-b border-slate-800/50">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Austenitic Steel Kettles</span>
                    <span className="text-[9px] text-slate-400 font-mono italic">Avoid tea polybag leaks</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setStainlessSteelUsed(c => Math.max(0, c - 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-mono font-bold text-slate-100">{stainlessSteelUsed}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setStainlessSteelUsed(c => Math.min(20, c + 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Sub Counter 5 */}
                <div className="flex justify-between items-center py-2.5">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Jute & Gourds Packaging</span>
                    <span className="text-[9px] text-slate-400 font-mono italic">Bypass brittle bags</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setBiodegradableUsed(c => Math.max(0, c - 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-mono font-bold text-slate-100">{biodegradableUsed}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setBiodegradableUsed(c => Math.min(20, c + 1)); }} 
                      className="w-6 h-6 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-750 flex items-center justify-center text-xs cursor-pointer active:scale-95"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Bio-Ingestion calculations & results panel */}
              <div className="mt-5 p-4 rounded-xl bg-slate-950 border border-emerald-500/20 text-center relative overflow-hidden">
                <span className="text-[10px] font-mono text-emerald-400 block uppercase tracking-wider font-semibold mb-1">
                  Est. Nanoparticulate Ingestion Prevented
                </span>
                
                {/* Dynamically calculated saved count */}
                <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400 tracking-tight my-1">
                  {parseFloat((
                    (clayPotsUsed * 30 * 2.4) + 
                    (cottonClothesUsed * 12 * 0.5) + 
                    (paperWrapsUsed * 15 * 3.2) + 
                    (stainlessSteelUsed * 25 * 11.6) + 
                    (biodegradableUsed * 18 * 1.8)
                  ).toFixed(1))} Billion
                </div>
                
                <span className="text-[9px] text-slate-400 font-mono block italic leading-normal">
                  nanoplastic particles blocked from cellular penetration per month!
                </span>

                {/* Living Refuges lists */}
                <div className="border-t border-slate-800/60 mt-3.5 pt-3 text-left">
                  <span className="text-[9px] font-mono text-slate-500 block uppercase tracking-wider font-bold mb-1.5">
                    Substitutions Cellular Relief Mapping:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {pledges.clayPot && (
                      <span className="text-[9px] font-mono bg-orange-400/10 text-orange-400 px-1.5 py-0.5 rounded border border-orange-400/20">
                        ✓ Kidneys & Vascular Safe
                      </span>
                    )}
                    {pledges.cottonBlanket && (
                      <span className="text-[9px] font-mono bg-teal-400/10 text-teal-400 px-1.5 py-0.5 rounded border border-teal-400/20">
                        ✓ Pulmonary Safe
                      </span>
                    )}
                    {pledges.paperPackaging && (
                      <span className="text-[9px] font-mono bg-sky-400/10 text-sky-400 px-1.5 py-0.5 rounded border border-sky-400/20">
                        ✓ Digestive & BBB Safe
                      </span>
                    )}
                    {pledges.stainlessSteelKettle && (
                      <span className="text-[9px] font-mono bg-indigo-400/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-400/20">
                        ✓ Endocrine Block Bypassed
                      </span>
                    )}
                    {pledges.juteGroceries && (
                      <span className="text-[9px] font-mono bg-emerald-400/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-400/20">
                        ✓ Systemic Cling Erased
                      </span>
                    )}
                    {!pledges.clayPot && !pledges.cottonBlanket && !pledges.paperPackaging && !pledges.stainlessSteelKettle && !pledges.juteGroceries && (
                      <span className="text-[9px] font-mono text-slate-500 italic">
                        Enable substitute pledges to record cellular relief levels.
                      </span>
                    )}
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Interactive Gamified Score Reduction Indicators */}
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/20 p-3 rounded-xl border border-slate-800/60">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
                <TrendingDown className="h-4 w-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-200 block">Committed Active Pledges ({Object.values(pledges).filter(Boolean).length}/5)</span>
                <span className="text-[10px] text-slate-400 leading-none">Traditional substitutes reduce custom exposure score weighting dynamically.</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 font-mono">
              <div className="text-right">
                <span className="text-[10px] text-slate-500 block">Baseline Risk Score</span>
                <span className="text-xs text-rose-400 line-through font-bold">{score}%</span>
              </div>
              <div className="text-xl font-bold font-sans text-slate-400">→</div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-lg text-emerald-400">
                <span className="text-[10px] text-emerald-500 font-mono block leading-none">Net Score</span>
                <span className="text-base font-black font-mono leading-tight">
                  {Math.max(8, score - (Object.values(pledges).filter(Boolean).length * 8))}%
                </span>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* ================= EXTRA SECTION: ENVIRONMENTAL, CLIMATE & BIOSPHERE DEGRADATION MATRIX ================= */}
        {mainTab === 'ecology' && (
          <section 
            className="bg-slate-950 rounded-2xl border border-slate-800/80 p-6 shadow-xl relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-slate-700/60 animate-fade-in" 
            id="environmental-climate-risk-dashboard"
          >
          
          {/* Ambient micro-particle cosmic background glow */}
          <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-[200px] h-[200px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="absolute top-3 right-4 flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/35 px-3 py-1 rounded-full border border-emerald-500/20 shadow-sm">
            <Globe className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
            <span>Ecosphere Climate Balance Watch</span>
          </div>

          {/* Section Header */}
          <div className="border-b border-slate-800/80 pb-4 mb-6 relative z-10">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2.5 font-sans">
              <Globe className="h-5.5 w-5.5 text-emerald-400" />
              Ecological, Carbon & Climate Degradation Matrix
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-4xl leading-relaxed">
              Every polymer particle that migrates into human physiology first wreaks havoc on the global climate, soil microflora, and marine air-carbon pathways. Simulate waste scenarios or track the secondary climate cost of your current everyday habits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
            
            {/* COLUMN A: DISPOSAL STYLE SIMULATOR (lg:col-span-5) */}
            <div className="lg:col-span-5 bg-slate-900/35 rounded-xl border border-slate-800/80 p-4 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800/60 pb-2">
                  <h4 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className="h-4 w-4 text-emerald-400" />
                    1. Direct Disposal Simulator
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500">Interactive</span>
                </div>

                {/* Disposal kilograms slider */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      Plastic Waste Mass
                    </label>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {ecoDisposalKg} kg / month
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={ecoDisposalKg}
                    onChange={(e) => setEcoDisposalKg(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 bg-slate-850 rounded-lg cursor-pointer h-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500/40"
                  />
                  <p className="text-[9px] text-slate-500 mt-1 italic">
                    Represents estimated unmanaged household plastics generated by common purchases (PET water bottles, polythenes).
                  </p>
                </div>

                {/* Style selector button grid */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block font-bold tracking-wider">
                    Disposal Treatment Method
                  </span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {/* Method 1: Burning */}
                    <button
                      onClick={() => setEcoDisposalMethod('burning')}
                      className={`flex items-center gap-2 p-2 rounded-lg text-left border transition-all text-xs cursor-pointer ${
                        ecoDisposalMethod === 'burning'
                          ? 'bg-rose-500/10 border-rose-500/40 text-rose-300 font-bold shadow-md'
                          : 'bg-slate-950/40 border-slate-850/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
                      }`}
                    >
                      <Flame className="h-4 w-4 text-rose-450 flex-shrink-0" />
                      <div>
                        <span className="block font-bold text-[11px] leading-tight">Open Burning</span>
                        <span className="block text-[8px] font-mono opacity-80 mt-0.5">Atmospheric soot</span>
                      </div>
                    </button>

                    {/* Method 2: Landfill */}
                    <button
                      onClick={() => setEcoDisposalMethod('landfill')}
                      className={`flex items-center gap-2 p-2 rounded-lg text-left border transition-all text-xs cursor-pointer ${
                        ecoDisposalMethod === 'landfill'
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-bold shadow-md'
                          : 'bg-slate-950/40 border-slate-850/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
                      }`}
                    >
                      <Compass className="h-4 w-4 text-amber-400 flex-shrink-0" />
                      <div>
                        <span className="block font-bold text-[11px] leading-tight">Dumping / Dune</span>
                        <span className="block text-[8px] font-mono opacity-80 mt-0.5">500-yr leaching</span>
                      </div>
                    </button>

                    {/* Method 3: Rivers */}
                    <button
                      onClick={() => setEcoDisposalMethod('rivers')}
                      className={`flex items-center gap-2 p-2 rounded-lg text-left border transition-all text-xs cursor-pointer ${
                        ecoDisposalMethod === 'rivers'
                          ? 'bg-sky-500/10 border-sky-500/40 text-sky-300 font-bold shadow-md'
                          : 'bg-slate-950/40 border-slate-850/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
                      }`}
                    >
                      <Waves className="h-4 w-4 text-sky-400 flex-shrink-0" />
                      <div>
                        <span className="block font-bold text-[11px] leading-tight">Waterways / Silt</span>
                        <span className="block text-[8px] font-mono opacity-80 mt-0.5">High ocean shear</span>
                      </div>
                    </button>

                    {/* Method 4: Recycle */}
                    <button
                      onClick={() => setEcoDisposalMethod('recycle')}
                      className={`flex items-center gap-2 p-2 rounded-lg text-left border transition-all text-xs cursor-pointer ${
                        ecoDisposalMethod === 'recycle'
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold shadow-md'
                          : 'bg-slate-950/40 border-slate-850/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
                      }`}
                    >
                      <Leaf className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      <div>
                        <span className="block font-bold text-[11px] leading-tight">Circular Swap</span>
                        <span className="block text-[8px] font-mono opacity-80 mt-0.5">Avoided extraction</span>
                      </div>
                    </button>
                  </div>
                </div>

              </div>

              {/* Proverb/Context footer */}
              <div className="mt-4 pt-3 border-t border-slate-850 bg-slate-950/20 p-2.5 rounded-lg border border-slate-800/40 text-[10px] text-slate-350 font-mono italic leading-relaxed text-center">
                🌾 "The soil sustains our cotton crops and sweet date palms; synthetic ash poisons the clouds that water our herds." <span className="text-slate-500 text-[9px] block mt-0.5 not-italic">— Traditional Baloch Eco-Folk Wisdom</span>
              </div>

            </div>

            {/* COLUMN B: SIMULATED METRICS & DYNAMICS (lg:col-span-3) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              
              {/* Dynamic Metrics display */}
              <div className="bg-slate-900/35 rounded-xl border border-slate-800/80 p-4 flex flex-col justify-between h-full">
                
                <div className="space-y-4">
                  <h4 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/60 pb-1.5">
                    <Activity className="h-4 w-4 text-emerald-400" />
                    2. Dynamic Impact Scores
                  </h4>

                  {/* CO2 Emissions Equivalent Indicator */}
                  <div className="bg-slate-950/50 p-3 rounded border border-slate-900 flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Carbon Footprint burden</span>
                    <div className="flex justify-between items-baseline">
                      <span className={`text-base font-bold font-mono ${
                        ecoDisposalMethod === 'burning' ? 'text-rose-455' : ecoDisposalMethod === 'recycle' ? 'text-emerald-400' : 'text-amber-400'
                      }`}>
                        {ecoDisposalMethod === 'burning' 
                          ? `+${(ecoDisposalKg * 3.1).toFixed(1)} kg` 
                          : ecoDisposalMethod === 'landfill' 
                            ? `+${(ecoDisposalKg * 0.4).toFixed(1)} kg`
                            : ecoDisposalMethod === 'rivers' 
                              ? `+${(ecoDisposalKg * 0.1).toFixed(1)} kg`
                              : `-${(ecoDisposalKg * 1.8).toFixed(1)} kg`}
                      </span>
                      <span className="text-[8px] text-slate-500 font-mono">CO₂ eq / mo</span>
                    </div>
                    {/* progress mini visual bar */}
                    <div className="h-1.5 w-full bg-slate-900 rounded-full mt-1 overflow-hidden p-[1px]">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          ecoDisposalMethod === 'burning' ? 'bg-rose-500' : ecoDisposalMethod === 'recycle' ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                        style={{ 
                          width: `${ecoDisposalMethod === 'burning' 
                            ? Math.min(100, Math.max(10, (ecoDisposalKg / 100) * 100)) 
                            : ecoDisposalMethod === 'recycle' 
                              ? Math.min(100, Math.max(10, (ecoDisposalKg / 100) * 80))
                              : Math.min(100, Math.max(10, (ecoDisposalKg / 100) * 30))}%` 
                        }}
                      />
                    </div>
                  </div>

                  {/* Aquatic/Microplastics Fragmentation Count */}
                  <div className="bg-slate-950/50 p-3 rounded border border-slate-900 flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Aquatic micro-plastic release</span>
                    <div className="flex justify-between items-baseline">
                      <span className="text-base font-bold font-mono text-sky-400">
                        {ecoDisposalMethod === 'burning' 
                          ? 'Zero direct silt' 
                          : ecoDisposalMethod === 'landfill' 
                            ? `${(ecoDisposalKg * 1450).toLocaleString()} pt`
                            : ecoDisposalMethod === 'rivers' 
                              ? `${(ecoDisposalKg * 8500).toLocaleString()} pt`
                              : '0 particles'}
                      </span>
                      <span className="text-[8px] text-slate-500 font-mono">particles / mo</span>
                    </div>
                    {/* progress mini visual bar */}
                    <div className="h-1.5 w-full bg-slate-900 rounded-full mt-1 overflow-hidden p-[1px]">
                      <div 
                        className="h-full bg-sky-400 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${
                            ecoDisposalMethod === 'burning' 
                              ? 5 
                              : ecoDisposalMethod === 'landfill' 
                                ? Math.min(100, Math.max(10, (ecoDisposalKg / 100) * 45))
                                : ecoDisposalMethod === 'rivers' 
                                  ? Math.min(100, Math.max(10, (ecoDisposalKg / 100) * 100))
                                  : 0}%` 
                        }}
                      />
                    </div>
                  </div>

                  {/* Atmospheric Aerosol hazard factor */}
                  <div className="bg-slate-950/50 p-3 rounded border border-slate-900 flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Degradation air toxicity</span>
                    <span className={`text-[11px] font-mono font-bold leading-tight ${
                      ecoDisposalMethod === 'burning' ? 'text-rose-455' : ecoDisposalMethod === 'recycle' ? 'text-emerald-400' : 'text-amber-400'
                    }`}>
                      {ecoDisposalMethod === 'burning' && "☠ CRITICAL (PM2.5, Chlorine Dioxins)"}
                      {ecoDisposalMethod === 'landfill' && "⚠ Leachate run-off into subsoil"}
                      {ecoDisposalMethod === 'rivers' && "✦ Canal block & wetland asphyxiation"}
                      {ecoDisposalMethod === 'recycle' && "✓ Carbon lock & soil restoration"}
                    </span>
                  </div>

                </div>

                <div className="text-[10px] text-slate-400 leading-relaxed mt-4 italic">
                  {ecoDisposalMethod === 'burning' && "Open incinerations of PVC compounds disperse black carbon and chlorinated micro-soot directly into trade-winds, accelerating glacial melting curves globally."}
                  {ecoDisposalMethod === 'landfill' && "Slow solar ultraviolet degradation of PET polymers in sand dumps continuously outgasses trace methane, a carbon compound locking 28x more ambient heat than carbon exhaust."}
                  {ecoDisposalMethod === 'rivers' && "Canal and ocean polymer shearing block marine phytoplanktons' cellular division. This stunts the biome that sequestrates up to 40% of standard airborne carbon emissions."}
                  {ecoDisposalMethod === 'recycle' && "Transitioning to jute sacs or standard clay pots intercepts crude fossil-oil refining, providing active shielding layers to both atmospheric and cardiovascular cells."}
                </div>

              </div>

            </div>

            {/* COLUMN C: CURRENT USER PROGRESS CO-RELATION (lg:col-span-4) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              
              {/* Box 3: Dynamic Spillover connection using actual active counters */}
              <div className="bg-slate-900/35 rounded-xl border border-slate-800/80 p-4 flex flex-col justify-between h-full shadow-inner">
                
                <div>
                  <h4 className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/60 pb-1.5">
                    <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
                    3. Your Live Everyday Eco-Footprint
                  </h4>

                  {/* Dynamic connection output message */}
                  <div className="mt-3 bg-slate-950/50 p-3 rounded-lg border border-slate-900 text-slate-300 text-[11px] leading-relaxed">
                    <div className="flex justify-between items-center mb-1 font-mono text-[9px] text-slate-500">
                      <span>Live inputs count</span>
                      <span className="font-bold text-slate-300">{dailyTotalCount} plastic items today</span>
                    </div>
                    {dailyTotalCount > 0 ? (
                      <span className="text-slate-300 flex flex-col gap-1">
                        <span>Based on your logged daily count of <span className="font-bold text-slate-200">{dailyTotalCount} interactive plastics</span> today, your year-round routine contributes an estimated:</span>
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-medium font-sans">
                        ✦ Congratulations! Your active daily checklist shows zero plastic interaction load today. Your environmental buffer and biological systems are perfectly preserved.
                      </span>
                    )}

                    {dailyTotalCount > 0 && (
                      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-900/60 font-mono text-[10px]">
                        <div className="bg-slate-950 p-2 rounded">
                          <span className="text-[8px] text-slate-500 block">GHG EMISSION RATE</span>
                          <span className="text-amber-400 font-bold block mt-0.5">{(dailyTotalCount * 0.15 * 365).toFixed(1)} kg</span>
                          <span className="text-[8px] text-slate-500 block leading-none">CO₂ equivalent/yr</span>
                        </div>
                        <div className="bg-slate-950 p-2 rounded">
                          <span className="text-[8px] text-slate-500 block">MICROPLASTIC DRIFT</span>
                          <span className="text-sky-400 font-bold block mt-0.5">{(dailyTotalCount * 125 * 365).toLocaleString()}</span>
                          <span className="text-[8px] text-slate-500 block leading-none">particles/yr leak</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Climate Shielding Index status */}
                  <div className="mt-3 p-3 rounded-lg bg-emerald-950/15 border border-emerald-500/20 text-[10.5px] leading-relaxed text-slate-300">
                    <div className="flex items-center gap-1.5 mb-1 font-bold font-mono text-emerald-400 uppercase tracking-wider text-[10px]">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Shield Status: {Object.values(pledges).filter(Boolean).length >= 3 ? 'Eco Guild Guardian' : 'Vulnerable Footprint'}</span>
                    </div>
                    
                    {Object.values(pledges).filter(Boolean).length >= 3 ? (
                      <span className="text-emerald-400 font-medium">
                        ✓ Excellent! Your {Object.values(pledges).filter(Boolean).length} traditional pledges (Water clay matkas, jute baskets) actively shield regional soil and reduce local trash fires by avoiding {Math.round(Object.values(pledges).filter(Boolean).length * 15)}% of standard microplastic dispersion streams!
                      </span>
                    ) : (
                      <span className="text-slate-400">
                        Your climate shield is degraded. Commit to at least <span className="font-bold underline text-amber-500">3 substitute pledges</span> (such as cotton blanketing, steel kettles) in the solutions dashboard to build atmospheric resilience and save native air layers.
                      </span>
                    )}
                  </div>

                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-900 text-[9px] font-mono text-slate-500 leading-none flex items-center justify-between gap-1">
                  <span>Carbon factor calculation: UNEP/IPCC global baseline ratios</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>

              </div>

            </div>

          </div>

        </section>
        )}


        {/* The Daily Plastic Ingestion Tracker has been unified into the main Exposure Input Center in Column 1 above, and the core educational registry relocated to the upper workspace for a premium software experience. */}
      </main>

      {/* Structured Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 text-xs text-slate-400 py-6 relative z-10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
            <span className="font-semibold text-slate-300">
              EcoMinds Microplastics Auditor Core
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Designed according to local clinical toxicity references (NEJM/Nature/The Lancet 2023-2024 studies)
            </span>
          </div>
          <div className="flex gap-4 items-center">
            <a 
              href="https://ai.studio/build" 
              className="hover:text-teal-400 transition-colors inline-flex items-center gap-1 text-[11px] font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg"
              referrerPolicy="no-referrer"
              target="_blank"
            >
              Google AI Studio Build
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
