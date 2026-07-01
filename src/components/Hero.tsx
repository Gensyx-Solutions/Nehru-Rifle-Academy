import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Crosshair, 
  Award, 
  Shield, 
  Target, 
  MapPin, 
  Zap, 
  Compass, 
  Dumbbell, 
  ShieldCheck, 
  ChevronRight, 
  Cpu, 
  Eye, 
  HelpCircle, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import heroBg from "../assets/images/rifle_range_hero_1782879743221.jpg";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

interface QuizQuestion {
  question: string;
  options: { label: string; score: number; tip: string }[];
}

export default function Hero({ onNavigate }: HeroProps) {
  // Interactive Gear Tab State
  const [selectedGear, setSelectedGear] = useState("walther");

  // Interactive Quiz State
  const [quizStep, setQuizStep] = useState(0);
  const [totalQuizScore, setTotalQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showExplanation, setShowExplanation] = useState<number | null>(null);

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What is your primary gaze focal point when releasing a competitive 10m shot?",
      options: [
        { label: "The dark center target bullseye to lock in the target shape", score: 4, tip: "Common mistake! Staring at the bullseye causes your sight alignment to blur, causing wider groupings." },
        { label: "The front sight foresight element, letting the target bullseye blur slightly", score: 10, tip: "Correct! Standard ISSF training emphasizes visual focus on the foresight ring. Sight alignment is paramount." },
        { label: "The electronic SIUS score screen to track intermediate deviation", score: 2, tip: "Looking away early ruins your follow-through and triggers alignment failure." }
      ]
    },
    {
      question: "How should breathing be coordinated leading up to the trigger release?",
      options: [
        { label: "Inhale continuously to pump oxygen right as you squeeze", score: 3, tip: "Inhaling moves your thoracic cavity, causing the barrel to rise dynamically." },
        { label: "Exhale halfway, pause breathing naturally, relax chest muscles, and release", score: 10, tip: "Spot on! The natural respiratory pause (4-8 seconds) is the steadiest window for shot release." },
        { label: "Hold a deep breath with full abdominal lock and heavy chest tension", score: 5, tip: "Too much oxygen retention raises heart rate and increases muscular tremors." }
      ]
    },
    {
      question: "When a flyer (9.1 shot) occurs during a match, what is your immediate mental reset?",
      options: [
        { label: "Lower the rifle entirely, reset posture, breathe naturally, and restart visual routine", score: 10, tip: "Perfect! Resetting breaks the cycle of consecutive bad shots and stabilizes mental load." },
        { label: "Fire the next shot as quickly as possible to override the previous error", score: 2, tip: "Hasty shooting under stress almost always leads to further alignment flyers." },
        { label: "Adjust the windage and elevation click diopters immediately on the rifle", score: 5, tip: "Premature adjustments without verifying grouping consistency is risky." }
      ]
    }
  ];

  const handleQuizAnswer = (optionIdx: number, score: number) => {
    const newAnswers = [...quizAnswers, optionIdx];
    setQuizAnswers(newAnswers);
    setTotalQuizScore(prev => prev + score);
    setShowExplanation(optionIdx);
  };

  const nextQuizQuestion = () => {
    setShowExplanation(null);
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setTotalQuizScore(0);
    setQuizAnswers([]);
    setQuizCompleted(false);
    setShowExplanation(null);
  };

  const gearCatalog = {
    walther: {
      name: "Walther LG400 Alutec",
      type: "Match Air Rifle (Olympic Class)",
      desc: "German engineered pre-charged pneumatic match rifle. Fitted with high-precision pressure regulators, carbon fiber barrel jackets, and micro-adjustable multi-link mechanical triggers.",
      specs: ["Calibre: 4.5 mm (.177)", "System: Compressed Air (200 bar)", "Trigger Weight: 50g to 120g adjustable", "Weight: 4.3 kg"],
      highlight: "Equipped with magnetic absorber system to eliminate post-shot recoil vibration."
    },
    fwb: {
      name: "Feinwerkbau 800 W",
      type: "Match Air Rifle (Hybrid Wood/Alloy)",
      desc: "An elite combination of hand-selected laminate timber and high-strength aluminum structure. Features revolutionary internal chamber dampening and optimal cheek-piece flexibility.",
      specs: ["Calibre: 4.5 mm (.177)", "System: Compressed Air (200 bar)", "Sight Radius: 610 - 830 mm", "Total Length: 1100 mm"],
      highlight: "Anatomic stock adjustments for perfect center-of-gravity tuning."
    },
    sius: {
      name: "Sius Ascor LaserScore",
      type: "Electronic Target Telemetry",
      desc: "Official ISSF laser-telemetry detection target system. Eliminates physical paper targets by utilizing optical light barriers to capture bullet coordinates to 0.05mm precision.",
      specs: ["Detection: Multi-axis Laser Beams", "Accuracy: ± 0.05 mm", "Standard: ISSF Phase III Certified", "Output: Real-time display interface"],
      highlight: "Enables instant shot plotting, velocity calculation, and training metrics mapping."
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-20 bg-gradient-to-b from-linen-50 via-linen-50 to-linen-100/40">
      
      {/* Exquisite targets pattern in background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none overflow-hidden select-none">
        {/* Concentric target lines in background */}
        <div className="absolute right-[-10%] top-[10%] w-[600px] h-[600px] border border-sage-500/10 rounded-full flex items-center justify-center">
          <div className="w-[450px] h-[450px] border border-sage-500/10 rounded-full flex items-center justify-center">
            <div className="w-[300px] h-[300px] border border-sage-500/10 rounded-full flex items-center justify-center">
              <div className="w-[150px] h-[150px] border border-sage-500/10 rounded-full flex items-center justify-center">
                <div className="w-[40px] h-[40px] bg-sage-500/5 rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[-5%] bottom-[-5%] w-[500px] h-[500px] border border-sage-500/10 rounded-full flex items-center justify-center">
          <div className="w-[350px] h-[350px] border border-sage-500/10 rounded-full flex items-center justify-center">
            <div className="w-[200px] h-[200px] border border-sage-500/10 rounded-full flex items-center justify-center">
              <div className="w-[80px] h-[80px] bg-sage-500/5 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Typography & Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Luxury Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-linen-200 text-sage-600 text-[10px] sm:text-[11px] font-mono tracking-widest font-bold uppercase shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sage-500"></span>
                </span>
                <span>TNSA & NRAI APPROVED INDOOR AC RANGE</span>
              </div>

              {/* Sophisticated Editorial Headline */}
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-forest-900 leading-[1.1]">
                NEHRU COLLEGE
                <span className="block mt-1 font-serif italic text-sage-500 font-medium">
                  RIFLE CLUB
                </span>
              </h1>

              {/* Subtitle with premium line-height */}
              <p className="text-sm sm:text-base md:text-lg text-forest-800/80 max-w-xl leading-relaxed font-sans">
                Unleash peak focus, physical control, and competitive accuracy. Train at Coimbatore&apos;s elite 10m indoor shooting facility equipped with professional coaches and Olympic-grade targets.
              </p>
            </motion.div>

            {/* Action buttons with custom glow and shadow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={() => onNavigate("training")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-sage-500 hover:bg-sage-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:shadow-sage-500/10 active:scale-95 transition-all duration-300 cursor-pointer text-sm tracking-wide"
              >
                Explore Training
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate("match")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-linen-200 hover:border-sage-500/30 hover:bg-linen-50/50 text-forest-900 font-semibold rounded-full shadow-sm hover:shadow-md active:scale-95 transition-all duration-300 cursor-pointer text-sm tracking-wide"
              >
                Match Center
                <Crosshair className="w-4 h-4 text-sage-500" />
              </button>
            </motion.div>

            {/* Floating Location indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-2 text-xs font-mono text-forest-500 pt-2"
            >
              <MapPin className="w-4 h-4 text-sage-400" />
              <span>Coimbatore Campus, Tamil Nadu, India</span>
            </motion.div>
          </div>

          {/* Right Column: Dynamic Stacked Image Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square sm:aspect-[4/5] lg:aspect-auto lg:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src={heroBg}
                alt="Olympic 10m Shooting Arena"
                className="w-full h-full object-cover scale-102 hover:scale-105 transition-all duration-[8s]"
                referrerPolicy="no-referrer"
              />
              {/* Subtle forest green overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent pointer-events-none" />

              {/* Floating Badge on image */}
              <div className="absolute top-6 right-6 px-4 py-2 bg-white/95 backdrop-blur-md rounded-2xl border border-linen-200 text-forest-900 text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                10m ISSF Certified
              </div>

              {/* Floating Card inside Image overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/90 backdrop-blur-md rounded-2xl border border-linen-100/50 shadow-lg text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sage-500 text-white rounded-xl">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-forest-900 text-sm">State-of-the-Art Hardware</h4>
                    <p className="text-[11px] text-forest-500">Equipped with computerized Sius Ascor target arrays</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Behind Offset decorative frame */}
            <div className="absolute -inset-2 border border-sage-500/20 rounded-[3.25rem] -z-10 pointer-events-none transform rotate-1 translate-x-2 translate-y-2 hidden sm:block" />
          </div>

        </div>

        {/* Feature Cards Bento Grid */}
        <div className="mt-20">
          <div className="text-left mb-6">
            <h3 className="font-serif text-xs font-bold uppercase tracking-widest text-sage-600">
              ACADEMY AT A GLANCE
            </h3>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5"
          >
            {[
              {
                icon: Target,
                val: "10+",
                label: "Target Lanes",
                desc: "Equipped with climate-controlled indoor shooting alleys",
                accent: "bg-sage-50 text-sage-600 border-sage-100"
              },
              {
                icon: Crosshair,
                val: "Electronic",
                label: "Sius Ascor Tech",
                desc: "Real-time computerized scoring maps & diagnostic tools",
                accent: "bg-linen-50 text-forest-900 border-linen-200"
              },
              {
                icon: Award,
                val: "State & National",
                label: "Championship Lineage",
                desc: "Proven track record of medals won by trainee marksmen",
                accent: "bg-white text-sage-600 border-linen-200"
              },
              {
                icon: Shield,
                val: "Certified",
                label: "ISSF Coaches",
                desc: "Professional trainers guiding stances and breathing routines",
                accent: "bg-linen-100/50 text-forest-900 border-linen-200"
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl border border-linen-200 shadow-sm hover:shadow-md hover:border-sage-500/30 transition-all duration-300 text-left flex flex-col justify-between h-48 bg-white"
              >
                <div>
                  <div className={`p-2.5 rounded-2xl w-fit mb-4 border ${stat.accent}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="font-serif text-xl font-bold text-forest-900 leading-tight">
                    {stat.val}
                  </div>
                  <div className="text-xs font-bold text-forest-800 tracking-wide mt-1">
                    {stat.label}
                  </div>
                </div>
                <div className="text-[11px] text-forest-500 leading-relaxed mt-2 border-t border-linen-100/50 pt-2">
                  {stat.desc}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* NEW SECTION 1: Core Pillars of Professional Marksmanship */}
        <div className="mt-28 py-16 border-t border-linen-200">
          <div className="max-w-3xl text-left mb-12">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full border border-sage-100">
              Training Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-900 mt-4 tracking-tight leading-tight">
              The Golden Triad of <span className="italic text-sage-500 font-normal">Olympic Shooting</span>
            </h2>
            <p className="text-sm sm:text-base text-forest-800/75 mt-3 leading-relaxed">
              Achieving the center 10.9 ring demands absolute synthesis of the body, weapon system, and psyche. Our academy curriculum is founded upon three distinct technical pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Compass,
                title: "Postural & Skeletal Stablity",
                desc: "Optimizing the skeletal frame stance to eliminate muscle strain. Trainees master zero-point gravity alignment, bone-support loading, and custom weight distribution ratios so the rifle is sustained effortlessly.",
                stat: "0.0mm Deviation Guide"
              },
              {
                icon: Dumbbell,
                title: "Cardiorespiratory Modulation",
                desc: "Targeting physical control via specialized biofeedback. Marksmen learn how to cycle their resting breath rate down to 50-60 BPM and timing the release trigger precisely within their natural respiratory pause.",
                stat: "Natural Pause Mastery"
              },
              {
                icon: ShieldCheck,
                title: "Tactical Cognitive Fortitude",
                desc: "Acquiring match-level psychological armor. We train athletes in neuro-visual tracking, reaction suppression drills, and sensory isolation methods to neutralize ambient noise in high-pressure tournaments.",
                stat: "NRAI Match Mental Prep"
              }
            ].map((pillar, idx) => (
              <div 
                key={idx}
                className="group relative p-8 rounded-3xl bg-white border border-linen-200/80 hover:border-sage-500/30 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-linen-50 text-sage-500 rounded-2xl w-fit group-hover:bg-sage-500 group-hover:text-white transition-all duration-300">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-forest-900 mt-6 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-forest-500 mt-3 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-linen-100 flex items-center justify-between text-[11px] font-mono font-bold text-sage-600">
                  <span>{pillar.stat}</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NEW SECTION 2: The Interactive Gear Vault */}
        <div className="mt-20 py-16 rounded-3xl bg-white border border-linen-200 p-8 sm:p-12 shadow-sm text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 text-sage-500 pointer-events-none">
            <Cpu className="w-56 h-56" />
          </div>

          <div className="max-w-3xl">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full border border-sage-100">
              Elite Equipment Showcase
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-900 mt-4 tracking-tight leading-tight">
              Olympic-Grade <span className="italic text-sage-500 font-normal">Hardware & Telemetry</span>
            </h2>
            <p className="text-sm text-forest-500 mt-3 max-w-xl">
              We supply state-of-the-art match air rifles and live electronic feedback targets to our student marksmen. Explore the dynamic inventory below.
            </p>
          </div>

          {/* Interactive tabs */}
          <div className="flex flex-wrap gap-2 mt-8 border-b border-linen-200 pb-4">
            <button
              onClick={() => setSelectedGear("walther")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                selectedGear === "walther"
                  ? "bg-sage-500 text-white shadow-md"
                  : "bg-linen-50 text-forest-600 hover:text-forest-900 hover:bg-linen-100"
              }`}
            >
              Walther LG400
            </button>
            <button
              onClick={() => setSelectedGear("fwb")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                selectedGear === "fwb"
                  ? "bg-sage-500 text-white shadow-md"
                  : "bg-linen-50 text-forest-600 hover:text-forest-900 hover:bg-linen-100"
              }`}
            >
              Feinwerkbau 800 W
            </button>
            <button
              onClick={() => setSelectedGear("sius")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                selectedGear === "sius"
                  ? "bg-sage-500 text-white shadow-md"
                  : "bg-linen-50 text-forest-600 hover:text-forest-900 hover:bg-linen-100"
              }`}
            >
              SIUS Electronic Target
            </button>
          </div>

          {/* Tab Panel contents with animations */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedGear}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-sage-600 block">
                    {gearCatalog[selectedGear as keyof typeof gearCatalog].type}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-forest-900 mt-1">
                    {gearCatalog[selectedGear as keyof typeof gearCatalog].name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-forest-800/80 leading-relaxed">
                  {gearCatalog[selectedGear as keyof typeof gearCatalog].desc}
                </p>

                <div className="bg-linen-50/70 rounded-2xl p-4.5 border border-linen-100/50 flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-sage-500 animate-pulse shrink-0" />
                  <p className="text-xs font-medium text-forest-900">
                    <span className="font-bold">Key Advantage:</span> {gearCatalog[selectedGear as keyof typeof gearCatalog].highlight}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-linen-50 rounded-2xl border border-linen-100 p-6 space-y-4">
                <span className="text-[9px] font-mono font-bold tracking-wider text-forest-500 uppercase block">
                  TECHNICAL SPECS SHEET
                </span>
                <div className="space-y-2.5">
                  {gearCatalog[selectedGear as keyof typeof gearCatalog].specs.map((spec, i) => (
                    <div key={i} className="flex justify-between items-center text-xs py-2 border-b border-linen-200/50 last:border-0">
                      <span className="text-forest-500">{spec.split(":")[0]}</span>
                      <span className="font-mono font-bold text-forest-900">{spec.split(":")[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* NEW SECTION 3: The Marksman's Career Journey */}
        <div className="mt-28 py-16 border-t border-linen-200">
          <div className="max-w-3xl text-left mb-16">
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full border border-sage-100">
              The Athlete Path
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-900 mt-4 tracking-tight leading-tight">
              The Roadmap to <span className="italic text-sage-500 font-normal">National Glory</span>
            </h2>
            <p className="text-sm text-forest-800/75 mt-2 max-w-xl">
              We guide students with no prior experience through an architectural 4-stage progression path toward NRAI and state championships.
            </p>
          </div>

          <div className="relative border-l border-linen-200 ml-4 sm:ml-8 pl-8 sm:pl-12 space-y-12 text-left">
            {[
              {
                step: "01",
                title: "Safety Drills & Structural Alignment",
                time: "Weeks 1 - 4",
                desc: "Developing respect for the weapon system. Trainees start with dry-fire trigger drills, safety lockouts, proper range etiquette, and adjusting their initial standing balance framework."
              },
              {
                step: "02",
                title: "Foresight Grouping & Sight-Picture Lock",
                time: "Weeks 5 - 12",
                desc: "Transitioning to live 10m pellet firing. Focus shifts entirely to trigger squeeze uniformity, follow-through holds (2-3 seconds after shot), and reducing dispersion to solid groupings."
              },
              {
                step: "03",
                title: "SIUS Electronic Telemetry Analysis",
                time: "Months 3 - 6",
                desc: "Utilizing laser plotting systems. Student scores are tracked digitally to pinpoint micro-tremors, posture drifts, and breath-lock timing deviations to refine alignment."
              },
              {
                step: "04",
                title: "NRAI Championship & Team Selection",
                time: "Months 6+",
                desc: "Entering pre-qualification matches. Elite trainees represent Nehru College in District, State, and National Rifle Association of India (NRAI) zonal selection trials."
              }
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[53px] sm:-left-[69px] top-1.5 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white border-2 border-linen-200 group-hover:border-sage-500 flex items-center justify-center font-serif text-xs font-bold text-forest-500 group-hover:text-sage-500 transition-all duration-300 shadow-sm">
                  {item.step}
                </div>

                <div className="space-y-1.5 max-w-3xl">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sage-500 bg-sage-50 px-2.5 py-0.5 rounded-full border border-sage-100">
                    {item.time}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-forest-900 group-hover:text-sage-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-forest-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NEW SECTION 4: Interactive Focus & Concentration Self-Assessment */}
        <div className="mt-28 mb-12 py-16 border-t border-linen-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full border border-sage-100">
                  Interactive Evaluation
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-900 mt-4 tracking-tight leading-tight">
                  Evaluate Your <span className="italic text-sage-500 font-normal">Focus Index</span>
                </h2>
              </div>
              <p className="text-sm text-forest-800/80 leading-relaxed">
                Olympic marksmen operate in highly synchronized sensory loops. Take this simple 3-question visual scenario assessment to measure your raw concentration alignment and learn key shooting instincts.
              </p>
              
              <div className="p-5 rounded-2xl bg-linen-50 border border-linen-200 space-y-3">
                <div className="flex gap-2 items-start text-xs text-forest-500">
                  <HelpCircle className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" />
                  <p>Our computerized evaluation provides immediate biomechanical tips utilized by National Squad coaches.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-linen-200 p-6 sm:p-8 shadow-md relative min-h-[380px] flex flex-col justify-between">
              
              {!quizCompleted ? (
                <div className="space-y-6">
                  {/* Step bar */}
                  <div className="flex justify-between items-center text-[10px] font-mono font-bold text-forest-400">
                    <span>FOCUS ASSESSMENT</span>
                    <span>QUESTION {quizStep + 1} OF {quizQuestions.length}</span>
                  </div>

                  {/* Progress indicator */}
                  <div className="w-full bg-linen-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-sage-500 h-full transition-all duration-300"
                      style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}
                    />
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-forest-900 leading-snug">
                    {quizQuestions[quizStep].question}
                  </h3>

                  {/* Options List */}
                  <div className="space-y-3">
                    {quizQuestions[quizStep].options.map((option, idx) => {
                      const isSelected = quizAnswers[quizStep] === idx;
                      const hasSelectedAny = quizAnswers[quizStep] !== undefined;

                      return (
                        <button
                          key={idx}
                          disabled={hasSelectedAny}
                          onClick={() => handleQuizAnswer(idx, option.score)}
                          className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm font-medium border transition-all flex items-start justify-between gap-3 ${
                            hasSelectedAny 
                              ? isSelected 
                                ? option.score === 10
                                  ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                                  : "bg-red-50 border-red-200 text-red-950"
                                : "bg-white border-linen-100 opacity-60 text-forest-500"
                              : "bg-white border-linen-200 hover:border-sage-500/40 hover:bg-linen-50/50 text-forest-900 cursor-pointer"
                          }`}
                        >
                          <span>{option.label}</span>
                          {hasSelectedAny && isSelected && (
                            <span className="shrink-0">
                              {option.score === 10 ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-red-400" />
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Tip feedback explanation */}
                  {showExplanation !== null && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-2xl text-xs flex gap-2 items-start ${
                        quizQuestions[quizStep].options[showExplanation].score === 10
                          ? "bg-emerald-500/10 text-emerald-950 border border-emerald-500/10"
                          : "bg-amber-500/10 text-amber-950 border border-amber-500/10"
                      }`}
                    >
                      <Eye className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block mb-0.5">
                          {quizQuestions[quizStep].options[showExplanation].score === 10 ? "Coaching Note:" : "Biomechanics Correction:"}
                        </span>
                        <p className="leading-relaxed">{quizQuestions[quizStep].options[showExplanation].tip}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Next question trigger */}
                  {quizAnswers[quizStep] !== undefined && (
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={nextQuizQuestion}
                        className="inline-flex items-center gap-1.5 bg-forest-900 hover:bg-forest-950 text-white font-bold px-5 py-2.5 rounded-full text-xs cursor-pointer transition-all"
                      >
                        {quizStep === quizQuestions.length - 1 ? "Finish Assessment" : "Next Question"}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                </div>
              ) : (
                <div className="text-center py-6 space-y-6 my-auto">
                  <div className="h-14 w-14 rounded-full bg-sage-500/10 text-sage-600 flex items-center justify-center mx-auto">
                    <Award className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-forest-500 font-bold block">
                      YOUR ESTIMATED FOCUS INDEX
                    </span>
                    <h3 className="font-serif text-3xl font-extrabold text-forest-900 leading-none">
                      {Math.round((totalQuizScore / 30) * 100)}% Focus Accuracy
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-forest-500 max-w-md mx-auto leading-relaxed">
                    {totalQuizScore === 30 
                      ? "Elite Instinct! You have a natural intuitive grasp of ISSF front-sight alignment and respiration patterns. You are primed for state-level trials."
                      : totalQuizScore >= 20
                      ? "Excellent Core! You possess proper concentration instincts but can optimize grouping stability via professional biofeedback and trigger release routines."
                      : "Promising Beginner! Your approach relies on bullseye-staring. Our core introductory stance and respiratory coaching will dramatically tighten your groups."}
                  </p>

                  <div className="flex flex-wrap justify-center gap-3 pt-4">
                    <button
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1 bg-white border border-linen-200 text-forest-900 px-5 py-2.5 rounded-full text-xs font-bold hover:bg-linen-50 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-forest-400" />
                      Retake Test
                    </button>
                    <button
                      onClick={() => onNavigate("training")}
                      className="inline-flex items-center gap-1 bg-sage-500 text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-sage-600 shadow-md cursor-pointer"
                    >
                      Explore Suitable Programs
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

