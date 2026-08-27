import { useState, useEffect } from 'react';
import { X, Send, Check } from 'lucide-react';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
}

const serviceOptions = [
  'Wedding Photography',
  'Wedding Cinematography',
  'Pre-Wedding',
  'Haldi',
  'Mehendi',
  'Sangeet',
  'Reception',
  'Drone Coverage',
  'Cinematic Wedding Films',
  'Complete Wedding Story',
];

export default function EnquiryModal({ open, onClose }: EnquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    location: '',
    services: [] as string[],
    message: '',
  });

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setForm({
        name: '',
        email: '',
        phone: '',
        weddingDate: '',
        location: '',
        services: [],
        message: '',
      });
    }
  }, [open]);

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.4s ease-out forwards' }}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-ink-900 scrollbar-hide"
        style={{ animation: 'fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards' }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 lg:px-10 py-6 bg-ink-900/95 backdrop-blur-sm border-b border-white/5">
          <div>
            <p className="text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-1">
              Start Your Enquiry
            </p>
            <h2 className="font-serif text-2xl text-ivory-50">Tell Us About Your Wedding</h2>
          </div>
          <button
            onClick={onClose}
            className="text-ivory-200/50 hover:text-ivory-50 transition-colors duration-300"
            aria-label="Close"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 lg:px-10 py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-champagne-400/10 flex items-center justify-center mx-auto mb-6">
              <Check size={28} className="text-champagne-300" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-3xl font-light text-ivory-50 mb-4">
              Thank You
            </h3>
            <p className="text-sm text-ivory-200/50 font-light max-w-sm mx-auto leading-relaxed">
              Your enquiry has been received. We'll be in touch within 24 hours to begin
              crafting your wedding story.
            </p>
            <button
              onClick={onClose}
              className="mt-8 text-xs uppercase tracking-widest-2 text-champagne-300 border-b border-champagne-400/30 pb-1 hover:text-champagne-200 transition-colors duration-300"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 lg:px-10 py-8 space-y-6">
            {/* Name */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent border-b border-white/10 py-3 text-ivory-50 font-light focus:border-champagne-400 focus:outline-none transition-colors duration-300"
                placeholder="Your name"
              />
            </div>

            {/* Email + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-ivory-50 font-light focus:border-champagne-400 focus:outline-none transition-colors duration-300"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-ivory-50 font-light focus:border-champagne-400 focus:outline-none transition-colors duration-300"
                  placeholder="+91 77029 83238"
                />
              </div>
            </div>

            {/* Date + Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-2">
                  Wedding Date
                </label>
                <input
                  type="date"
                  value={form.weddingDate}
                  onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-ivory-50 font-light focus:border-champagne-400 focus:outline-none transition-colors duration-300 [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 py-3 text-ivory-50 font-light focus:border-champagne-400 focus:outline-none transition-colors duration-300"
                  placeholder="City, Country"
                />
              </div>
            </div>

            {/* Services */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-3">
                Services You're Interested In
              </label>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => toggleService(service)}
                    className={`text-xs px-4 py-2 border transition-all duration-300 ${
                      form.services.includes(service)
                        ? 'border-champagne-400 bg-champagne-400/10 text-champagne-300'
                        : 'border-white/10 text-ivory-200/50 hover:border-ivory-200/30 hover:text-ivory-100'
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest-2 text-ivory-200/40 mb-2">
                Tell Us About Your Story
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-white/10 py-3 text-ivory-50 font-light focus:border-champagne-400 focus:outline-none transition-colors duration-300 resize-none"
                placeholder="Share the details of your celebration..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group w-full flex items-center justify-center gap-3 bg-ivory-50 text-ink-950 py-4 text-xs uppercase tracking-widest-2 hover:bg-champagne-300 transition-colors duration-300"
            >
              Send Enquiry
              <Send size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
