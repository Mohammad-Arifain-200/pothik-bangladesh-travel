import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('Hi Pothik! I would like details about visiting destinations across Bangladesh.');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setOpen(false);
    }, 2200);
  };

  return (
    <div className="fixed bottom-4 right-3.5 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-80 rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-[#16A34A] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">Pothik Support</p>
              <p className="text-[11px] text-emerald-100">Typically replies in minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
              aria-label="Close chat box"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 bg-slate-50">
            {sent ? (
              <div className="py-4 text-center text-xs text-emerald-700 font-semibold">
                Message queued for +880 1711-004529! Our Pothik travel expert will reach out shortly.
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-3">
                <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs text-slate-600">
                  Assalamu Alaikum! Need help planning a trip across any of the 8 divisions of Bangladesh?
                </div>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send WhatsApp Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp Express Support"
        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white shadow-lg shadow-emerald-600/35 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white" />
      </button>
    </div>
  );
};
