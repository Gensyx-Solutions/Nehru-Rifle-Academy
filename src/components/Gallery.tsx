import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, X, Image as ImageIcon, Camera, ZoomIn } from "lucide-react";

// Import existing and newly generated image assets
import rangeHero from "../assets/images/rifle_range_hero_1782879743221.jpg";
import shooterAction from "../assets/images/rifle_shooter_action_1782879755919.jpg";
import coachingFocus from "../assets/images/coaching_focus_1782881845480.jpg";
import rangeElectronics from "../assets/images/range_electronics_1782881860385.jpg";
import championshipMedals from "../assets/images/championship_medals_1782881872155.jpg";

interface GalleryItem {
  id: string;
  title: string;
  category: "range" | "gear" | "achievement";
  src: string;
  desc: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<"all" | "range" | "gear" | "achievement">("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "g1",
      title: "10m Climate-Controlled Range",
      category: "range",
      src: rangeHero,
      desc: "Our fully air-conditioned and dust-free indoor range at the Coimbatore campus, optimized for Olympic training."
    },
    {
      id: "g2",
      title: "Olympic Athlete Alignment",
      category: "gear",
      src: shooterAction,
      desc: "Senior shooter calibrating breathing pattern and posture alignment under coach supervision."
    },
    {
      id: "g3",
      title: "Precision Diopter Sights",
      category: "gear",
      src: coachingFocus,
      desc: "Close-up of micrometric sight calibration on high-performance match air rifles."
    },
    {
      id: "g4",
      title: "Sius Ascor Electronic Systems",
      category: "range",
      src: rangeElectronics,
      desc: "Computerized electronic target arrays rendering shot accuracy coordinates down to 0.1 decimal places."
    },
    {
      id: "g5",
      title: "Championship Honors",
      category: "achievement",
      src: championshipMedals,
      desc: "Gold and silver medals earned by our collegiate shooters at state-level TNSA and national NRAI matches."
    }
  ];

  const filteredItems = activeFilter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-28 bg-white relative overflow-hidden border-t border-linen-200">
      
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-sage-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-sage-600 block mb-3">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest-900">
            Academy Image Gallery
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-8 bg-linen-200"></span>
            <span className="h-2 w-2 rounded-full bg-sage-500"></span>
            <span className="h-px w-8 bg-linen-200"></span>
          </div>

          {/* Filter Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {[
              { id: "all", label: "All Assets" },
              { id: "range", label: "The Range" },
              { id: "gear", label: "Weapons & Gear" },
              { id: "achievement", label: "Medals & Honors" }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id as any)}
                className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeFilter === filter.id
                    ? "bg-sage-500 text-white shadow-md"
                    : "bg-linen-100/55 border border-linen-200 text-forest-600 hover:text-forest-900 hover:bg-linen-100"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative rounded-3xl overflow-hidden border border-linen-200 bg-linen-50 shadow-sm cursor-pointer aspect-[4/3]"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glass Hover Overlay */}
                <div className="absolute inset-0 bg-forest-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="p-4 bg-white/95 rounded-2xl border border-linen-150 shadow-lg text-center flex flex-col items-center gap-2 max-w-[80%] scale-90 group-hover:scale-100 transition-transform duration-300">
                    <div className="p-2 bg-sage-500 text-white rounded-xl">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-forest-900 text-xs sm:text-sm">{item.title}</h4>
                      <span className="text-[10px] font-mono text-sage-600 uppercase tracking-widest font-bold mt-1 block">
                        {item.category === "range" ? "Facilities" : item.category === "gear" ? "Hardware" : "Championship"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal view */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-forest-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              onClick={() => setSelectedItem(null)}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl w-full bg-white rounded-[2rem] overflow-hidden shadow-2xl text-left border border-linen-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:h-[480px]">
                    <img
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="md:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-700 text-[10px] font-mono font-bold uppercase tracking-wider">
                        <ImageIcon className="w-3.5 h-3.5 text-sage-500" />
                        {selectedItem.category === "range" ? "Range Facilities" : selectedItem.category === "gear" ? "Olympic Hardware" : "Club Achievements"}
                      </span>
                      
                      <h3 className="font-serif text-2xl font-bold text-forest-900 leading-tight">
                        {selectedItem.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-forest-500 font-sans leading-relaxed">
                        {selectedItem.desc}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-linen-150 flex items-center gap-2.5 text-[10px] text-forest-500 font-mono">
                      <Camera className="w-4 h-4 text-sage-400" />
                      <span>Official Nehru Rifle Club media repository</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
