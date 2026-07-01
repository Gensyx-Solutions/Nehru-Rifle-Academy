import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Phone, Mail, MapPin, Clock, ShieldCheck, HelpCircle, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState("General Academy Registration");

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-28 bg-linen-50 relative overflow-hidden border-t border-linen-200">
      
      {/* Decorative background gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-sage-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-sage-600 block mb-3">
            ACADEMY HELP DESK
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest-900">
            Get in Touch with our range
          </h2>
          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="h-px w-8 bg-linen-200"></span>
            <span className="h-2 w-2 rounded-full bg-sage-500"></span>
            <span className="h-px w-8 bg-linen-200"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Quick Contact Information Panel */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6 text-left">
              <h3 className="font-serif text-2xl font-bold text-forest-900 leading-tight">
                Nehru College Rifle Club Headquarters
              </h3>
              
              <p className="text-xs sm:text-sm text-forest-500 leading-relaxed font-sans">
                Our range registrar is at your absolute disposal. Whether you are seeking a custom school orientation tour, registration details, or guest entry trials, get in touch today.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-linen-200">
                  <div className="p-3 bg-sage-50 text-sage-600 rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-xs text-forest-900">Physical Range Location</h5>
                    <p className="text-xs text-forest-500 leading-relaxed font-sans mt-1">
                      Nehru Arts &amp; Science College Campus, Thirumalayampalayam, Coimbatore, Tamil Nadu - 641105
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-linen-200">
                  <div className="p-3 bg-sage-50 text-sage-600 rounded-xl">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-xs text-forest-900">Administrative Desk</h5>
                    <p className="text-xs font-mono text-sage-600 font-bold mt-1">
                      +91 422 262 2077
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-linen-200">
                  <div className="p-3 bg-sage-50 text-sage-600 rounded-xl">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-xs text-forest-900">Email Correspondence</h5>
                    <p className="text-xs font-mono text-sage-600 font-bold mt-1">
                      rifleclub@nehrucolleges.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operational Clock Card */}
            <div className="p-5.5 rounded-3xl bg-linen-100/30 border border-linen-200 text-left">
              <div className="flex items-center gap-2.5 text-sage-700 font-mono text-[10px] font-bold uppercase tracking-wider mb-2.5">
                <Clock className="w-4 h-4 text-sage-500" />
                <span>Training Session Shifts</span>
              </div>
              <ul className="space-y-1 text-xs text-forest-800 font-sans">
                <li className="flex justify-between border-b border-linen-200/50 pb-1">
                  <span>Monday - Friday</span>
                  <span className="font-semibold text-forest-900">4:30 PM - 7:00 PM</span>
                </li>
                <li className="flex justify-between pt-1">
                  <span>Saturday - Sunday</span>
                  <span className="font-semibold text-forest-900 font-mono">09:00 AM - 06:30 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive message form panel */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-linen-200 shadow-xl text-left h-full flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2.5 bg-sage-50 text-sage-600 rounded-xl border border-sage-100">
                        <HelpCircle className="w-5 h-5 text-sage-500 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-bold text-forest-900">Send us an Inquiry</h4>
                        <p className="text-xs text-forest-500 font-sans">Our registrar team is here to support you.</p>
                      </div>
                    </div>

                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Your Name</label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter full name"
                            className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Your Email</label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email address"
                            className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Contact Number (Optional)</label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Phone number"
                            className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Subject Theme</label>
                          <select
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 font-medium"
                          >
                            <option value="General Academy Registration">General Academy Registration</option>
                            <option value="Collegiate Scholarship Inquiry">Collegiate Scholarship Inquiry</option>
                            <option value="Weekend Executive Batches">Weekend Executive Batches</option>
                            <option value="Weapon & Gear Sponsorships">Weapon &amp; Gear Sponsorships</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-forest-500 uppercase tracking-wider mb-1.5 font-bold">Your Message</label>
                        <textarea
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Please articulate your specific range inquiry..."
                          className="w-full px-4 py-2.5 text-xs sm:text-sm bg-linen-50 border border-linen-200 rounded-xl focus:outline-none focus:border-sage-500 focus:ring-1 focus:ring-sage-500 text-forest-900 leading-relaxed font-sans"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 bg-sage-500 hover:bg-sage-600 text-white font-bold rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer mt-4"
                      >
                        Transmit Inquiry Message
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-850 text-center space-y-4"
                  >
                    <div className="flex justify-center">
                      <div className="p-3 bg-emerald-500 text-white rounded-full">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                    </div>
                    <h5 className="font-serif font-bold text-lg">Inquiry Transmitted!</h5>
                    <p className="text-xs font-sans leading-relaxed">
                      Your message has been safely logged in the Nehru Rifle Club administrative system. We appreciate your interest. Our registrar will contact you shortly!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
