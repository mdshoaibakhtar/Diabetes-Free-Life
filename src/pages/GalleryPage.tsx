import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  ZoomIn, 
  X, 
  Calendar, 
  MapPin, 
  Sparkles,
  ArrowRight,
  Award
} from 'lucide-react';
import { GALLERY_ITEMS, CLINIC_INFO } from '../data/clinicData';
import { GalleryItem, PageView } from '../types';

interface GalleryPageProps {
  onNavigateToBooking: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigateToBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Clinic & Chambers', 'Advanced Technology', 'Patient Education', 'Awards & Seminars'];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return selectedCategory === 'All' || item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-900 text-xs font-bold mb-3 border border-blue-200">
            <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
            <span>State-of-the-Art Infrastructure</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Clinic Facilities, Technology & Patient Education Gallery
          </h1>
          
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Explore our world-class consultation chambers in Salt Lake & Park Street, continuous glucose sensor stations, foot labs, and community awareness camps in Kolkata.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                    <ZoomIn className="w-5 h-5 text-blue-900" />
                  </div>
                </div>

                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/80 text-amber-400 text-[10px] font-bold backdrop-blur-xs border border-amber-400/20">
                  {item.category}
                </span>
              </div>

              <div className="p-4 space-y-1">
                <h3 className="font-bold text-sm text-slate-900 line-clamp-1 group-hover:text-blue-900 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Clinic Visit CTA Banner */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
              Visit Our State-of-the-Art Kolkata Chambers in Person
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-xl">
              Hygienic, comfortable suites equipped with on-site CGM sensor application, instant point-of-care HbA1c testing, and comprehensive diabetic foot diagnostics.
            </p>
          </div>

          <button
            onClick={onNavigateToBooking}
            className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl shadow-md transition-all shrink-0 border border-amber-600/30"
          >
            Book In-Clinic Consultation
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 relative animate-scaleIn">
            
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors"
              aria-label="Close image"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeImage.image}
              alt={activeImage.title}
              className="w-full h-80 sm:h-96 object-cover"
              referrerPolicy="no-referrer"
            />

            <div className="p-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block">
                {activeImage.category}
              </span>
              <h3 className="text-xl font-bold font-display text-slate-900">
                {activeImage.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeImage.description}
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
