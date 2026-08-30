/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageView } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingCommunicationHub } from './components/FloatingCommunicationHub';
import { HomeHero } from './components/HomeHero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DoctorProfile } from './components/DoctorProfile';
import { DiabetesRiskAssessment } from './components/DiabetesRiskAssessment';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServicesPage } from './pages/ServicesPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { BlogPage } from './pages/BlogPage';
import { GalleryPage } from './pages/GalleryPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { SERVICES } from './data/clinicData';
import { 
  Award, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  Activity, 
  HeartHandshake, 
  ShieldCheck, 
  Phone, 
  MessageSquare,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceForBooking(serviceId);
    }
    setCurrentPage('appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Main Page Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <div>
            {/* Hero Section */}
            <HomeHero
              onNavigate={handleNavigate}
              onOpenBooking={() => handleOpenBooking()}
            />

            {/* Why Choose Us Section */}
            <WhyChooseUs onNavigate={handleNavigate} />

            {/* Interactive ADA Diabetes Risk & HbA1c Evaluator */}
            <DiabetesRiskAssessment onNavigateToBooking={() => handleOpenBooking()} />

            {/* Services Preview Strip */}
            <section className="py-16 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-700 block mb-1">
                      Evidence-Based Protocols
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                      Popular Diabetes Clinical Services
                    </h2>
                  </div>

                  <button
                    onClick={() => handleNavigate('services')}
                    className="text-xs sm:text-sm font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1.5 self-start md:self-auto group"
                  >
                    <span>View All Services</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {SERVICES.slice(0, 3).map((s) => (
                    <div
                      key={s.id}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider block mb-2">
                          {s.tag || 'Specialty Care'}
                        </span>
                        <h3 className="text-lg font-bold font-display text-slate-900 mb-2">
                          {s.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                          {s.shortDesc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <button
                          onClick={() => handleNavigate('services')}
                          className="text-xs font-bold text-slate-700 hover:text-teal-700"
                        >
                          Learn More
                        </button>
                        <button
                          onClick={() => handleOpenBooking(s.id)}
                          className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition-colors"
                        >
                          Book Slot
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Doctor Profile Section */}
            <DoctorProfile onNavigate={handleNavigate} />

            {/* Verified Patient Stories & Testimonials */}
            <TestimonialsSection onNavigate={handleNavigate} />

            {/* Quick Education / Blog Highlight Strip */}
            <section className="py-16 bg-white border-t border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 block mb-1">
                    Patient Resources
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                    Latest Insights from Dr. Prattay Ghosh
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Understand glycemic index, insulin sensitivity, and Bengali diet modifications.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  <div 
                    onClick={() => handleNavigate('blog')}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-300 transition-all cursor-pointer group"
                  >
                    <span className="text-[11px] font-bold text-teal-700 uppercase block mb-1">Reversal Science</span>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-teal-700 transition-colors mb-2">
                      How to Reverse Type 2 Diabetes in Kolkata: The Science of Insulin Resistance
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                      Discover why diabetes is not a lifelong progressive disease and how targeting visceral fat normalizes blood glucose.
                    </p>
                    <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                      <span>Read Guide</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>

                  <div 
                    onClick={() => handleNavigate('blog')}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-300 transition-all cursor-pointer group"
                  >
                    <span className="text-[11px] font-bold text-teal-700 uppercase block mb-1">Bengali Nutrition</span>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-teal-700 transition-colors mb-2">
                      The Bengali Diabetic Diet Guide: Enjoying Fish, Rice & Vegetables Safely
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                      Practical culinary food sequencing tricks that let you enjoy home-cooked meals without sharp glucose spikes.
                    </p>
                    <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                      <span>Read Guide</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>

                <div className="text-center mt-8">
                  <button
                    onClick={() => handleNavigate('blog')}
                    className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                  >
                    Explore Full Blog & Patient Guides
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentPage === 'services' && (
          <ServicesPage onNavigateToBooking={handleOpenBooking} />
        )}

        {currentPage === 'appointment' && (
          <AppointmentPage
            initialServiceId={selectedServiceForBooking}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'blog' && (
          <BlogPage onNavigateToBooking={() => handleOpenBooking()} />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage onNavigateToBooking={() => handleOpenBooking()} />
        )}

        {currentPage === 'faq' && (
          <FaqPage onNavigateToBooking={() => handleOpenBooking()} />
        )}

        {currentPage === 'contact' && (
          <ContactPage onNavigateToBooking={() => handleOpenBooking()} />
        )}
      </main>

      {/* Floating Multi-Channel Communication Hub (WhatsApp, Direct Call, SMS, Email, Assistant) */}
      <FloatingCommunicationHub
        onOpenBooking={() => handleOpenBooking()}
        setCurrentPage={handleNavigate}
      />

      {/* Footer */}
      <Footer
        setCurrentPage={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />
    </div>
  );
}
