import { motion } from "motion/react";
import { ShieldCheck, Award, Users, MapPin, Check, GraduationCap, Compass, Shield } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: ShieldCheck,
      title: "TNSA & NRAI Affiliation",
      desc: "Our shooting academy is officially recognized by the Tamil Nadu Shooting Association and the National Rifle Association of India, qualifying our students directly for official state and national championship competitions.",
    },
    {
      icon: Award,
      title: "Mental & Physical Rigor",
      desc: "Sports shooting builds unmatched concentration, mental stillness, cardiovascular core control, and emotional balance. We emphasize breathing control, steady postures, and positive athletic sports psychology.",
    },
    {
      icon: Users,
      title: "Elite Coaching Team",
      desc: "Train under senior, state-certified rifle and pistol coaches with years of competitive and tactical experience. Receive individual performance logs and sight calibration support.",
    },
    {
      icon: MapPin,
      title: "State-Of-The-Art Range",
      desc: "Located on the beautiful Nehru Arts and Science College campus in Coimbatore, Tamil Nadu, we provide a fully air-conditioned, temperature-controlled, dust-free indoor shooting environment.",
    },
  ];

  return (
    <section id="about" className="py-28 bg-white relative overflow-hidden border-t border-linen-200">
      
      {/* Decorative background gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-sage-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-linen-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Title Block with premium line details */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-sage-600 block mb-3">
            ESTABLISHED SPORTS EXCELLENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest-900">
            Nurturing Olympic Aspirants &amp; Disciplined Shooters
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-8 bg-linen-200"></span>
            <span className="h-2 w-2 rounded-full bg-sage-500"></span>
            <span className="h-px w-8 bg-linen-200"></span>
          </div>
        </div>

        {/* Core Description Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          
          {/* Left Column (Covers Narrative & Custom Stat Cards) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-5">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 leading-tight">
                Established under the Nehru Group with a Vision of National Pride
              </h3>
              <p className="text-forest-800/90 leading-relaxed font-sans text-sm sm:text-base">
                Founded under the aegis of the esteemed <strong>Nehru Group of Institutions (NGI)</strong>, the Nehru College Rifle Club in Coimbatore stands as a premier sports shooting institution in Tamil Nadu. Our range provides absolute technical excellence, training both collegiate students and aspiring public shooters to master the Olympic disciplines of 10m Air Rifle and Air Pistol.
              </p>
              <p className="text-forest-800/90 leading-relaxed font-sans text-sm sm:text-base">
                Sports shooting is not merely about pulling a trigger—it is a supreme test of self-discipline, mental isolation, and synchronized muscle control. At Nehru College Rifle Club, we have designed an eco-system where patience is forged, attention spans are amplified, and target precision becomes second nature.
              </p>
            </div>
            
            {/* Elegant premium stat widgets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-linen-50 border border-linen-200/80 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl text-sage-500 border border-linen-100 shadow-xs flex-shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-serif text-2xl font-bold text-forest-900">100%</span>
                  <span className="text-[11px] text-forest-500 uppercase tracking-wider font-mono font-bold">Safety Compliance</span>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-linen-50 border border-linen-200/80 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl text-sage-500 border border-linen-100 shadow-xs flex-shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-serif text-2xl font-bold text-forest-900">2018+</span>
                  <span className="text-[11px] text-forest-500 uppercase tracking-wider font-mono font-bold">Legacy of Training</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (The Plaque Card) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-linen-100/50 rounded-3xl filter blur-xl transform rotate-2 pointer-events-none" />
            
            <div className="relative p-8 sm:p-10 rounded-3xl bg-white border border-linen-200 shadow-xl text-left">
              <div className="absolute top-0 right-10 transform -translate-y-1/2 px-4 py-1.5 bg-sage-500 text-white rounded-full text-[10px] font-mono tracking-widest uppercase font-semibold">
                Official Affiliations
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-2xl bg-sage-50 text-sage-600 border border-sage-100">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-forest-900">
                  Affiliation Credentials
                </h4>
              </div>

              <ul className="space-y-5">
                {[
                  "Recognized training partner of the Tamil Nadu Shooting Association (TNSA).",
                  "Coaching program modeled strictly under the National Rifle Association of India (NRAI) framework.",
                  "Authorizes active members to participate in Inter-Collegiate, District, State, and South Zone shooting trials."
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <div className="h-5 w-5 rounded-full bg-sage-500/10 flex items-center justify-center text-sage-600 flex-shrink-0 mt-0.5 border border-sage-500/20">
                      <Check className="w-3 h-3 stroke-[3px]" />
                    </div>
                    <span className="text-xs sm:text-sm text-forest-800 font-sans leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-linen-100 text-[11px] text-forest-500 font-mono text-center">
                Nehru Arts & Science College Campus, Coimbatore
              </div>
            </div>
          </div>
        </div>

        {/* Premium Feature Grid (Four Bento Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6.5 rounded-3xl bg-linen-50/50 border border-linen-200/60 hover:bg-white hover:border-sage-500/30 hover:shadow-md transition-all duration-300 group text-left flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="p-3 rounded-2xl bg-white border border-linen-200 text-sage-500 w-fit mb-5 group-hover:bg-sage-500 group-hover:text-white group-hover:border-sage-600 shadow-sm transition-all duration-300">
                  <card.icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2 group-hover:text-sage-600 transition-colors duration-300">
                  {card.title}
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-forest-500 leading-relaxed font-sans mt-2">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
