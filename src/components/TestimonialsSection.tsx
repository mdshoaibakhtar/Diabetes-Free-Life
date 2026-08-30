import React, { useState } from 'react';
import { 
  Star, 
  Quote, 
  CheckCircle2, 
  TrendingDown, 
  MapPin, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { TESTIMONIALS } from '../data/clinicData';
import { PageView } from '../types';

interface TestimonialsSectionProps {
  onNavigate: (page: PageView) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-20 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>Real Kolkata Patient Stories</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Proven Results & Diabetes Remission Milestones
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Real stories from patients across Salt Lake, South Kolkata, and Howrah who normalized their blood glucose under Dr. Prattay Ghosh.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-blue-500/30 shadow-2xl relative">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Info: Avatar & Patient Stats */}
            <div className="md:col-span-4 text-center md:text-left space-y-4">
              <div className="relative inline-block">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-amber-400 mx-auto md:mx-0 shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 p-1 rounded-full border-2 border-slate-900">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
              </div>

              <div>
                <h4 className="text-lg font-bold font-display text-white">{current.name}</h4>
                <p className="text-xs text-slate-400 flex items-center justify-center md:justify-start gap-1">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  <span>{current.location} (Age {current.age})</span>
                </p>
                <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-semibold border border-blue-500/30">
                  {current.condition}
                </span>
              </div>

              {/* Metric Card */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">HbA1c Transformation</span>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-rose-400 font-extrabold text-base">{current.startingHba1c}</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                  <span className="text-emerald-400 font-extrabold text-xl">{current.currentHba1c}</span>
                </div>
                <span className="text-[10px] text-amber-300 block mt-1">{current.timeframe}</span>
              </div>
            </div>

            {/* Right Info: Review Quote & Stars */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-10 h-10 text-amber-500/20" />
              </div>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed italic">
                "{current.review}"
              </p>

              <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/40 flex items-center gap-2 text-xs text-emerald-300 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Status: {current.medicationStatus}</span>
              </div>
            </div>

          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800">
            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeIndex === idx ? 'w-8 bg-amber-400' : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 flex items-center justify-center text-white transition-colors"
                aria-label="Previous Testimonial"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center justify-center font-bold transition-colors border border-amber-600/30"
                aria-label="Next Testimonial"
              >
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
