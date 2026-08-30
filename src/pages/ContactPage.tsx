import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  ExternalLink,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  ShieldCheck,
  Building2,
  Award
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_LOCATIONS, DOCTOR_PROFILE } from '../data/clinicData';
import { PageView } from '../types';

interface ContactPageProps {
  onNavigateToBooking: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigateToBooking }) => {
  const [selectedChamber, setSelectedChamber] = useState(CLINIC_LOCATIONS[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Consultation Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please provide your name and phone number.');
      return;
    }
    setSubmitted(true);
  };

  const activeClinic = CLINIC_LOCATIONS.find((c) => c.id === selectedChamber) || CLINIC_LOCATIONS[0];

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-900 text-xs font-bold mb-3 border border-blue-200">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            <span>Kolkata Clinic Chambers & Helpdesk</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Contact Dr. Prattay Ghosh & DiabetesFreeLife
          </h1>
          
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Visit our state-of-the-art clinics in Salt Lake, Park Street, or Dhakuria. We are available via direct phone, WhatsApp, SMS, and email.
          </p>
        </div>

        {/* Quick Contact Channels Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          
          {/* Channel 1: Phone */}
          <a
            id="contact-channel-phone"
            href={`tel:${CLINIC_INFO.primaryPhone}`}
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-center group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-blue-900" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-900 block">Direct Call</span>
            <span className="text-[11px] text-blue-900 font-semibold">{CLINIC_INFO.primaryPhone}</span>
          </a>

          {/* Channel 2: WhatsApp */}
          <a
            id="contact-channel-whatsapp"
            href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20would%20like%20to%20connect.`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all text-center group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-900 block">WhatsApp Chat</span>
            <span className="text-[11px] text-emerald-700 font-semibold">+91 98300 12345</span>
          </a>

          {/* Channel 3: SMS */}
          <a
            id="contact-channel-sms"
            href={`sms:${CLINIC_INFO.primaryPhone}?body=Hello%20DiabetesFreeLife,%20I%20would%20like%20to%20request%20appointment%20information.`}
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-300 transition-all text-center group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-110 transition-transform">
              <Send className="w-5 h-5 text-amber-600" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-900 block">Quick SMS</span>
            <span className="text-[11px] text-amber-700 font-semibold">Instant Response</span>
          </a>

          {/* Channel 4: Email */}
          <a
            id="contact-channel-email"
            href={`mailto:${CLINIC_INFO.email}?subject=Patient%20Inquiry%20-%20Dr.%20Prattay%20Ghosh`}
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-400 transition-all text-center group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-2.5 group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-900 block">Official Email</span>
            <span className="text-[11px] text-slate-600 truncate block">{CLINIC_INFO.email}</span>
          </a>

        </div>

        {/* Main Grid: Kolkata Chambers & Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Kolkata Chambers Directory */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-display text-slate-900 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-900" />
                  Kolkata Clinic Chambers
                </h3>
                <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                  3 Locations
                </span>
              </div>

              {/* Chamber Selector Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 rounded-2xl">
                {CLINIC_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedChamber(loc.id)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all text-center ${
                      selectedChamber === loc.id
                        ? 'bg-blue-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {loc.area.split(',')[0]}
                  </button>
                ))}
              </div>

              {/* Active Chamber Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-950/5 to-slate-900/5 border border-blue-200/80 space-y-4">
                <div>
                  <span className="text-[11px] uppercase font-bold text-amber-700 tracking-wider block mb-1">
                    {activeClinic.isMain ? 'Main Kolkata Specialty Hub' : 'Executive Consultation Suite'}
                  </span>
                  <h4 className="text-lg font-bold font-display text-slate-900">
                    {activeClinic.name}
                  </h4>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                    <span><strong>Address:</strong> {activeClinic.address}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                    <div>
                      <p><strong>Days:</strong> {activeClinic.days}</p>
                      <p className="text-blue-900 font-semibold mt-0.5"><strong>OPD Timings:</strong> {activeClinic.timings}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                    <span><strong>Direct Reception Desk:</strong> <a href={`tel:${activeClinic.phone}`} className="text-blue-900 font-bold hover:underline">{activeClinic.phone}</a></span>
                  </div>
                </div>

                {/* Map Directions Mockup Button */}
                <div className="pt-2 flex flex-wrap gap-2">
                  <a
                    href={activeClinic.mapEmbedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                    <span>Open in Google Maps</span>
                  </a>
                  <button
                    onClick={onNavigateToBooking}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1.5 border border-amber-600/30"
                  >
                    <Calendar className="w-3.5 h-3.5 text-slate-950" />
                    <span>Book Slot Here</span>
                  </button>
                </div>
              </div>

              {/* Emergency Hotline Alert */}
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 text-xs text-rose-900">
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <div>
                    <strong className="block text-rose-950 font-bold">24/7 Hypoglycemia / Diabetic Emergency Hotline</strong>
                    <span>For sudden severe sugar drops (&lt;70 mg/dL) or extreme spikes in Kolkata:</span>
                  </div>
                </div>
                <a
                  href={`tel:${CLINIC_INFO.emergencyPhone}`}
                  className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-xs shrink-0 transition-colors"
                >
                  {CLINIC_INFO.emergencyPhone}
                </a>
              </div>

            </div>

            {/* Social Media Follow Section */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm text-slate-900">Follow Dr. Prattay Ghosh on Social Media</h4>
                <p className="text-xs text-slate-500">Daily diabetes reversal tips, low-GI Bengali recipes & live Q&A sessions.</p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors shadow-xs"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors shadow-xs"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors shadow-xs"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white flex items-center justify-center transition-colors shadow-xs"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Message / Callback Request Form */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
            <h3 className="text-xl font-bold font-display text-slate-900 mb-1">
              Send a Direct Message / Request Callback
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Our clinical coordinator will review your inquiry and get back to you within 2 hours.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Joydeep Ghosh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-900 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number (WhatsApp Active) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9830012345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-900 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. joydeep@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-900 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Topic</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-900 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="Consultation Inquiry">Consultation with Dr. Prattay Ghosh</option>
                    <option value="Continuous Glucose Monitoring (CGM)">Continuous Glucose Monitoring (CGM)</option>
                    <option value="Diabetes Reversal Protocol">Diabetes Reversal Protocol</option>
                    <option value="Diabetic Foot Lab Screening">Diabetic Foot Lab Screening</option>
                    <option value="Online Video Tele-consultation">Online Video Tele-consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message / Current Sugar Level</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your query or current symptoms..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-900 focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 border border-amber-600/30"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-base text-emerald-950">Inquiry Received!</h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Thank you, <strong>{name}</strong>. Our care coordinator at Dr. Prattay Ghosh's clinic will call you at <strong>{phone}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-blue-900 underline"
                >
                  Send another message
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
