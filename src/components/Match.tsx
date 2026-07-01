import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Calendar, MapPin, Award, CheckCircle, Crosshair, Sparkles, Send, Download } from "lucide-react";

interface Tournament {
  id: string;
  title: string;
  date: string;
  venue: string;
  discipline: string;
  status: "Open" | "Closing Soon" | "Finished";
  fee: string;
}

export default function Match() {
  const [tournaments] = useState<Tournament[]>([
    {
      id: "t1",
      title: "Coimbatore District Rifle Shooting Championship",
      date: "July 12 - July 15, 2026",
      venue: "Nehru College Rifle Range, Coimbatore",
      discipline: "10m Air Rifle & Air Pistol",
      status: "Closing Soon",
      fee: "₹1,200"
    },
    {
      id: "t2",
      title: "Nehru Trophy Inter-Collegiate Shooting Trials",
      date: "August 04 - August 06, 2026",
      venue: "Nehru Arts and Science Campus Arena",
      discipline: "10m Air Rifle",
      status: "Open",
      fee: "Free Entry (Students)"
    },
    {
      id: "t3",
      title: "Tamil Nadu State Olympic Pathway Trials",
      date: "September 20 - September 24, 2026",
      venue: "TNSA Chennai & Coimbatore Range Satellite",
      discipline: "10m Air Pistol & Rifle (ISSF Category)",
      status: "Open",
      fee: "₹2,000"
    }
  ]);

  const [registerSubmitted, setRegisterSubmitted] = useState(false);
  const [ticketData, setTicketData] = useState<{
    name: string;
    phone: string;
    match: string;
    ticketId: string;
    lane: number;
  } | null>(null);

  const [shooterName, setShooterName] = useState("");
  const [shooterPhone, setShooterPhone] = useState("");
  const [shooterWeapon, setShooterWeapon] = useState("Air Rifle");
  const [selectedMatch, setSelectedMatch] = useState(tournaments[0].title);

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (shooterName.trim() && shooterPhone.trim()) {
      const ticket = {
        name: shooterName.trim(),
        phone: shooterPhone.trim(),
        match: selectedMatch,
        ticketId: "NCRC-M-" + Math.floor(1000 + Math.random() * 9000),
        lane: Math.floor(1 + Math.random() * 10)
      };
      setTicketData(ticket);
      setRegisterSubmitted(true);
    }
  };

  const handleReset = () => {
    setRegisterSubmitted(false);
    setTicketData(null);
    setShooterName("");
    setShooterPhone("");
  };

  return (
    <section id="match" className="py-28 bg-linen-50 relative overflow-hidden border-t border-linen-200">
      
      {/* Dynamic target in bg */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-sage-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-sage-600 block mb-3">
            COMPETITIVE MARKSMANSHIP
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest-900">
            Tournament Arena &amp; Trials
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-8 bg-linen-200"></span>
            <span className="h-2 w-2 rounded-full bg-sage-500"></span>
            <span className="h-px w-8 bg-linen-200"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Tournaments list */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest-900 text-left mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-sage-500" />
              Upcoming Official Tournaments
            </h3>

            <div className="space-y-4">
              {tournaments.map((t) => (
                <div
                  key={t.id}
                  className="p-6 rounded-2xl bg-white border border-linen-200 shadow-sm hover:shadow-md transition-shadow text-left flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden group"
                >
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-sage-500/10 group-hover:bg-sage-500 transition-colors" />
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider ${
                        t.status === "Closing Soon"
                          ? "bg-red-50 border border-red-200 text-red-700"
                          : "bg-sage-50 border border-sage-200 text-sage-700"
                      }`}>
                        {t.status}
                      </span>
                      <span className="text-[11px] text-forest-500 font-mono font-semibold uppercase">{t.discipline}</span>
                    </div>

                    <h4 className="font-serif font-bold text-base sm:text-lg text-forest-900 leading-snug">
                      {t.title}
                    </h4>

                    <div className="flex flex-col sm:flex-row gap-x-5 gap-y-1.5 text-xs text-forest-600 font-sans">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-sage-500" />
                        {t.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-sage-500" />
                        {t.venue}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 sm:pt-0 flex flex-col items-start sm:items-end flex-shrink-0">
                    <span className="text-[10px] font-mono uppercase text-forest-500">Entry Fee</span>
                    <span className="text-sm font-extrabold text-forest-900 font-serif mb-2">{t.fee}</span>
                    <button
                      onClick={() => {
                        setSelectedMatch(t.title);
                        const el = document.getElementById("match-register-card");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-4 py-1.5 bg-linen-50 border border-linen-200 hover:bg-sage-500 hover:text-white transition-all text-[11px] font-bold rounded-full cursor-pointer shadow-xs"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registrations Form / Pass generator */}
          <div id="match-register-card" className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {!registerSubmitted ? (
                <motion.div
                  key="match-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="p-8 rounded-3xl bg-white border border-linen-200 shadow-xl text-left"
                >
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className="p-2.5 bg-sage-500/10 text-sage-600 rounded-2xl border border-sage-500/20">
                      <Award className="w-5 h-5 text-sage-500" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-forest-900">Tournament Entry Portal</h4>
                      <p className="text-xs text-forest-500 font-sans">Generate your digital match shooter pass.</p>
                    </div>
                  </div>

                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Shooter Full Name</label>
                      <input
                        type="text"
                        required
                        value={shooterName}
                        onChange={(e) => setShooterName(e.target.value)}
                        placeholder="Enter legal tournament name"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">WhatsApp / Contact Number</label>
                      <input
                        type="tel"
                        required
                        value={shooterPhone}
                        onChange={(e) => setShooterPhone(e.target.value)}
                        placeholder="Contact number for SMS clearance"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Weapon &amp; Discipline</label>
                      <select
                        value={shooterWeapon}
                        onChange={(e) => setShooterWeapon(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-medium"
                      >
                        <option value="10m Match Air Rifle">10m Match Air Rifle</option>
                        <option value="10m Match Air Pistol">10m Match Air Pistol</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Select Tournament</label>
                      <select
                        value={selectedMatch}
                        onChange={(e) => setSelectedMatch(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-medium"
                      >
                        {tournaments.map((t, idx) => (
                          <option key={idx} value={t.title}>{t.title}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-sage-500 hover:bg-sage-600 text-white font-bold rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer mt-4"
                    >
                      Register &amp; Generate Pass
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="match-ticket"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="p-8 rounded-3xl bg-forest-950 text-white border border-forest-900 shadow-2xl text-left relative overflow-hidden"
                >
                  {/* Watermark circle targets */}
                  <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-5 text-white pointer-events-none">
                    <Crosshair className="w-64 h-64" />
                  </div>

                  <div className="flex items-center justify-between border-b border-forest-900 pb-5 mb-5">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-sage-400 block uppercase font-bold">NEHRU RIFLE CLUB</span>
                      <h4 className="font-serif font-bold text-base text-white">Shooter Clearance Pass</h4>
                    </div>
                    <div className="p-2 bg-sage-500 text-white rounded-xl">
                      <Trophy className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-4 font-sans text-xs sm:text-sm">
                    <div>
                      <span className="text-[10px] font-mono text-linen-400 uppercase block">Championship Event</span>
                      <span className="font-bold text-white text-sm block leading-relaxed">{ticketData?.match}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-forest-900/60">
                      <div>
                        <span className="text-[10px] font-mono text-linen-400 uppercase block">Shooter Name</span>
                        <span className="font-semibold text-white">{ticketData?.name}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-linen-400 uppercase block">Contact Number</span>
                        <span className="font-mono text-white">{ticketData?.phone}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-forest-900/60">
                      <div>
                        <span className="text-[10px] font-mono text-linen-400 uppercase block">Assigned Lane</span>
                        <span className="font-bold text-sage-400 font-mono text-base">LANE {ticketData?.lane}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-linen-400 uppercase block">Pass ID</span>
                        <span className="font-bold text-sage-400 font-mono">{ticketData?.ticketId}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-dashed border-forest-900 flex items-center justify-between text-[10px] font-mono text-linen-400">
                      <span>Bring original ID proof</span>
                      <span className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle className="w-3.5 h-3.5" /> Checked &amp; Cleared
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-6">
                    <button
                      onClick={() => alert("Championship pass downloaded to simulated system downloads.")}
                      className="flex-grow py-2.5 bg-sage-500 hover:bg-sage-600 text-white font-bold rounded-full text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
                    >
                      <Download className="w-3.5 h-3.5" /> Download PDF Pass
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-4 py-2.5 bg-forest-900 hover:bg-forest-850 text-linen-200 hover:text-white rounded-full text-xs transition-all cursor-pointer font-bold border border-forest-800"
                    >
                      New Register
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
