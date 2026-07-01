import { Target, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-950 border-t border-forest-900 pt-20 pb-10 text-left text-linen-100 relative overflow-hidden">
      
      {/* Decorative target contour rings in the dark footer */}
      <div className="absolute right-0 bottom-0 translate-x-20 translate-y-20 w-80 h-80 border border-sage-500/10 rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-2xl bg-sage-500/10 border border-sage-500/20 text-sage-400">
                <Target className="w-5 h-5" />
              </div>
              <span className="font-serif font-extrabold text-lg sm:text-xl tracking-wider text-white">
                NEHRU RIFLE CLUB
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-linen-300 leading-relaxed max-w-md font-sans">
              Coimbatore&apos;s premier indoor 10m target shooting academy. Approved by the Tamil Nadu Shooting Association (TNSA) and National Rifle Association of India (NRAI). Dedicated to elite sportsmanship and Olympic pathway developments.
            </p>
            
            <div className="text-[10px] font-mono text-linen-400 font-bold uppercase tracking-wider">
              Under the management of Nehru Group of Institutions (NGI).
            </div>
          </div>

          {/* Quick Info / Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-xs font-bold uppercase tracking-widest text-white border-b border-forest-900 pb-2">
              Affiliations
            </h4>
            <ul className="space-y-3 text-xs text-linen-300 font-sans">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                Coimbatore District Rifle Association
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                Tamil Nadu Shooting Association (TNSA)
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                National Rifle Association of India (NRAI)
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-xs font-bold uppercase tracking-widest text-white border-b border-forest-900 pb-2">
              Contact Desk
            </h4>
            <ul className="space-y-4 text-xs text-linen-300 font-sans">
              <li className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-sage-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Nehru College Rifle Club, Nehru Arts & Science College Campus, Thirumalayampalayam, Coimbatore, TN - 641105
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-sage-400 flex-shrink-0" />
                <span className="font-mono text-linen-200">+91 422 262 2077</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-sage-400 flex-shrink-0" />
                <span className="font-mono text-linen-200">rifleclub@nehrucolleges.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Bottom line */}
        <div className="pt-8 border-t border-forest-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-linen-400">
          <div>
            © {new Date().getFullYear()} Nehru College Rifle Club. All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <a
              href="https://nehrucolleges.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sage-300 flex items-center gap-1.5 transition-colors font-medium"
            >
              Nehru Group of Institutions
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
