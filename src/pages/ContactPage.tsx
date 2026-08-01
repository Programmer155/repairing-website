import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQS } from '../data/content';

interface ContactPageProps {
  onOpenEstimate: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenEstimate }) => {
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: 'Kitchen Cabinet Remodeling',
    message: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedMessage(true);
      setForm({ fullName: '', phone: '', email: '', service: 'Kitchen Cabinet Remodeling', message: '' });
      setTimeout(() => setSubmittedMessage(false), 5000);
    }, 1200);
  };

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero Header */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#E5EEFF] to-[#F8FAFC] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 text-center relative z-10">
          <span className="font-bold text-xs text-[#D4AF37] uppercase tracking-[0.2em] mb-3 block font-headline">
            Get In Touch
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#0F172A] mb-6 font-headline max-w-4xl mx-auto leading-tight">
            Let’s Transform Your <span className="text-[#D4AF37]">Home</span> Together.
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed font-body">
            Experience the precision of 10-star craftsmanship. Whether it's a fresh coat of paint or a full kitchen cabinet remodel, our experts are ready to help.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Info Sidebar */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 -mt-8 relative z-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl p-6 sm:p-10 border border-[#E2E8F0]">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6 font-headline">
              Send a Message
            </h2>

            {submittedMessage && (
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl mb-6 flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-emerald-600">check_circle</span>
                <span>Thank you! Your project inquiry has been sent successfully. We will call you within 24 hours.</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5 font-headline">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="John Doe"
                    className="w-full h-12 px-4 bg-[#F8FAFC] border border-[#C6C6CD] rounded-xl text-sm focus:border-[#D4AF37] focus:bg-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5 font-headline">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(555) 000-0000"
                    className="w-full h-12 px-4 bg-[#F8FAFC] border border-[#C6C6CD] rounded-xl text-sm focus:border-[#D4AF37] focus:bg-white outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5 font-headline">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full h-12 px-4 bg-[#F8FAFC] border border-[#C6C6CD] rounded-xl text-sm focus:border-[#D4AF37] focus:bg-white outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5 font-headline">
                  Service Required
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full h-12 px-4 bg-[#F8FAFC] border border-[#C6C6CD] rounded-xl text-sm focus:border-[#D4AF37] focus:bg-white outline-none transition-colors"
                >
                  <option>Interior Painting</option>
                  <option>Exterior Painting</option>
                  <option>Kitchen Cabinet Remodeling</option>
                  <option>Commercial Painting</option>
                  <option>Full Home Renovation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5 font-headline">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project details..."
                  className="w-full p-4 bg-[#F8FAFC] border border-[#C6C6CD] rounded-xl text-sm focus:border-[#D4AF37] focus:bg-white outline-none transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-10 py-4 bg-[#0F172A] text-white font-bold rounded-xl hover:bg-[#D4AF37] hover:text-[#0F172A] transition-all shadow-lg active:scale-95 cursor-pointer font-headline uppercase text-xs tracking-widest disabled:opacity-50"
              >
                {isSubmitting ? 'Sending Request...' : 'Submit Project Request'}
              </button>
            </form>
          </div>

          {/* Sidebar & Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Info Card */}
            <div className="bg-[#0F172A] text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-white/10 space-y-6">
              <h3 className="text-xl font-bold font-headline text-white border-b border-white/10 pb-4">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-[#FED65B]">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-white/50 tracking-wider">Call Us</p>
                    <p className="text-sm font-semibold text-white">(800) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-[#FED65B]">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-white/50 tracking-wider">Email Support</p>
                    <p className="text-sm font-semibold text-white">info@aplus10star.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-[#FED65B]">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-white/50 tracking-wider">Office Address</p>
                    <p className="text-sm font-semibold text-white">123 Artisan Way, Luxury Heights, CA 90210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-[#FED65B]">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-white/50 tracking-wider">Working Hours</p>
                    <p className="text-sm font-semibold text-white">Mon-Fri: 8am-6pm | Sat: 9am-4pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-xl border border-[#E2E8F0] h-64 relative group">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
                alt="Studio Location Map"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-[2px] flex items-center justify-center p-4">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card px-5 py-3 rounded-full flex items-center gap-2 text-sm font-bold text-[#0F172A] hover:bg-white transition-colors shadow-lg"
                >
                  <span className="material-symbols-outlined text-[#D4AF37]">location_on</span>
                  <span>View on Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 max-w-[1280px] mx-auto px-5 md:px-10 bg-white">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-2 block font-headline">
            Common Inquiries
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] font-headline">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex justify-between items-center p-6 text-left cursor-pointer focus:outline-none"
                >
                  <h4 className="font-bold text-base sm:text-lg text-[#0F172A] pr-4 font-headline">
                    {faq.question}
                  </h4>
                  <span
                    className={`material-symbols-outlined text-[#D4AF37] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0]/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-[#F8FAFC] px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto bg-[#FED65B] rounded-3xl p-8 sm:p-14 text-center shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] mb-4 font-headline">
            Ready for your 10-Star Transformation?
          </h2>

          <p className="text-[#0F172A]/80 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
            Get an accurate, no-obligation estimate for your next painting or cabinetry project today. Our experts are standing by.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onOpenEstimate}
              className="bg-[#0F172A] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#0B1C30] transition-colors cursor-pointer font-headline shadow-lg"
            >
              Request Free Estimate
            </button>
            <Link
              to="/portfolio"
              className="border-2 border-[#0F172A] text-[#0F172A] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#0F172A]/10 transition-colors font-headline text-center"
            >
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
