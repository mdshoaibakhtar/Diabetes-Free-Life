import React from 'react';
import { 
  Activity, 
  Sparkles, 
  Stethoscope, 
  Apple, 
  Footprints, 
  HeartHandshake, 
  ShieldCheck, 
  Award,
  ArrowRight,
  TrendingDown,
  Clock,
  Check
} from 'lucide-react';
import { PageView } from '../types';

interface WhyChooseUsProps {
  onNavigate: (page: PageView) => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onNavigate }) => {
  const pillars = [
    {
      icon: Stethoscope,
      title: 'Personalized Treatment Plans',
      desc: 'No cookie-cutter prescriptions. Dr. Prattay Ghosh customizes protocols based on individual insulin resistance, kidney function, and metabolic goals.',
      badge: 'Individualized Medicine',
      color: 'from-teal-500/10 to-teal-600/5 text-teal-700 border-teal-200'
    },
    {
      icon: Activity,
      title: 'Continuous Glucose Monitoring (CGM)',
      desc: 'Zero-fingerprick 24/7 continuous glucose sensors track 288 data points daily, revealing exact meal spikes and preventing nocturnal hypoglycemia.',
      badge: 'Advanced Technology',
      color: 'from-blue-500/10 to-blue-600/5 text-blue-700 border-blue-200'
    },
    {
      icon: Sparkles,
      title: 'Evidence-Based Diabetes Reversal',
      desc: 'Structured 90-day metabolic reset protocols targeting pancreatic beta-cell rejuvenation and fat depletion to safely wean off medicines.',
      badge: '88% Remission Rate',
      color: 'from-emerald-500/10 to-emerald-600/5 text-emerald-700 border-emerald-200'
    },
    {
      icon: Apple,
      title: 'Comprehensive Patient Education & Diet',
      desc: 'Culturally customized Bengali diet planning (eating fish, vegetables, and low-GI grains safely) without restrictive crash dieting or starvation.',
      badge: 'Cultural Nutrition',
      color: 'from-amber-500/10 to-amber-600/5 text-amber-700 border-amber-200'
    },
    {
      icon: Footprints,
      title: 'Advanced Diabetic Foot & Neuropathy Lab',
      desc: 'Computerized biothesiometry, Doppler vascular tests, and early sensory screening to prevent foot ulcers, burning sensations, and amputations.',
      badge: 'Complication Prevention',
      color: 'from-purple-500/10 to-purple-600/5 text-purple-700 border-purple-200'
    },
    {
      icon: HeartHandshake,
      title: '24/7 Multi-Channel Patient Support',
      desc: 'Direct WhatsApp desk, emergency telephone support, and ongoing monitoring between clinic visits so you never feel alone.',
      badge: 'Continuous Care',
      color: 'from-rose-500/10 to-rose-600/5 text-rose-700 border-rose-200'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-950 text-xs font-bold mb-3 border border-blue-200">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Excellence in Diabetology</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Why Choose Us For Diabetes?
          </h2>
          
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            Diabetes Based Services offering personalized treatment plans, continuous glucose monitoring, and comprehensive patient education. Book your consultation today for expert care with Dr. Prattay Ghosh.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 shadow-xs flex items-center justify-center border border-blue-100 text-blue-900">
                      <Icon className="w-6 h-6 text-blue-900" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-slate-900 mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-xs font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1 group transition-colors"
                  >
                    <span>Explore Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clinical Assurance Strip */}
        <div className="mt-16 bg-slate-950 text-white rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
          <div className="space-y-2 text-center lg:text-left">
            <h4 className="text-xl sm:text-2xl font-bold font-display text-white">
              Experience the Gold Standard in Kolkata Diabetes Care
            </h4>
            <p className="text-slate-300 text-sm max-w-2xl">
              From reducing high HbA1c to reversing early Type 2 diabetes and saving limbs from diabetic neuropathy, Dr. Prattay Ghosh provides dedicated care at every stage.
            </p>
          </div>

          <button
            onClick={() => onNavigate('appointment')}
            className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg transition-all transform active:scale-95 shrink-0 border border-amber-600/30"
          >
            Book Consultation Today
          </button>
        </div>

      </div>
    </section>
  );
};
