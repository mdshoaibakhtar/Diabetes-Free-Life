import React, { useState } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Mail, 
  Send, 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  MessageCircle,
  HelpCircle,
  Stethoscope,
  ChevronDown
} from 'lucide-react';
import { CLINIC_INFO, CLINIC_LOCATIONS } from '../data/clinicData';
import { PageView } from '../types';

interface FloatingHubProps {
  onOpenBooking: () => void;
  setCurrentPage: (page: PageView) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  options?: string[];
}

export const FloatingCommunicationHub: React.FC<FloatingHubProps> = ({ 
  onOpenBooking,
  setCurrentPage 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'menu' | 'webchat'>('menu');
  const [chatInput, setChatInput] = useState('');
  const [callbackSuccess, setCallbackSuccess] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: '👋 Namaskar! Welcome to DiabetesFreeLife. I am Dr. Prattay Ghosh’s virtual clinic assistant in Kolkata. How may I assist you today?',
      time: 'Just now',
      options: [
        '📅 Book Dr. Prattay Ghosh',
        '📍 Clinic Timings & Addresses',
        '📊 What is CGM (Continuous Monitoring)?',
        '🍎 Diabetes Reversal & Bengali Diet',
        '🚨 Emergency: Sugar is very high / low',
        '📞 Request an Instant Callback'
      ]
    }
  ]);

  const handleOptionClick = (option: string) => {
    // User message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: option,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);

    // Bot response logic
    setTimeout(() => {
      let botResponse = '';
      let botOptions: string[] | undefined = undefined;

      if (option.includes('Book Dr. Prattay Ghosh')) {
        botResponse = 'Dr. Prattay Ghosh consults at Salt Lake, Park Street, and Dhakuria chambers, as well as Online Video Tele-consultations. Would you like to open the appointment booking form now?';
        botOptions = ['Open Appointment Form', 'Call Reception Directly', 'WhatsApp Reception'];
      } else if (option.includes('Clinic Timings')) {
        botResponse = `📍 Our Kolkata Clinics:\n• Salt Lake (City Centre 1): Mon-Sat 9AM-2PM & 5PM-8:30PM (Sun 10AM-1PM)\n• Park Street (Camac St): Tue/Thu/Sat 4PM-8PM\n• Dhakuria (South Kolkata): Mon/Wed/Fri 9:30AM-1:30PM\n\nReception Helpline: ${CLINIC_INFO.primaryPhone}`;
        botOptions = ['📅 Book a Slot', '📍 View on Map'];
      } else if (option.includes('What is CGM')) {
        botResponse = 'Continuous Glucose Monitoring (CGM) is a coin-sized painless sensor placed on your arm for 14 days. It captures 288 readings/day without finger pricks, revealing food spikes and night sugar drops so Dr. Ghosh can customize your care.';
        botOptions = ['Learn More in Services', '📅 Book CGM Consultation'];
      } else if (option.includes('Diabetes Reversal')) {
        botResponse = 'With our 90-day metabolic reset program and culturally tailored Bengali nutrition (fiber first, protein second, smart carbs), over 88% of our patients achieve normal HbA1c and significantly reduce or eliminate medications!';
        botOptions = ['Read Bengali Diet Guide', '📅 Join Reversal Program'];
      } else if (option.includes('Emergency')) {
        botResponse = `⚠️ If blood sugar is below 70 mg/dL, follow the Rule of 15 (take 15g sugar/juice, rest 15 mins). For immediate clinical assistance in Kolkata, call our emergency helpline at ${CLINIC_INFO.emergencyPhone}.`;
        botOptions = ['📞 Call Emergency Helpline', 'WhatsApp Doctor Team'];
      } else if (option.includes('Open Appointment Form') || option.includes('Book a Slot') || option.includes('Book CGM Consultation') || option.includes('Join Reversal Program')) {
        setCurrentPage('appointment');
        setIsOpen(false);
        return;
      } else if (option.includes('Read Bengali Diet Guide')) {
        setCurrentPage('blog');
        setIsOpen(false);
        return;
      } else if (option.includes('View on Map') || option.includes('Clinic & Chambers')) {
        setCurrentPage('contact');
        setIsOpen(false);
        return;
      } else if (option.includes('Request an Instant Callback')) {
        botResponse = 'Please enter your 10-digit mobile number below and our clinic coordinator will call you back within 15 minutes during OPD hours.';
      } else {
        botResponse = `Thank you for your message! Our clinic desk is available at ${CLINIC_INFO.primaryPhone} or WhatsApp at +${CLINIC_INFO.whatsappNumber} for personal assistance.`;
        botOptions = ['📅 Request Doctor Appointment', '💬 Chat on WhatsApp'];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: botResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          options: botOptions
        }
      ]);
    }, 450);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const input = chatInput.trim();
    setChatInput('');

    // Check if user input is a phone number for callback
    const isPhone = /^[0-9+ -]{8,15}$/.test(input);

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      let botText = '';
      if (isPhone) {
        setCallbackSuccess(true);
        botText = `✅ Received your number (${input})! Our clinic reception will call you shortly to assist with Dr. Prattay Ghosh's consultation details.`;
      } else {
        botText = `Thank you for reaching out regarding "${input}". To book a consultation or speak with Dr. Prattay Ghosh's team directly, you can call us at ${CLINIC_INFO.primaryPhone} or tap below.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: botText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          options: ['📅 Request Appointment', '💬 Chat on WhatsApp', '📞 Direct Call']
        }
      ]);
    }, 500);
  };

  return (
    <>
      {/* Mobile Sticky Quick Action Bar at the Bottom */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around shadow-2xl">
        <a
          id="mobile-bar-call"
          href={`tel:${CLINIC_INFO.primaryPhone}`}
          className="flex flex-col items-center justify-center text-slate-700 hover:text-blue-900 text-[11px] font-semibold py-1 px-2"
        >
          <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center mb-0.5 border border-blue-200">
            <Phone className="w-4 h-4" />
          </div>
          <span>Call</span>
        </a>

        <a
          id="mobile-bar-whatsapp"
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20would%20like%20to%20inquire%20about%20a%20diabetes%20consultation.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-slate-700 hover:text-emerald-700 text-[11px] font-semibold py-1 px-2"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-0.5 border border-emerald-200">
            <MessageSquare className="w-4 h-4" />
          </div>
          <span>WhatsApp</span>
        </a>

        <button
          id="mobile-bar-webchat"
          onClick={() => {
            setIsOpen(true);
            setActiveTab('webchat');
          }}
          className="flex flex-col items-center justify-center text-slate-700 hover:text-blue-900 text-[11px] font-semibold py-1 px-2"
        >
          <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mb-0.5 border border-amber-200">
            <MessageCircle className="w-4 h-4" />
          </div>
          <span>Assistant</span>
        </button>

        <button
          id="mobile-bar-book"
          onClick={() => {
            setCurrentPage('appointment');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 px-3.5 py-2 rounded-xl text-xs font-bold shadow-md border border-amber-600/30"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Now</span>
        </button>
      </div>

      {/* Floating Action Bubble on Desktop / Tablet (Bottom Right) */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
        
        {/* Expanded Communication / Webchat Card */}
        {isOpen && (
          <div className="mb-3 w-[92vw] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[560px] animate-scaleIn">
            
            {/* Header of Chat Bubble */}
            <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white p-4 flex items-center justify-between border-b border-blue-800/40">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center font-bold text-white shadow-md border-2 border-amber-400">
                    <Stethoscope className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                    Dr. Prattay Ghosh Clinic Desk
                  </h4>
                  <p className="text-[11px] text-amber-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online • Quick Response
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Close Chat Window"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Mode Switcher (Direct Actions vs Smart AI Assistant) */}
            <div className="bg-slate-100 p-1.5 flex gap-1 border-b border-slate-200">
              <button
                onClick={() => setActiveTab('menu')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'menu'
                    ? 'bg-white text-blue-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Quick Connect Menu
              </button>
              <button
                onClick={() => setActiveTab('webchat')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'webchat'
                    ? 'bg-white text-blue-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Clinic Assistant</span>
              </button>
            </div>

            {/* Content Area 1: Direct Connect Channels */}
            {activeTab === 'menu' && (
              <div className="p-4 space-y-3 overflow-y-auto max-h-[420px]">
                <p className="text-xs text-slate-500 font-medium">
                  Choose your preferred channel to connect with Dr. Prattay Ghosh’s clinic immediately:
                </p>

                {/* WhatsApp Direct */}
                <a
                  id="float-action-whatsapp"
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Prattay%20Ghosh%20Clinic,%20I%20would%20like%20to%20inquire%20about%20a%20diabetes%20consultation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-900 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs sm:text-sm">WhatsApp Chat</span>
                      <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-200/60 px-1.5 py-0.5 rounded">Fastest</span>
                    </div>
                    <p className="text-[11px] text-emerald-700">Chat with care coordinator on +91 98300 12345</p>
                  </div>
                </a>

                {/* Direct Phone Call */}
                <a
                  id="float-action-call"
                  href={`tel:${CLINIC_INFO.primaryPhone}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 hover:bg-blue-100/80 border border-blue-200 text-blue-950 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-xs sm:text-sm block">Direct Phone Call</span>
                    <p className="text-[11px] text-blue-800">Call Kolkata Clinic Reception: {CLINIC_INFO.primaryPhone}</p>
                  </div>
                </a>

                {/* SMS Channel */}
                <a
                  id="float-action-sms"
                  href={`sms:${CLINIC_INFO.primaryPhone}?body=Hello%20DiabetesFreeLife,%20I%20would%20like%20to%20request%20appointment%20details%20for%20Dr.%20Prattay%20Ghosh.`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-900 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                    <MessageCircle className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-xs sm:text-sm block">Direct SMS Message</span>
                    <p className="text-[11px] text-slate-600">Send text for instant appointment details</p>
                  </div>
                </a>

                {/* Email Channel */}
                <a
                  id="float-action-email"
                  href={`mailto:${CLINIC_INFO.email}?subject=Diabetes%20Consultation%20Inquiry%20-%20Dr.%20Prattay%20Ghosh`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-700 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-xs sm:text-sm block">Email Clinic</span>
                    <p className="text-[11px] text-slate-500">{CLINIC_INFO.email}</p>
                  </div>
                </a>

                {/* Book Appointment CTA */}
                <button
                  id="float-action-book"
                  onClick={() => {
                    setCurrentPage('appointment');
                    setIsOpen(false);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 border border-amber-600/30"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request Doctor Appointment Online</span>
                </button>
              </div>
            )}

            {/* Content Area 2: Interactive Smart Web Chat */}
            {activeTab === 'webchat' && (
              <div className="flex flex-col h-[400px]">
                {/* Chat Message Scroll */}
                <div className="flex-1 p-3.5 space-y-3 overflow-y-auto bg-slate-50/70 text-xs">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-2xl leading-relaxed whitespace-pre-line ${
                          msg.sender === 'user'
                            ? 'bg-blue-900 text-white rounded-br-xs shadow-xs'
                            : 'bg-white text-slate-800 rounded-bl-xs border border-slate-200 shadow-xs'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.time}</span>

                      {/* Quick Interactive Chip Options */}
                      {msg.options && (
                        <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                          {msg.options.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => handleOptionClick(opt)}
                              className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-white hover:bg-blue-50 text-blue-950 border border-blue-200 hover:border-blue-400 shadow-2xs transition-all text-left"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Input Bar */}
                <form onSubmit={handleSendMessage} className="p-2.5 bg-white border-t border-slate-200 flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type question or 10-digit mobile..."
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent bg-slate-50"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center justify-center transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </form>
              </div>
            )}

          </div>
        )}

        {/* Floating Trigger Button */}
        <button
          id="floating-hub-toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          className={`group flex items-center gap-2.5 px-4 py-3.5 rounded-full shadow-2xl transition-all transform hover:scale-105 active:scale-95 ${
            isOpen
              ? 'bg-slate-950 text-white border-2 border-amber-400'
              : 'bg-gradient-to-r from-blue-900 via-blue-950 to-slate-950 text-white border border-amber-400/40'
          }`}
          aria-label="Open Communication Hub"
        >
          {isOpen ? (
            <>
              <X className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-bold tracking-wide">Close</span>
            </>
          ) : (
            <>
              <div className="relative">
                <MessageSquare className="w-5 h-5 text-amber-400 group-hover:animate-bounce" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-blue-950 animate-ping" />
              </div>
              <span className="text-xs font-extrabold tracking-wide font-display hidden sm:inline text-white">
                Quick Connect & Chat
              </span>
              <span className="text-xs font-extrabold tracking-wide sm:hidden text-white">
                Help
              </span>
            </>
          )}
        </button>

      </div>
    </>
  );
};
