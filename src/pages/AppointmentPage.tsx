import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle, 
  Download, 
  Share2, 
  Sparkles, 
  Stethoscope, 
  Video, 
  Building2,
  ArrowRight,
  MessageSquare,
  Award
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_LOCATIONS, SERVICES, DOCTOR_PROFILE } from '../data/clinicData';
import { AppointmentBooking, PageView } from '../types';

interface AppointmentPageProps {
  initialServiceId?: string;
  onNavigate: (page: PageView) => void;
}

export const AppointmentPage: React.FC<AppointmentPageProps> = ({ 
  initialServiceId,
  onNavigate 
}) => {
  const [visitType, setVisitType] = useState<'in-clinic' | 'online-video'>('in-clinic');
  const [selectedLocation, setSelectedLocation] = useState<string>('salt-lake');
  const [selectedService, setSelectedService] = useState<string>(initialServiceId || 'personalized-treatment');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:00 AM');
  
  // Patient details
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [currentHbA1c, setCurrentHbA1c] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  
  // Confirmation state
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentBooking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = {
    morning: ['09:30 AM', '10:30 AM', '11:30 AM', '12:30 PM'],
    evening: ['05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM']
  };

  const symptomList = [
    'Frequent Urination (Polyuria)',
    'Excessive Thirst / Dry Mouth',
    'Burning or Numbness in Feet (Neuropathy)',
    'High Fasting Blood Sugar (>130 mg/dL)',
    'Unexplained Fatigue / Drowsiness',
    'Sudden Weight Loss / Gain',
    'Frequent Sugar Crashes (<70 mg/dL)'
  ];

  const toggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !phone || !selectedDate) {
      alert('Please fill in your name, contact phone number, and preferred date.');
      return;
    }

    setIsSubmitting(true);

    const refId = `DFL-KOL-${Math.floor(100000 + Math.random() * 900000)}`;
    const booking: AppointmentBooking = {
      patientName,
      phone,
      email,
      age,
      gender,
      visitType,
      locationId: selectedLocation,
      preferredDate: selectedDate,
      preferredTimeSlot: selectedTimeSlot,
      serviceId: selectedService,
      currentHbA1c,
      symptoms: selectedSymptoms,
      notes,
      bookingRef: refId,
      createdAt: new Date().toLocaleString()
    };

    setTimeout(() => {
      setConfirmedBooking(booking);
      setIsSubmitting(false);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Safe fallback if blocked
      }

      window.scrollTo({ top: 100, behavior: 'smooth' });
    }, 600);
  };

  const selectedLocObj = CLINIC_LOCATIONS.find((l) => l.id === selectedLocation) || CLINIC_LOCATIONS[0];
  const selectedServObj = SERVICES.find((s) => s.id === selectedService) || SERVICES[0];

  return (
    <div className="min-h-screen bg-slate-50 py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-900 text-xs font-bold mb-3 border border-blue-200">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span>Priority Doctor Consultation</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Request Appointment with Dr. Prattay Ghosh
          </h1>
          
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Voted the Best Diabetes Doctor in Kolkata. Choose your preferred Kolkata clinic chamber or request an HD video tele-consultation.
          </p>
        </div>

        {!confirmedBooking ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Multi-Step Interactive Form */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Step 1: Visit Type */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-900 text-white text-[11px] flex items-center justify-center font-bold">1</span>
                    Choose Consultation Mode:
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setVisitType('in-clinic')}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                        visitType === 'in-clinic'
                          ? 'border-blue-900 bg-blue-50/70 shadow-xs'
                          : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                      }`}
                    >
                      <Building2 className={`w-5 h-5 mt-0.5 ${visitType === 'in-clinic' ? 'text-blue-900' : 'text-slate-400'}`} />
                      <div>
                        <span className="font-bold text-sm text-slate-900 block">In-Clinic Visit</span>
                        <span className="text-xs text-slate-500">Salt Lake, Park St & Dhakuria</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setVisitType('online-video')}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                        visitType === 'online-video'
                          ? 'border-blue-900 bg-blue-50/70 shadow-xs'
                          : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                      }`}
                    >
                      <Video className={`w-5 h-5 mt-0.5 ${visitType === 'online-video' ? 'text-blue-900' : 'text-slate-400'}`} />
                      <div>
                        <span className="font-bold text-sm text-slate-900 block">Online Video Consult</span>
                        <span className="text-xs text-slate-500">HD Video & Digital Rx</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Step 2: Clinic Location & Service Selection */}
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-900 text-white text-[11px] flex items-center justify-center font-bold">2</span>
                    Chamber Location & Specialty Service:
                  </label>

                  {visitType === 'in-clinic' && (
                    <div>
                      <label className="block text-xs text-slate-600 mb-1 font-medium">Select Kolkata Clinic:</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {CLINIC_LOCATIONS.map((loc) => (
                          <button
                            key={loc.id}
                            type="button"
                            onClick={() => setSelectedLocation(loc.id)}
                            className={`p-3 rounded-xl border text-left text-xs transition-all ${
                              selectedLocation === loc.id
                                ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <span className="font-bold block">{loc.area}</span>
                            <span className={`text-[11px] ${selectedLocation === loc.id ? 'text-blue-200' : 'text-slate-500'}`}>
                              {loc.days.split('(')[0]}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs text-slate-600 mb-1 font-medium">Primary Focus / Service:</label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Step 3: Date & Time Slot Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-900 text-white text-[11px] flex items-center justify-center font-bold">3</span>
                    Preferred Date & Doctor Slot:
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1 font-medium">Select Consultation Date:</label>
                      <input
                        type="date"
                        required
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1 font-medium">Selected Slot: <strong className="text-blue-900">{selectedTimeSlot}</strong></label>
                      <div className="flex flex-wrap gap-1.5">
                        {[...timeSlots.morning, ...timeSlots.evening].slice(0, 6).map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTimeSlot(slot)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                              selectedTimeSlot === slot
                                ? 'bg-blue-900 text-white border-blue-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4: Patient Information */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-900 text-white text-[11px] flex items-center justify-center font-bold">4</span>
                    Patient Personal Details:
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1 font-medium">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sourav Mukherjee"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1 font-medium">Mobile Phone (WhatsApp Active) *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9830012345"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-600 mb-1 font-medium">Email Address</label>
                      <input
                        type="email"
                        placeholder="e.g. sourav@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs text-slate-600 mb-1 font-medium">Age</label>
                        <input
                          type="number"
                          placeholder="e.g. 48"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-600 mb-1 font-medium">Gender</label>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 5: Symptoms Checklist & Recent HbA1c */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-900 text-white text-[11px] flex items-center justify-center font-bold">5</span>
                    Current Health Status & Symptoms (Optional):
                  </label>

                  <div className="mb-4">
                    <label className="block text-xs text-slate-600 mb-1 font-medium">Most Recent HbA1c Level (if known):</label>
                    <input
                      type="text"
                      placeholder="e.g. 8.4%"
                      value={currentHbA1c}
                      onChange={(e) => setCurrentHbA1c(e.target.value)}
                      className="w-full sm:w-48 px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs text-slate-500 font-medium block">Check any symptoms you are experiencing:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {symptomList.map((sym, idx) => {
                        const isChecked = selectedSymptoms.includes(sym);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => toggleSymptom(sym)}
                            className={`p-2 rounded-xl border text-left text-xs transition-all flex items-center gap-2 ${
                              isChecked
                                ? 'bg-blue-50 text-blue-900 border-blue-900 font-semibold'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] border ${
                              isChecked ? 'bg-blue-900 border-blue-900 text-white' : 'border-slate-400'
                            }`}>
                              {isChecked ? '✓' : ''}
                            </span>
                            <span>{sym}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs text-slate-600 mb-1 font-medium">Additional Medical Notes / Current Medications:</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Taking Metformin 500mg, elevated morning fasting sugar..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-slate-200">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base rounded-2xl shadow-xl shadow-amber-500/20 transition-all transform active:scale-98 flex items-center justify-center gap-2 border border-amber-600/30"
                  >
                    {isSubmitting ? (
                      <span>Reserving Your Doctor Slot...</span>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-slate-950" />
                        <span>Confirm & Request Appointment</span>
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-slate-400 mt-2">
                    Our clinic coordinator will send an instant WhatsApp and SMS confirmation.
                  </p>
                </div>

              </form>
            </div>

            {/* Right Column: Doctor Info, Chamber Guide & Assistance */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Doctor Card */}
              <div className="bg-slate-950 text-white rounded-3xl p-6 border border-amber-500/30 shadow-xl space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={DOCTOR_PROFILE.image}
                    alt={DOCTOR_PROFILE.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-base font-display">{DOCTOR_PROFILE.name}</h3>
                    <p className="text-xs text-amber-400">{DOCTOR_PROFILE.title.split('&')[0]}</p>
                    <span className="text-[10px] text-slate-300">Voted Best Diabetologist in Kolkata</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs text-xs space-y-1.5 border border-white/10">
                  <div className="flex justify-between text-slate-300">
                    <span>Clinical Experience:</span>
                    <strong className="text-white">15+ Years</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Patients Managed:</span>
                    <strong className="text-amber-300">18,000+</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Remission Rate:</span>
                    <strong className="text-emerald-300">88%</strong>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp / Phone Help */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-xs flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-blue-900" />
                  Need Urgent Booking Help?
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  You can also call reception directly or send a message on WhatsApp for immediate same-day slot allocation.
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20need%20assistance%20booking%20an%20appointment.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 hover:bg-emerald-100 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp: +91 98300 12345</span>
                  </a>
                  <a
                    href={`tel:${CLINIC_INFO.primaryPhone}`}
                    className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-800 font-bold border border-slate-200 hover:bg-slate-200 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-blue-900" />
                    <span>Call Helpline: {CLINIC_INFO.primaryPhone}</span>
                  </a>
                </div>
              </div>

              {/* What to Bring Checklist */}
              <div className="bg-amber-50/70 rounded-3xl p-6 border border-amber-200 text-xs text-amber-950 space-y-2">
                <h4 className="font-bold uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-700" />
                  What to Bring to Your Visit:
                </h4>
                <ul className="space-y-1.5 text-amber-950">
                  <li className="flex items-center gap-1.5">✓ Recent HbA1c & Fasting Glucose Reports</li>
                  <li className="flex items-center gap-1.5">✓ List of all current medicines & dosages</li>
                  <li className="flex items-center gap-1.5">✓ Kidney & Lipid function panel (if available)</li>
                  <li className="flex items-center gap-1.5">✓ Home glucometer logbook / CGM data</li>
                </ul>
              </div>

            </div>

          </div>
        ) : (
          /* Step 6: Confirmation Pass with Digital Summary */
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-blue-900/30 space-y-8 animate-scaleIn">
            
            {/* Header Success State */}
            <div className="text-center space-y-3 pb-6 border-b border-slate-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
                Appointment Requested Successfully!
              </h2>
              <p className="text-slate-600 text-sm max-w-lg mx-auto">
                Thank you, <strong>{confirmedBooking.patientName}</strong>. Your consultation request with Dr. Prattay Ghosh has been recorded with priority status.
              </p>
              <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 text-amber-300 font-mono text-xs font-bold">
                Booking Reference: {confirmedBooking.bookingRef}
              </div>
            </div>

            {/* Digital Pass Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 text-xs sm:text-sm">
              <div>
                <span className="text-slate-400 block text-xs font-semibold">Doctor & Clinic</span>
                <strong className="text-slate-900 font-bold block">{DOCTOR_PROFILE.name}</strong>
                <span className="text-blue-900 font-medium">DiabetesFreeLife - {selectedLocObj.area}</span>
              </div>

              <div>
                <span className="text-slate-400 block text-xs font-semibold">Consultation Mode</span>
                <strong className="text-slate-900 font-bold block capitalize">
                  {confirmedBooking.visitType === 'in-clinic' ? 'In-Clinic (Kolkata)' : 'HD Online Video Call'}
                </strong>
                <span className="text-slate-600">{selectedServObj.title}</span>
              </div>

              <div>
                <span className="text-slate-400 block text-xs font-semibold">Date & Time</span>
                <strong className="text-slate-900 font-bold block">{confirmedBooking.preferredDate}</strong>
                <span className="text-blue-900 font-medium">{confirmedBooking.preferredTimeSlot}</span>
              </div>

              <div>
                <span className="text-slate-400 block text-xs font-semibold">Patient Phone & Contact</span>
                <strong className="text-slate-900 font-bold block">{confirmedBooking.phone}</strong>
                <span className="text-slate-600">{confirmedBooking.email || 'care@diabetesfreelife.com'}</span>
              </div>
            </div>

            {/* Direct Instant Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20just%20submitted%20appointment%20request%20${confirmedBooking.bookingRef}%20for%20${confirmedBooking.patientName}%20on%20${confirmedBooking.preferredDate}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>

              <a
                href={`tel:${CLINIC_INFO.primaryPhone}`}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-blue-900" />
                <span>Call Clinic Desk</span>
              </a>

              <button
                onClick={() => setConfirmedBooking(null)}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-blue-50 text-blue-900 font-semibold text-xs sm:text-sm hover:bg-blue-100 transition-all"
              >
                Book Another Slot
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
