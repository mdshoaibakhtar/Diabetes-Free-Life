import React, { useState } from 'react';
import { 
  Award, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Stethoscope, 
  Activity,
  MessageSquare
} from 'lucide-react';
import { CLINIC_INFO, DOCTOR_PROFILE, CLINIC_LOCATIONS } from '../data/clinicData';
import { PageView } from '../types';

interface HomeHeroProps {
  onNavigate: (page: PageView) => void;
  onOpenBooking: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onNavigate, onOpenBooking }) => {
  const [selectedLocation, setSelectedLocation] = useState('salt-lake');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedMode, setSelectedMode] = useState<'in-clinic' | 'online-video'>('in-clinic');

  const handleQuickBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('appointment');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      
      {/* Geometric Decorative Accent Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Doctor Accolades */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Super Header Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-300 text-xs sm:text-sm font-bold border border-amber-400/30 backdrop-blur-xs">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Dr. Prattay Ghosh • Voted Best Diabetes Doctor in Kolkata</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold font-display text-white tracking-tight leading-[1.15]">
              Break Free from Diabetes with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-amber-200 to-amber-400">Precision Metabolic Science</span>
            </h1>

            {/* Sub-Headline & Mission */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Offering personalized treatment plans, 24/7 continuous glucose monitoring (CGM), and comprehensive patient education. Book your consultation today for expert care with Kolkata’s leading diabetologist.
            </p>

            {/* Key Clinical USPs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-left max-w-xl mx-auto lg:mx-0">
              {[
                'Zero-Fingerprick 24/7 Continuous Glucose Sensors',
                'Medically Supervised 90-Day Diabetes Reversal',
                'Bengali-Friendly Low-Glycemic Diet Customization',
                'Advanced Diabetic Foot & Neuropathy Protection'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <button
                id="hero-book-btn"
                onClick={() => onNavigate('appointment')}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 transition-all transform active:scale-95 flex items-center justify-center gap-2 border border-amber-600/30"
              >
                <Calendar className="w-5 h-5 text-slate-950" />
                <span>Book Doctor Appointment</span>
              </button>

              <a
                id="hero-whatsapp-btn"
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20would%20like%20to%20inquire%20about%20a%20diabetes%20consultation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-emerald-600/25 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                id="hero-call-btn"
                href={`tel:${CLINIC_INFO.primaryPhone}`}
                className="w-full sm:w-auto px-5 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Clinic</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-display text-white">18,000+</span>
                <span className="text-xs text-slate-400">Patients Treated</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-display text-amber-400">88%</span>
                <span className="text-xs text-slate-400">Remission & Reduction</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-display text-white">15+ Yrs</span>
                <span className="text-xs text-slate-400">Specialist Experience</span>
              </div>
              <div>
                <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400 text-lg sm:text-xl font-bold">
                  <span>4.9</span>
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <span className="text-xs text-slate-400">1,420+ Kolkata Reviews</span>
              </div>
            </div>

          </div>

          {/* Right Column: Doctor Card & Fast Appointment Selector */}
          <div className="lg:col-span-5">
            <div className="bg-slate-850/90 bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-blue-500/30 shadow-2xl space-y-6">
              
              {/* Doctor Header Showcase */}
              <div className="flex items-center gap-4 pb-4 border-b border-slate-700">
                <div className="relative">
                  <img
                    src={DOCTOR_PROFILE.image}
                    alt="Dr. Prattay Ghosh - Best Diabetologist in Kolkata"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 p-1 rounded-full border-2 border-slate-900" title="Verified Diabetologist">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                    {DOCTOR_PROFILE.name}
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold">
                    MBBS, MD, PG Dip Diabetology (UK)
                  </p>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Best Diabetes Doctor in Kolkata
                  </p>
                </div>
              </div>

              {/* Fast Appointment Selector */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-2">
                  ⚡ Request Instant Priority Consultation
                </span>
                
                <form onSubmit={handleQuickBookSubmit} className="space-y-3.5">
                  {/* Mode Selector */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setSelectedMode('in-clinic')}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                        selectedMode === 'in-clinic'
                          ? 'bg-blue-800 text-white shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      In-Clinic (Kolkata)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMode('online-video')}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                        selectedMode === 'online-video'
                          ? 'bg-blue-800 text-white shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Online Video
                    </button>
                  </div>

                  {/* Chamber Location */}
                  <div>
                    <label className="block text-[11px] text-slate-300 font-medium mb-1">
                      Choose Kolkata Chamber:
                    </label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    >
                      <option value="salt-lake">Salt Lake Sector 1 (Main Hub)</option>
                      <option value="park-street">Park Street / Camac Street</option>
                      <option value="dhakuria">Dhakuria / South Kolkata</option>
                    </select>
                  </div>

                  {/* Date Input */}
                  <div>
                    <label className="block text-[11px] text-slate-300 font-medium mb-1">
                      Preferred Date:
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 border border-amber-600/30"
                  >
                    <span>Continue to Patient Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Live Availability Notice */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-700/60">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Slots Available for Today & Tomorrow
                </span>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-amber-400 hover:underline"
                >
                  View OPD Timings
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
