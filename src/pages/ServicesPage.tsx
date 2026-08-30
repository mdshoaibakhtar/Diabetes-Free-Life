import React, { useState } from 'react';
import { 
  Activity, 
  Sparkles, 
  Stethoscope, 
  Footprints, 
  HeartHandshake, 
  Apple, 
  CheckCircle, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  Info,
  X,
  Phone,
  MessageSquare,
  Award
} from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '../data/clinicData';
import { ServiceItem, PageView } from '../types';

interface ServicesPageProps {
  onNavigateToBooking: (serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigateToBooking }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-6 h-6 text-blue-900" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-500" />;
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-blue-900" />;
      case 'Footprints': return <Footprints className="w-6 h-6 text-blue-900" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-blue-900" />;
      case 'Apple': return <Apple className="w-6 h-6 text-blue-900" />;
      default: return <Activity className="w-6 h-6 text-blue-900" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Services Header */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-16 sm:py-20 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-4 border border-amber-500/30">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Comprehensive Diabetology Solutions in Kolkata</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Specialized Diabetes Based Services & Clinical Treatments
          </h1>
          
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto mt-4 leading-relaxed">
            Offering personalized treatment plans, continuous glucose monitoring (CGM), evidence-based reversal programs, and comprehensive patient education with Dr. Prattay Ghosh.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <button
              onClick={() => onNavigateToBooking()}
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 border border-amber-600/30"
            >
              <Calendar className="w-4 h-4 text-slate-950" />
              <span>Book Doctor Consultation</span>
            </button>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20have%20an%20inquiry%20about%20your%20diabetes%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-emerald-600/25 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 font-bold text-sm transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {service.tag && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold shadow-md border border-amber-600/30">
                      {service.tag}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-xs p-2 rounded-xl shadow-md border border-slate-200">
                    {getServiceIcon(service.icon)}
                    <span className="text-xs font-bold text-slate-900">Clinical Focus</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold font-display text-slate-900 group-hover:text-blue-900 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">
                      Key Highlights:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {service.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-900 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-6 pt-0 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold text-blue-900 hover:text-amber-600 underline underline-offset-4"
                >
                  Read Full Details
                </button>

                <button
                  onClick={() => onNavigateToBooking(service.id)}
                  className="px-4 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1"
                >
                  <span>Book Service</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Advanced Technology In Clinical Practice */}
      <section className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
              Advanced Diagnostic Technologies Used at DiabetesFreeLife
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              We leverage the latest global tools in endocrinology & diabetology to deliver accurate, pain-free patient care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block">Real-Time Biosensors</span>
              <h3 className="text-lg font-bold text-slate-900">Continuous Glucose Monitoring (CGM)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Freestyle Libre & Dexcom sensors mapping 288 interstitial readings daily to eliminate painful finger pricks and optimize time-in-range.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block">Neuropathy Prevention</span>
              <h3 className="text-lg font-bold text-slate-900">Digital Biothesiometry & ABI Doppler</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Measures microscopic nerve sensation loss and peripheral arterial blood flow to prevent diabetic foot ulcers years before symptoms manifest.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block">Precision Therapeutics</span>
              <h3 className="text-lg font-bold text-slate-900">Targeted Incretin & GLP-1 Optimization</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evidence-based modern receptor therapies that protect kidney function, support weight reduction, and restore cardiovascular resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 relative animate-scaleIn">
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                {getServiceIcon(selectedService.icon)}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {selectedService.title}
                </h3>
                <p className="text-xs text-blue-900 font-semibold">
                  Consultation with Dr. Prattay Ghosh
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-6">
              {selectedService.fullDesc}
            </p>

            <div className="space-y-4 mb-6">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  What is Included:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedService.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-900 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-2">
                  Clinical Benefits:
                </h4>
                <ul className="space-y-1.5 text-xs text-amber-950">
                  {selectedService.benefits.map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">★</span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-xs text-slate-600">
                <strong className="text-slate-900">Recommended For: </strong>
                {selectedService.recommendedFor}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Close
              </button>

              <button
                onClick={() => {
                  const sId = selectedService.id;
                  setSelectedService(null);
                  onNavigateToBooking(sId);
                }}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md transition-all flex items-center gap-2 border border-amber-600/30"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>Book This Service</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
