import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Clock, Users, BookOpen, Check, Target, Thermometer, Monitor, Wind, ShieldAlert, Sparkles, Send, Calendar, Activity, RotateCcw, Crosshair } from "lucide-react";
import shooterActionImg from "../assets/images/rifle_shooter_action_1782879755919.jpg";

interface ProgramItem {
  title: string;
  category: string;
  icon: any;
  duration: string;
  timing: string;
  features: string[];
  pricing: string;
}

export default function Training() {
  const [activeTab, setActiveTab] = useState<"programs" | "facilities" | "simulator">("programs");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState("Junior Development Path");
  const [shooterName, setShooterName] = useState("");
  const [shooterPhone, setShooterPhone] = useState("");

  // Target Simulator States
  const [driftX, setDriftX] = useState(0);
  const [driftY, setDriftY] = useState(0);
  const [isHoldBreath, setIsHoldBreath] = useState(false);
  const [heartRate, setHeartRate] = useState(72);
  const [shots, setShots] = useState<{ id: number; x: number; y: number; score: number; feedback: string }[]>([]);
  const [scoreMessage, setScoreMessage] = useState<string>("");
  const [lastScore, setLastScore] = useState<number | null>(null);

  useEffect(() => {
    if (activeTab !== "simulator") return;
    let animId: number;
    let t = 0;
    const update = () => {
      t += 0.055;
      // Base drift amplitude
      const amp = isHoldBreath ? 4 : 28;
      // Lissajous curve for realistic breathing and heartbeat vibration
      const dx = Math.sin(t * 1.4) * amp + Math.cos(t * 0.8) * (amp * 0.35);
      const dy = Math.cos(t * 1.25) * amp + Math.sin(t * 0.95) * (amp * 0.35);
      setDriftX(dx);
      setDriftY(dy);

      setHeartRate(prev => {
        const target = isHoldBreath ? 54 : 72;
        return Math.round(prev + (target - prev) * 0.04);
      });

      animId = requestAnimationFrame(update);
    };
    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [activeTab, isHoldBreath]);

  const playShotSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const bufferSize = ctx.sampleRate * 0.15;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 350;
      filter.Q.value = 2.0;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.35, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      noise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      noise.start();
    } catch (e) {
      console.warn("Audio Context failed to play", e);
    }
  };

  const handleFireShot = () => {
    playShotSound();
    
    // Calculate distance from absolute center (0,0)
    const dist = Math.sqrt(driftX * driftX + driftY * driftY);
    
    // Convert to 10m ISSF style scoring
    let score = 0;
    let feedback = "";

    if (dist < 3) {
      score = parseFloat((10.9 - (dist / 3) * 0.5).toFixed(1));
      feedback = "Perfect Bullseye! Elite center alignment.";
    } else if (dist < 8) {
      score = parseFloat((10.3 - ((dist - 3) / 5) * 0.8).toFixed(1));
      feedback = "Excellent Gold Shot! Exceptional visual lock.";
    } else if (dist < 18) {
      score = parseFloat((9.4 - ((dist - 8) / 10) * 1.4).toFixed(1));
      feedback = "Good Grouping. Minor posture sway detected.";
    } else if (dist < 32) {
      score = parseFloat((7.9 - ((dist - 18) / 14) * 1.9).toFixed(1));
      feedback = "Outer Ring. Ensure breath is fully locked.";
    } else {
      score = parseFloat((5.9 - ((dist - 32) / 25) * 4.9).toFixed(1));
      if (score < 1.0) score = 0.0;
      feedback = "Flinch Detected. Keep shoulders loose and relaxed.";
    }

    const newShot = {
      id: Date.now(),
      x: driftX,
      y: driftY,
      score,
      feedback
    };

    setShots(prev => [newShot, ...prev].slice(0, 8)); // keep last 8 shots
    setLastScore(score);
    setScoreMessage(feedback);
  };

  const handleResetSimulator = () => {
    setShots([]);
    setLastScore(null);
    setScoreMessage("");
  };

  const programs: ProgramItem[] = [
    {
      title: "Junior Development Path",
      category: "School Students (Ages 10-18)",
      icon: Users,
      duration: "1 Month / 3 Months Tiers",
      timing: "Weekdays 4:30 PM - 6:00 PM",
      features: [
        "Fundamental air rifle safe handling protocols",
        "Sight alignment and basic trigger discipline",
        "Core muscle balancing & physical stamina building",
        "Preparation for school-level district tournaments"
      ],
      pricing: "Subsidized Academy Pricing"
    },
    {
      title: "Collegiate Athlete Program",
      category: "Nehru College Students",
      icon: Award,
      duration: "Ongoing University Training",
      timing: "Daily morning & evening slots",
      features: [
        "Advanced training on Walther LG400 & Steyr LP10",
        "Individual psychological matching & pulse alignment",
        "Full support for Inter-Collegiate & South Zone Trials",
        "100% scholarship opportunities for medal winners"
      ],
      pricing: "Special Subsidies & Free Range"
    },
    {
      title: "Public Executive Class",
      category: "Working Professionals & Enthusiasts",
      icon: Clock,
      duration: "Monthly / Annual Memberships",
      timing: "Flexible Weekend Slots (Sat & Sun)",
      features: [
        "Workplace stress relief through deep focus training",
        "Pneumatic air rifle rental and pellet allowance",
        "Personal coaching diagnostics and grip adjustment",
        "Access to advanced lane booking system"
      ],
      pricing: "Flexible Packages & Corporate Tiers"
    },
    {
      title: "Intensive 15-Day Bootcamps",
      category: "Elite Match Preparation",
      icon: BookOpen,
      duration: "15 Days Summer / Winter batches",
      timing: "Full-day modules (8:00 AM - 4:00 PM)",
      features: [
        "ISSF standards masterclass and rules education",
        "Dry-firing trigger analytics & camera posture tracking",
        "Cardiovascular training and match endurance build",
        "Simulated 60-shot final matches with real-time score analytics"
      ],
      pricing: "Includes ammunition, gear & study pack"
    }
  ];

  const facilities = [
    {
      title: "10m Climate Range",
      icon: Thermometer,
      highlight: "Fully air-conditioned & dust-free environment",
      desc: "Our range is structurally optimized to maintain standard tournament temperature (20-22°C) and absolute wind isolation, which is critical for minor pellet trajectory consistency.",
      details: ["10 independent, spacious shooting lanes", "Dual-split silent air conditioning", "Anti-glare shadowless LED target illumination", "Comfortable shooter prep benches"]
    },
    {
      title: "Electronic Targets",
      icon: Monitor,
      highlight: "Sius Ascor style digital monitoring system",
      desc: "Step away from outdated manual paper pulls. Experience computerized electronic targets that display shot placement instantly on a personal digital monitor at your lane.",
      details: ["Instant coordinate tracking with 0.1 decimal accuracy", "Live pellet speed and target impact sensors", "Integrated scoreboard system", "Practice report exports"]
    },
    {
      title: "German Weaponry",
      icon: Wind,
      highlight: "Olympic-standard Walther & Feinwerkbau models",
      desc: "Gain access to the world's most accurate sports weaponry. Our club carries a pristine collection of pre-compressed air rifles and air pistols calibrated for competitive athletes.",
      details: ["Walther LG400 & Feinwerkbau 800 Air Rifles", "Steyr LP10 & Walther LP500 Match Air Pistols", "Pneumatic cylinder recharge stations", "Fully adjustable match triggers"]
    },
    {
      title: "Safety & Gear",
      icon: ShieldAlert,
      highlight: "Comprehensive protection and professional suits",
      desc: "Safety is our absolute cornerstone. We offer full ergonomic support gear, specialized canvas/leather shooting suits, and strict range safety-officer oversight.",
      details: ["Range Officers present during practice hours", "ISSF-certified stiff shooting jackets & trousers", "Professional blinders & ear protection", "Individual secure lockers for weapon storage"]
    }
  ];

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (shooterName.trim() && shooterPhone.trim()) {
      setInquirySubmitted(true);
      setTimeout(() => {
        setInquirySubmitted(false);
        setShooterName("");
        setShooterPhone("");
      }, 5000);
    }
  };

  return (
    <section id="training" className="py-28 bg-white relative overflow-hidden border-t border-linen-200">
      
      {/* Decorative targets pattern */}
      <div className="absolute top-12 right-0 w-80 h-80 bg-sage-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-0 w-96 h-96 bg-linen-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-sage-600 block mb-3">
            CHAMPIONSHIP CURRICULUMS &amp; INFRASTRUCTURE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest-900">
            Professional Sports Shooting Academy
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-8 bg-linen-200"></span>
            <span className="h-2 w-2 rounded-full bg-sage-500"></span>
            <span className="h-px w-8 bg-linen-200"></span>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex justify-center mt-10">
            <div className="bg-linen-100/60 p-1.5 rounded-full border border-linen-200 flex flex-wrap justify-center items-center gap-1 shadow-sm max-w-lg">
              <button
                onClick={() => setActiveTab("programs")}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeTab === "programs"
                    ? "bg-sage-500 text-white shadow-md"
                    : "text-forest-600 hover:text-forest-900"
                }`}
              >
                Training Programs
              </button>
              <button
                onClick={() => setActiveTab("facilities")}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeTab === "facilities"
                    ? "bg-sage-500 text-white shadow-md"
                    : "text-forest-600 hover:text-forest-900"
                }`}
              >
                Elite Facilities
              </button>
              <button
                onClick={() => setActiveTab("simulator")}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "simulator"
                    ? "bg-sage-500 text-white shadow-md"
                    : "text-forest-600 hover:text-forest-900"
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                10m Live Simulator
              </button>
            </div>
          </div>
        </div>

        {/* Tab Panel Content */}
        <AnimatePresence mode="wait">
          {activeTab === "programs" && (
            <motion.div
              key="programs"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-16"
            >
              {/* Highlight Banner with Action Image */}
              <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-linen-200 bg-linen-50 shadow-md grid grid-cols-1 lg:grid-cols-12 text-left relative">
                <div className="lg:col-span-5 h-[280px] lg:h-auto relative">
                  <img
                    src={shooterActionImg}
                    alt="Olympic Shooting Athlete aiming"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-forest-950/20 via-transparent to-transparent" />
                </div>
                
                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-sage-500/10 text-sage-700 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider w-fit">
                    <Target className="w-3.5 h-3.5 text-sage-600" />
                    <span>Olympic Target Methodology</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
                    Biometric Aim &amp; Posture Diagnosis
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-forest-800/90 leading-relaxed font-sans">
                    We do not just coach; we analyze. Our certified marksmen utilize slow-motion video captures, breathing rhythm monitors, and target grouping diagnostics to find and eliminate microscopic micro-flinches. Under our tutelage, multiple collegiate athletes have qualified for national selections.
                  </p>
                </div>
              </div>

              {/* Programs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {programs.map((course, idx) => {
                  const Icon = course.icon;
                  return (
                    <div
                      key={idx}
                      className="p-8 rounded-3xl bg-white border border-linen-200 hover:border-sage-500/30 hover:shadow-xl flex flex-col justify-between transition-all duration-300 group text-left relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-sage-500/10 group-hover:bg-sage-500 transition-colors duration-300" />
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="px-3 py-1 bg-linen-50 border border-linen-200 text-forest-500 rounded-full text-[10px] uppercase font-mono font-bold tracking-wider">
                            {course.category}
                          </span>
                          <div className="p-3 rounded-2xl bg-sage-50 border border-sage-100 text-sage-500 group-hover:bg-sage-500 group-hover:text-white transition-all duration-300">
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                        </div>

                        <h4 className="font-serif text-xl font-bold text-forest-900 mb-2 leading-tight">
                          {course.title}
                        </h4>

                        <div className="flex flex-wrap gap-y-2 gap-x-5 text-[11px] text-forest-500 font-mono mb-6 pb-4 border-b border-linen-100">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <Calendar className="w-3.5 h-3.5 text-sage-500" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-sage-500" />
                            {course.timing}
                          </span>
                        </div>

                        <ul className="space-y-3 text-xs sm:text-sm text-forest-800/90 mb-8 font-sans">
                          {course.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-3">
                              <span className="h-1.5 w-1.5 rounded-full bg-sage-500 mt-2 flex-shrink-0" />
                              <span className="leading-relaxed">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-linen-100 flex items-center justify-between">
                        <span className="text-[11px] text-forest-500 font-mono italic">
                          {course.pricing}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === "facilities" && (
            <motion.div
              key="facilities"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
            >
              {facilities.map((fac, idx) => {
                const Icon = fac.icon;
                return (
                  <div
                    key={idx}
                    className="p-8 rounded-3xl bg-linen-50/50 border border-linen-200 hover:bg-white hover:border-sage-500/30 hover:shadow-lg transition-all duration-300 text-left flex flex-col justify-between"
                  >
                    <div>
                      <div className="p-3 rounded-2xl bg-white border border-linen-200 text-sage-500 w-fit mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-sage-600 uppercase tracking-wider font-bold block mb-2">
                        {fac.highlight}
                      </span>
                      <h4 className="font-serif text-xl font-bold text-forest-900 mb-3">
                        {fac.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-forest-500 leading-relaxed font-sans mb-6">
                        {fac.desc}
                      </p>
                    </div>

                    <div className="border-t border-linen-200/50 pt-5 space-y-2.5">
                      {fac.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2.5 text-xs text-forest-800">
                          <Check className="w-3.5 h-3.5 text-sage-600 flex-shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "simulator" && (
            <motion.div
              key="simulator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
            >
              {/* Left Side: SVG target face & trigger buttons */}
              <div className="lg:col-span-7 bg-linen-50 rounded-3xl border border-linen-200 p-6 sm:p-8 flex flex-col justify-between items-center text-center shadow-md relative overflow-hidden">
                <div className="w-full flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-forest-500">SIUS ASCOR SYSTEM ONLINE</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-linen-200 rounded-full shadow-xs">
                    <Activity className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-forest-900">{heartRate} BPM</span>
                  </div>
                </div>

                {/* Outer Box framing the visual scope */}
                <div className="relative w-72 h-72 sm:w-85 sm:h-85 bg-forest-950 rounded-full border-4 border-white flex items-center justify-center shadow-xl overflow-hidden cursor-crosshair">
                  {/* Scope lens glare reflection */}
                  <div className="absolute top-4 left-10 w-24 h-8 bg-white/5 rounded-full blur-md transform -rotate-12 pointer-events-none" />
                  
                  {/* SVG Concentric Target rings */}
                  <svg className="w-full h-full max-w-full max-h-full" viewBox="0 0 300 300">
                    <defs>
                      <radialGradient id="target-gradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#2c3322" stopOpacity="1" />
                        <stop offset="100%" stopColor="#1b2014" stopOpacity="1" />
                      </radialGradient>
                    </defs>

                    {/* Concentric rings */}
                    {[150, 135, 120, 105, 90, 75, 60, 45, 30, 15].map((r) => {
                      const isBlackArea = r <= 60;
                      return (
                        <circle
                          key={r}
                          cx="150"
                          cy="150"
                          r={r}
                          fill={isBlackArea ? "url(#target-gradient)" : "transparent"}
                          stroke={isBlackArea ? "#ffffff30" : "#0f172a15"}
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Ring number labels */}
                    {[135, 105, 75, 45].map((r, i) => (
                      <g key={r} opacity="0.4" className="text-[7px] font-mono font-bold" fill={r <= 60 ? "#ffffff" : "#0f172a"}>
                        <text x="151" y={150 - r + 6}>{10 - (i * 2 + 1)}</text>
                        <text x="151" y={150 + r - 2}>{10 - (i * 2 + 1)}</text>
                        <text x={150 - r + 2} y="152">{10 - (i * 2 + 1)}</text>
                        <text x={150 + r - 6} y="152">{10 - (i * 2 + 1)}</text>
                      </g>
                    ))}

                    {/* Center point pinhead (The 10.9 spot) */}
                    <circle cx="150" cy="150" r="1.5" fill="#f59e0b" />

                    {/* Historical Bullet marks logged in this session */}
                    {shots.map((shot, idx) => (
                      <g key={shot.id} className="animate-ping-once">
                        <circle
                          cx={150 + shot.x * 3.4}
                          cy={150 + shot.y * 3.4}
                          r="5.5"
                          fill="#3b82f6"
                          opacity={idx === 0 ? "0.85" : "0.35"}
                        />
                        <circle
                          cx={150 + shot.x * 3.4}
                          cy={150 + shot.y * 3.4}
                          r="3"
                          fill={idx === 0 ? "#f59e0b" : "#cbd5e1"}
                          stroke="#ffffff"
                          strokeWidth="0.75"
                        />
                      </g>
                    ))}

                    {/* The LIVE wandering sight reticle overlay */}
                    <g transform={`translate(${150 + driftX}, ${150 + driftY})`}>
                      <circle cx="0" cy="0" r="16" fill="transparent" stroke="#ef4444" strokeWidth="1.5" className="animate-pulse" />
                      <circle cx="0" cy="0" r="1" fill="#ef4444" />
                      <line x1="-22" y1="0" x2="-8" y2="0" stroke="#ef4444" strokeWidth="1" />
                      <line x1="8" y1="0" x2="22" y2="0" stroke="#ef4444" strokeWidth="1" />
                      <line x1="0" y1="-22" x2="0" y2="-8" stroke="#ef4444" strokeWidth="1" />
                      <line x1="0" y1="8" x2="0" y2="22" stroke="#ef4444" strokeWidth="1" />
                    </g>
                  </svg>
                  
                  {/* Stance status overlay */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/75 backdrop-blur-md rounded-xl border border-white/10 text-[9px] font-mono uppercase tracking-widest font-semibold flex items-center gap-1.5 text-white">
                    <span className={`h-2.5 w-2.5 rounded-full ${isHoldBreath ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-amber-500 animate-pulse'}`} />
                    <span>{isHoldBreath ? "Breath Locked (Steady)" : "Breathing (Drift High)"}</span>
                  </div>
                </div>

                {/* Dynamic Alignment / Control Area */}
                <div className="w-full mt-6 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    {/* Breath lock toggle */}
                    <button
                      onMouseDown={() => setIsHoldBreath(true)}
                      onMouseUp={() => setIsHoldBreath(false)}
                      onTouchStart={() => setIsHoldBreath(true)}
                      onTouchEnd={() => setIsHoldBreath(false)}
                      className={`flex-1 py-3 px-5 rounded-2xl border text-xs font-bold uppercase tracking-wider transition-all shadow-sm select-none ${
                        isHoldBreath
                          ? "bg-emerald-500 border-emerald-600 text-white shadow-md"
                          : "bg-white border-linen-300 text-forest-800 hover:bg-linen-100"
                      }`}
                    >
                      {isHoldBreath ? "RELEASE BREATH" : "HOLD BREATH (Press & Hold)"}
                    </button>

                    {/* Release Trigger / Fire button */}
                    <button
                      onClick={handleFireShot}
                      className="flex-1 py-3 px-5 bg-sage-500 hover:bg-sage-600 text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                    >
                      <Crosshair className="w-4.5 h-4.5" />
                      RELEASE TRIGGER (FIRE)
                    </button>
                  </div>
                  <p className="text-[10px] text-forest-500 font-sans italic leading-none">
                    Tip: Press &amp; Hold &quot;HOLD BREATH&quot; to steady your sights before firing!
                  </p>
                </div>
              </div>

              {/* Right Side: Scorecard & Diagnostics Dashboard */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                
                {/* Last Shot Score Board */}
                <div className="p-6 rounded-3xl bg-white border border-linen-200 shadow-md text-left relative overflow-hidden flex-grow flex flex-col justify-between">
                  <div className="absolute top-0 right-0 p-4 opacity-5 text-sage-500 pointer-events-none">
                    <Award className="w-24 h-24" />
                  </div>

                  <div>
                    <h4 className="font-serif text-sm font-bold text-forest-500 uppercase tracking-wider mb-4">REAL-TIME DIAGNOSTIC CARD</h4>
                    
                    {lastScore !== null ? (
                      <div className="space-y-3">
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-5xl font-extrabold text-forest-900 leading-none">{lastScore}</span>
                          <span className="text-xs font-mono font-bold text-sage-600 uppercase">/ 10.9 Max</span>
                        </div>
                        <p className="text-xs font-semibold text-forest-800 leading-relaxed font-sans">{scoreMessage}</p>
                      </div>
                    ) : (
                      <div className="py-10 text-center space-y-3 border-2 border-dashed border-linen-200 rounded-2xl">
                        <Target className="w-10 h-10 text-linen-400 mx-auto stroke-[1.25]" />
                        <p className="text-xs text-forest-500 font-sans">Ready for live diagnostic trial. Align sights and trigger.</p>
                      </div>
                    )}
                  </div>

                  {/* Quick stats grid */}
                  <div className="grid grid-cols-3 gap-3 pt-6 border-t border-linen-100/80 mt-6 text-center">
                    <div className="bg-linen-50 rounded-xl p-2.5 border border-linen-100">
                      <span className="block text-[9px] font-mono text-forest-500 uppercase">Shots</span>
                      <span className="font-serif font-bold text-base text-forest-900">{shots.length}</span>
                    </div>
                    <div className="bg-linen-50 rounded-xl p-2.5 border border-linen-100">
                      <span className="block text-[9px] font-mono text-forest-500 uppercase">Avg Ring</span>
                      <span className="font-serif font-bold text-base text-forest-900">
                        {shots.length > 0
                          ? (shots.reduce((acc, curr) => acc + curr.score, 0) / shots.length).toFixed(1)
                          : "0.0"}
                      </span>
                    </div>
                    <div className="bg-linen-50 rounded-xl p-2.5 border border-linen-100">
                      <span className="block text-[9px] font-mono text-forest-500 uppercase">Best Shot</span>
                      <span className="font-serif font-bold text-base text-forest-900">
                        {shots.length > 0 ? Math.max(...shots.map(s => s.score)).toFixed(1) : "0.0"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Historical Shot List Ledger */}
                <div className="p-6 rounded-3xl bg-white border border-linen-200 shadow-md text-left flex flex-col justify-between h-[250px]">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-serif text-xs font-bold text-forest-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Monitor className="w-4 h-4 text-sage-500" />
                      Session Ledger
                    </h4>
                    {shots.length > 0 && (
                      <button
                        onClick={handleResetSimulator}
                        className="text-[10px] font-mono uppercase text-red-500 hover:text-red-600 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Clear Log
                      </button>
                    )}
                  </div>

                  <div className="flex-grow overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                    {shots.length > 0 ? (
                      shots.map((shot, idx) => (
                        <div key={shot.id} className="flex justify-between items-center p-2.5 bg-linen-50/50 border border-linen-200/50 rounded-xl text-xs">
                          <div className="flex items-center gap-2">
                            <span className="h-5 w-5 rounded-full bg-sage-500/10 text-sage-700 text-[10px] font-mono font-bold flex items-center justify-center">
                              {shots.length - idx}
                            </span>
                            <span className="text-forest-500 truncate max-w-[140px] sm:max-w-xs">{shot.feedback}</span>
                          </div>
                          <span className="font-serif font-bold text-forest-900 text-sm">
                            {shot.score >= 10.4 ? "⭐ " : ""}{shot.score.toFixed(1)}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex items-center justify-center text-[11px] text-forest-400 font-mono italic">
                        No shots logged yet.
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic inquiry form section */}
        <div className="mt-24 max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-linen-50 border border-linen-200 shadow-lg text-left relative">
          <div className="absolute top-0 right-10 transform -translate-y-1/2 px-4 py-1.5 bg-sage-500 text-white rounded-full text-[10px] font-mono tracking-widest uppercase font-semibold">
            Range Inquiry
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-2xl bg-sage-50 text-sage-600 border border-sage-100">
              <Sparkles className="w-5 h-5 text-sage-500 animate-pulse" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900">
                Register for Training Orientation
              </h4>
              <p className="text-xs text-forest-500 font-sans mt-0.5">Secure your initial session slot with our master range officer.</p>
            </div>
          </div>

          {inquirySubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-850 text-center"
            >
              <h5 className="font-serif font-bold text-lg mb-2">Inquiry Logged Successfully!</h5>
              <p className="text-xs font-sans">Our shooting master registrar will reach out to you within 24 business hours to book your physical target lane trial.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Shooter Name</label>
                  <input
                    type="text"
                    required
                    value={shooterName}
                    onChange={(e) => setShooterName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-white border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Contact Number</label>
                  <input
                    type="tel"
                    required
                    value={shooterPhone}
                    onChange={(e) => setShooterPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-white border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Preferred Course Tier</label>
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-white border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-medium"
                >
                  {programs.map((p, idx) => (
                    <option key={idx} value={p.title}>{p.title}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-sage-500 hover:bg-sage-600 text-white font-bold rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                Send Slot Request
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
