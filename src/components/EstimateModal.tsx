import React, { useState } from 'react';

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EstimateModal: React.FC<EstimateModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState('Cabinet Restoration');
  const [propertyType, setPropertyType] = useState('Single Family Home');
  const [roomsCount, setRoomsCount] = useState(3);
  const [finishQuality, setFinishQuality] = useState('10-Star Factory Finish');
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    notes: '',
  });

  if (!isOpen) return null;

  // Calculate estimated range
  const basePriceMap: Record<string, number> = {
    'Cabinet Restoration': 2800,
    'Residential Painting': 2200,
    'Home Remodeling': 8500,
    'Color & Design Consultation': 350,
  };

  const basePrice = basePriceMap[service] || 2500;
  const calculatedEstimate = Math.round(basePrice + roomsCount * 450);
  const estimateLow = Math.round(calculatedEstimate * 0.9);
  const estimateHigh = Math.round(calculatedEstimate * 1.15);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setStep(1);
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-[#E2E8F0] relative my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0F172A] text-white p-6 md:p-8 flex justify-between items-center relative">
          <div>
            <span className="inline-block bg-[#D4AF37] text-[#0F172A] text-[10px] uppercase font-bold px-3 py-0.5 rounded-full tracking-widest mb-2 font-headline">
              Instant 10-Star Quote Calculator
            </span>
            <h3 className="text-xl md:text-2xl font-bold font-headline text-white">
              Free Project Estimate
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
          {!submitted ? (
            <div>
              {/* Steps Progress */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === 1 ? 'bg-[#D4AF37] text-[#0F172A]' : 'bg-[#0F172A] text-white'}`}>
                    1
                  </span>
                  <span className="text-xs font-bold text-[#0F172A]">Service Details</span>
                </div>
                <div className="w-12 h-0.5 bg-[#E2E8F0]"></div>
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? 'bg-[#D4AF37] text-[#0F172A]' : 'bg-[#0F172A]/20 text-[#475569]'}`}>
                    2
                  </span>
                  <span className="text-xs font-bold text-[#475569]">Contact Info</span>
                </div>
              </div>

              {step === 1 ? (
                <div className="space-y-6">
                  {/* Service type */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                      Select Primary Service
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { name: 'Cabinet Restoration', icon: 'countertops' },
                        { name: 'Residential Painting', icon: 'house' },
                        { name: 'Home Remodeling', icon: 'architecture' },
                        { name: 'Color & Design Consultation', icon: 'palette' },
                      ].map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => setService(s.name)}
                          className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                            service === s.name
                              ? 'border-[#D4AF37] bg-[#FED65B]/15 font-bold shadow-sm'
                              : 'border-[#E2E8F0] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[#D4AF37]">{s.icon}</span>
                          <span className="text-sm text-[#0F172A]">{s.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Rooms/Cabinets count */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                        Estimated Rooms / Scope
                      </label>
                      <span className="text-sm font-bold text-[#0F172A] bg-[#F1F5F9] px-3 py-1 rounded-full">
                        {roomsCount} {roomsCount === 1 ? 'Room/Unit' : 'Rooms/Units'}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="12"
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(parseInt(e.target.value))}
                      className="w-full accent-[#D4AF37] cursor-pointer"
                    />
                  </div>

                  {/* Finish Quality */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                      Desired Finish Standard
                    </label>
                    <select
                      value={finishQuality}
                      onChange={(e) => setFinishQuality(e.target.value)}
                      className="w-full p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm font-medium focus:border-[#D4AF37] outline-none"
                    >
                      <option>10-Star Factory Finish (Ultra-Premium Sherwin/Benjamin Moore)</option>
                      <option>High-Gloss Luxury Lacquer</option>
                      <option>Zero-VOC Interior Satin Finish</option>
                    </select>
                  </div>

                  {/* Estimated Range Box */}
                  <div className="bg-[#0F172A] text-white p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#D4AF37]/30 shadow-md">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#FED65B] tracking-widest block mb-0.5">
                        Estimated Budget Range
                      </span>
                      <p className="text-2xl font-extrabold font-headline text-white">
                        ${estimateLow.toLocaleString()} – ${estimateHigh.toLocaleString()}
                      </p>
                      <p className="text-[11px] text-white/70">Includes materials, surface prep, and 10-star clean work guarantee.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="bg-[#D4AF37] text-[#0F172A] px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#FFE088] transition-colors shrink-0"
                    >
                      Lock In Estimate →
                    </button>
                  </div>
                </div>
              ) : (
                /* Step 2: Contact Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] mb-4 text-xs space-y-1">
                    <p className="font-bold text-[#0F172A]">
                      Selected: <span className="text-[#D4AF37]">{service}</span> ({roomsCount} Rooms)
                    </p>
                    <p className="text-[#475569]">Estimate Range: ${estimateLow.toLocaleString()} – ${estimateHigh.toLocaleString()}</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:border-[#D4AF37] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        placeholder="(555) 000-0000"
                        className="w-full p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:border-[#D4AF37] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@example.com"
                        className="w-full p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:border-[#D4AF37] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1">
                      Project Notes / Timeline
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tell us about desired colors, timeline, or special requests..."
                      className="w-full p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:border-[#D4AF37] outline-none"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3.5 border border-[#E2E8F0] text-[#0F172A] rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#F1F5F9]"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#0F172A] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0F172A] transition-all shadow-md"
                    >
                      Submit & Schedule Consultation
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* Success confirmation */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto border border-[#D4AF37]">
                <span className="material-symbols-outlined text-4xl fill-1">check_circle</span>
              </div>
              <h4 className="text-2xl font-bold text-[#0F172A] font-headline">
                Estimate Request Received!
              </h4>
              <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                Thank you <span className="font-bold text-[#0F172A]">{formData.fullName}</span>. Eydie Schultz and our 10-star project consultation team will review your project details and contact you at <span className="font-bold text-[#0F172A]">{formData.phoneNumber}</span> shortly.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="bg-[#0F172A] text-white px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0F172A] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
