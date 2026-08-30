import React from 'react';
import { 
  Award, 
  CheckCircle, 
  GraduationCap, 
  ShieldCheck, 
  Star, 
  Calendar, 
  MessageSquare, 
  Phone,
  BookOpen,
  HeartHandshake
} from 'lucide-react';
import { DOCTOR_PROFILE, CLINIC_INFO } from '../data/clinicData';
import { PageView } from '../types';

interface DoctorProfileProps {
  onNavigate: (page: PageView) => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Doctor Photo & Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow Ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-amber-400 rounded-3xl rotate-2 blur-md opacity-25" />
              
              {/* Main Image Frame */}
              <div className="relative bg-white p-3 rounded-3xl shadow-2xl border border-slate-200">
                <img
                  src={DOCTOR_PROFILE.image}
                  alt="Dr. Prattay Ghosh - Best Diabetologist in Kolkata"
                  className="w-full h-[440px] object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Award Chip */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/90 backdrop-blur-md text-white border border-amber-500/40 shadow-xl">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs mb-1">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Healthcare Excellence Award</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200">
                    Voted "Best Diabetologist in Kolkata"
                  </p>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-4 -right-4 bg-blue-900 text-white py-3 px-4 rounded-2xl shadow-xl border-2 border-white flex flex-col items-center">
                <span className="text-xl font-extrabold font-display text-amber-400">15+</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-200">Years Exp</span>
              </div>
            </div>
          </div>

          {/* Right Column: In-depth Biography & Credentials */}
          <div className="lg:col-span-7 space-y-6">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-950 text-xs font-bold mb-2 border border-blue-200">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-900" />
                <span>Senior Consultant Diabetologist</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
                {DOCTOR_PROFILE.name}
              </h2>
              
              <p className="text-blue-900 font-bold text-sm sm:text-base mt-1">
                {DOCTOR_PROFILE.subtitle}
              </p>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {DOCTOR_PROFILE.about}
            </p>

            {/* Doctor's Philosophy Quote Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/60 border-l-4 border-amber-500 text-xs sm:text-sm text-slate-800 italic leading-relaxed">
              "{DOCTOR_PROFILE.philosophy}"
            </div>

            {/* Academic Qualifications & Memberships */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-blue-900" />
                  Medical Qualifications
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {DOCTOR_PROFILE.qualifications.map((q, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">✓</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-900" />
                  Societies & Fellowships
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {DOCTOR_PROFILE.memberships.map((m, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">✓</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Doctor CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => onNavigate('appointment')}
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition-all flex items-center gap-2 border border-amber-600/30"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>Book Appointment with Dr. Ghosh</span>
              </button>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20would%20like%20to%20consult%20Dr.%20Ghosh.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-sm transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Assistant</span>
              </a>

              <a
                href={`tel:${CLINIC_INFO.primaryPhone}`}
                className="px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-all flex items-center gap-1.5 border border-slate-200"
              >
                <Phone className="w-4 h-4 text-blue-900" />
                <span>Call Clinic</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
