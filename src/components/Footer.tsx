import React from 'react';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Facebook, 
  ShieldCheck, 
  Heart, 
  Send,
  Calendar,
  Sparkles,
  Award
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_LOCATIONS, SERVICES } from '../data/clinicData';
import { PageView } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageView) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage, onOpenBooking }) => {
  const handleNav = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top CTA Banner in Footer */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 rounded-2xl p-8 sm:p-10 mb-16 border border-blue-800/50 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-3 border border-amber-500/30">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                Voted Best Diabetologist in Kolkata
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-2">
                Ready to Take Control of Your Blood Sugar & Metabolic Health?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Consult with Dr. Prattay Ghosh at our Salt Lake, Park Street, or Dhakuria chambers or schedule an online video consultation.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
              <button
                id="footer-book-consult-btn"
                onClick={() => handleNav('appointment')}
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all transform active:scale-95 flex items-center gap-2 border border-amber-600/30"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>Book Consultation</span>
              </button>
              
              <a
                id="footer-whatsapp-chat-btn"
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20would%20like%20to%20inquire%20about%20a%20diabetes%20consultation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-600/25 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 font-bold text-sm transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                id="footer-direct-call-btn"
                href={`tel:${CLINIC_INFO.primaryPhone}`}
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all flex items-center gap-2 border border-slate-700"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Clinic</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Doctor credentials */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900 border border-amber-400/40 flex items-center justify-center text-amber-400 font-bold text-lg shadow-md">
                DFL
              </div>
              <div>
                <h4 className="text-xl font-bold font-display text-white tracking-tight">
                  Diabetes<span className="text-amber-400">Free</span>Life
                </h4>
                <p className="text-xs text-amber-300 font-semibold">
                  Dr. Prattay Ghosh Clinic
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Dr. Prattay Ghosh is recognized as the best diabetes doctor in Kolkata, specializing in evidence-based diabetes reversal, continuous glucose monitoring (CGM), and personalized metabolic medicine.
            </p>

            {/* Social Media Links */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">Connect With Us</p>
              <div className="flex items-center gap-2">
                <a
                  id="social-link-whatsapp"
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-950/50 flex items-center justify-center text-emerald-400 hover:scale-110 transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
                <a
                  id="social-link-instagram"
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-pink-500/50 hover:bg-pink-950/50 flex items-center justify-center text-pink-400 hover:scale-110 transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  id="social-link-youtube"
                  href={CLINIC_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-red-500/50 hover:bg-red-950/50 flex items-center justify-center text-red-400 hover:scale-110 transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  id="social-link-linkedin"
                  href={CLINIC_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-blue-950/50 flex items-center justify-center text-blue-400 hover:scale-110 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  id="social-link-facebook"
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-blue-950/50 flex items-center justify-center text-blue-400 hover:scale-110 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links & Patient Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Specialized Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => handleNav('services')}
                    className="text-slate-400 hover:text-amber-300 transition-colors text-left flex items-center gap-1.5"
                  >
                    <span className="text-amber-500">›</span>
                    <span>{s.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation & Education */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-amber-300 transition-colors">
                  Home & Doctor Profile
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('appointment')} className="hover:text-amber-300 transition-colors font-medium text-amber-400">
                  Request Doctor Appointment
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('blog')} className="hover:text-amber-300 transition-colors">
                  Diabetes Blog & Bengali Diet Guide
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="hover:text-amber-300 transition-colors">
                  Clinic & Lab Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('faq')} className="hover:text-amber-300 transition-colors">
                  Frequently Asked Questions (FAQ)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-amber-300 transition-colors">
                  Kolkata Clinic Chambers & Map
                </button>
              </li>
            </ul>

            <div className="mt-6 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <p className="text-slate-300 font-semibold mb-1">Direct Communication Channels:</p>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-400">
                <a href={`tel:${CLINIC_INFO.primaryPhone}`} className="hover:text-amber-300">📞 Phone Call</a>
                <a href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`} className="hover:text-emerald-400">💬 WhatsApp</a>
                <a href={`sms:${CLINIC_INFO.primaryPhone}`} className="hover:text-amber-300">📱 Quick SMS</a>
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-amber-300">✉️ Direct Email</a>
              </div>
            </div>
          </div>

          {/* Col 4: Kolkata Clinic Locations */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Kolkata Chambers
            </h4>
            <div className="space-y-3.5 text-xs text-slate-400">
              {CLINIC_LOCATIONS.map((loc) => (
                <div key={loc.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all">
                  <p className="font-bold text-slate-200 text-xs mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{loc.area}</span>
                  </p>
                  <p className="text-slate-400 text-[11px] leading-tight mb-1.5">
                    {loc.address}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-amber-400 font-medium">
                    <span>{loc.timings.split('&')[0]}</span>
                    <a href={`tel:${loc.phone}`} className="hover:underline text-slate-300">
                      {loc.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Mandatory Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center md:text-left">
          <div>
            <p className="font-medium text-slate-300">
              {CLINIC_INFO.copyrightText}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Medical Disclaimer: Information on this website is for educational and appointment booking purposes only.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400">
            <button onClick={() => handleNav('faq')} className="hover:text-amber-400">FAQ</button>
            <span>•</span>
            <button onClick={() => handleNav('contact')} className="hover:text-amber-400">Chambers</button>
            <span>•</span>
            <button onClick={() => handleNav('appointment')} className="hover:text-amber-400 text-amber-400 font-bold">Book Online</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
