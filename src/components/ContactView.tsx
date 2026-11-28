import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  HelpCircle,
  Send,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import { FaqSection } from './FaqSection';

const QUERY_TYPES = [
  'General Inquiry',
  'Package Details',
  'Custom Group Tour',
  'Booking & Payment',
  'Feedback',
] as const;

export const ContactView: React.FC = () => {
  const [queryType, setQueryType] = useState<(typeof QUERY_TYPES)[number]>('General Inquiry');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !phone.trim() || !details.trim()) {
      setErrorMsg('Please fill in your name, valid email address, phone number, and query details.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen">
      {/* Scenic Support Hero */}
      <section className="relative bg-slate-950 text-white pt-16 pb-28 px-4 text-center overflow-hidden">
        <img
          src="/assets/places/kaptai-lake.jpg"
          alt="Kaptai Lake hills in Rangamati, Bangladesh"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/55 to-slate-950/88" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 mb-3">
            <Headphones className="w-3.5 h-3.5" />
            <span>Priority Traveler Support</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight [text-wrap:balance]">
            How Can We <span className="text-sky-400">Help You Today?</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
            Have a question about packages, custom trips, or bookings? Call us directly, email our
            team, or submit your query below for rapid assistance.
          </p>
        </div>
      </section>

      {/* Overlapping 3 Support Cards */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Call Us Priority */}
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                  Instant Support
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-slate-900">Call Us Priority</h2>
              <p className="mt-1 text-sm font-bold text-sky-600 tabular-nums">+880 1711-004529</p>
              <p className="text-xs text-slate-500 tabular-nums">+880 1819-004529</p>
            </div>
            <a
              href="tel:+8801711004529"
              className="mt-6 w-full py-2.5 rounded-xl bg-[#0B1220] hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Call Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Email Support */}
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                  9:00 AM - 8:00 PM BST
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-slate-900">Email Support</h2>
              <p className="mt-1 text-sm font-bold text-sky-600 break-all">support@pothik.bd</p>
              <p className="text-xs text-slate-500">Banani, Dhaka 1213, Bangladesh</p>
            </div>
            <a
              href="mailto:support@pothik.bd"
              className="mt-6 w-full py-2.5 rounded-xl bg-[#0B1220] hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Send Email</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* WhatsApp Express */}
          <div className="sm:col-span-2 lg:col-span-1 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                  Live Chat
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-slate-900">WhatsApp Express</h2>
              <p className="mt-1 text-sm font-bold text-sky-600 tabular-nums">+880 1711-004529</p>
              <p className="text-xs text-slate-500">Available 24/7 for live queries</p>
            </div>
            <a
              href="https://wa.me/8801711004529"
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full py-2.5 rounded-xl bg-[#0B1220] hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Raise Your Query Form Card */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-10">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-600 text-[11px] font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Send Inquiry</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Raise Your Query
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Select a query category below or type your message directly.
            </p>
          </div>

          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-slate-900">
                Query Submitted Successfully
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <span className="font-semibold">{fullName}</span>! Our{' '}
                <span className="font-semibold">{queryType}</span> team will reply to{' '}
                <span className="font-semibold">{email}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setSubject('');
                  setDetails('');
                }}
                className="mt-3 px-5 py-2.5 rounded-xl bg-sky-500 text-white text-xs font-bold hover:bg-sky-600 cursor-pointer"
              >
                Send Another Query
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <p className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Select Query Type
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {QUERY_TYPES.map((type) => {
                    const active = queryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setQueryType(type)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Arifur Rahman"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="arif@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Phone / WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1712-345678"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Subject / Brief Topic
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Query regarding upcoming dates"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Your Query Details <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Type your question or query here. Please share any relevant details so we can best respond."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>

              {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md shadow-sky-500/25 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Query</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Embedded FAQ Section */}
      <FaqSection onContactClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} variant="contact" />
    </div>
  );
};
