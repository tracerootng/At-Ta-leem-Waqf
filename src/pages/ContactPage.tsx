import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { BANK_DETAILS, PageRoute } from '../data/foundationData';
import { haptic } from '../utils/haptics';
import { Reveal } from '../components/MotionPrimitives';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please enter a subject for your inquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      haptic.warning();
      setErrors(nextErrors);
      return;
    }

    haptic.success();
    const refCode = `ATW-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <div className="bg-[#FAF8F1] text-[#1C2520]">
      {/* Gradient Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FAF8F1] border-b border-[#C5A15B]/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(197, 161, 91, 0.2), transparent 55%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#DFC285] mb-4">
            Secretariat &amp; Liaison Inquiries
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl mb-5">
            Contact At-Ta&rsquo;leem Waqf Foundation
          </h1>
          <p className="text-base sm:text-lg text-[#E8DFC8] leading-relaxed max-w-2xl">
            Reach out regarding Waqf endowment pledges, philanthropic partnerships, State Daurah
            Liaison coordination, or transfer confirmation inquiries.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 sm:p-10">
                {submittedRef ? (
                  <div className="py-8">
                    <CheckCircle2
                      className="w-10 h-10 text-[#176B4D] mb-5"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B4D] font-semibold mb-2">
                      Inquiry Recorded · Reference {submittedRef}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-4">
                      Jazakumullahu Khayran for Reaching Out
                    </h2>
                    <p className="text-sm sm:text-base text-[#334139] leading-relaxed mb-6">
                      Your message addressed to At-Ta&rsquo;leem Waqf Foundation regarding{' '}
                      <strong className="text-[#1C2520]">{form.subject}</strong> has been prepared
                      for administrative review. Please retain your reference number{' '}
                      <span className="font-mono text-[#124B35]">{submittedRef}</span> for
                      correspondence.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[#E2DAC6]">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-3 rounded-xl text-sm font-semibold bg-[#124B35] text-[#FAF8F1] hover:bg-[#176B4D] transition-colors min-h-[44px]"
                      >
                        Send Another Message
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/donate')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#124B35] hover:text-[#176B4D] transition-colors"
                      >
                        <span>Proceed to Donation Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="pb-6 mb-7 border-b border-[#E2DAC6]">
                      <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-2">
                        Send a Direct Message
                      </h2>
                      <p className="text-sm text-[#334139]">
                        All fields marked with * are required. For bank transfer confirmations, you
                        may include your transfer date and narration in your message.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1C2520] mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={handleChange}
                          autoComplete="name"
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 rounded-xl text-base sm:text-sm bg-[#FAF8F1] border border-[#D8CEB4] text-[#141D18] placeholder:text-[#66736C] focus:border-[#124B35] focus:bg-[#FFFFFF] transition-colors"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-700" role="alert">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1C2520] mb-2"
                          >
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            autoComplete="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 rounded-xl text-base sm:text-sm bg-[#FAF8F1] border border-[#D8CEB4] text-[#141D18] placeholder:text-[#66736C] focus:border-[#124B35] focus:bg-[#FFFFFF] transition-colors"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-red-700" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1C2520] mb-2"
                          >
                            Phone Number
                          </label>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            autoComplete="tel"
                            placeholder="Optional phone number"
                            className="w-full px-4 py-3 rounded-xl text-base sm:text-sm bg-[#FAF8F1] border border-[#D8CEB4] text-[#141D18] placeholder:text-[#66736C] focus:border-[#124B35] focus:bg-[#FFFFFF] transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1C2520] mb-2"
                        >
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          value={form.subject}
                          onChange={handleChange}
                          placeholder="e.g., Dedicated Waqf Pledge, Book Subsidy Partnership, Daurah Liaison"
                          className="w-full px-4 py-3 rounded-xl text-base sm:text-sm bg-[#FAF8F1] border border-[#D8CEB4] text-[#141D18] placeholder:text-[#66736C] focus:border-[#124B35] focus:bg-[#FFFFFF] transition-colors"
                        />
                        {errors.subject && (
                          <p className="mt-1.5 text-xs text-red-700" role="alert">
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1C2520] mb-2"
                        >
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Share details of your inquiry, proposed partnership, or bank transfer confirmation..."
                          className="w-full px-4 py-3 rounded-xl text-base sm:text-sm bg-[#FAF8F1] border border-[#D8CEB4] text-[#141D18] placeholder:text-[#66736C] focus:border-[#124B35] focus:bg-[#FFFFFF] transition-colors resize-y"
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-red-700" role="alert">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="pt-2">
                        <motion.button
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-sm font-semibold bg-waqf-gradient-btn text-[#FAF8F1] transition-all min-h-[48px]"
                        >
                          <span>Submit Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#176B4D] font-semibold mb-2">
                  Foundation Secretariat
                </p>
                <h2 className="text-2xl font-semibold text-[#124B35] tracking-[-0.02em] mb-3">
                  Official Contact Directory
                </h2>
                <p className="text-xs text-[#334139] leading-relaxed pb-5 mb-5 border-b border-[#E2DAC6]">
                  Official contact fields below are structured administrative placeholders ready to
                  be populated directly by the Foundation&rsquo;s Secretariat.
                </p>

                <dl className="divide-y divide-[#E2DAC6] text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs font-mono uppercase tracking-[0.1em] text-[#334139] mb-1">
                      Secretariat Office
                    </dt>
                    <dd className="text-[#1C2520]">
                      Northern Nigeria Secretariat — [Official Street Address to Be Updated by
                      Administrators]
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-mono uppercase tracking-[0.1em] text-[#334139] mb-1">
                      Official Email
                    </dt>
                    <dd className="font-mono text-xs text-[#334139]">
                      [Official Secretariat Email — Pending Administrative Update]
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-mono uppercase tracking-[0.1em] text-[#334139] mb-1">
                      Secretariat Telephone
                    </dt>
                    <dd className="font-mono text-xs text-[#334139]">
                      [Official Telephone Line — Pending Administrative Update]
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-mono uppercase tracking-[0.1em] text-[#334139] mb-1">
                      State Daurah Liaison Desk
                    </dt>
                    <dd className="text-[#334139]">
                      Pilot Northern States Coordination · Use the contact form for host mosque and
                      liaison requests.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-waqf-gradient-dark text-[#FAF8F1] p-7 border border-[#C5A15B]/35 shadow-institutional-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
                />
                <div className="relative z-10">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DFC285] mb-2">
                    Direct Endowment Account
                  </p>
                  <p className="text-2xl font-semibold text-[#FAF8F1] tracking-[-0.02em] mb-1.5">
                    {BANK_DETAILS.bankName}
                  </p>
                  <p className="text-xs text-[#E8DFC8] mb-1">{BANK_DETAILS.accountName}</p>
                  <p className="font-mono text-xl font-semibold tracking-wider text-[#DFC285] tabular-nums mb-5">
                    {BANK_DETAILS.accountNumber}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/donate')}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F1] border-b border-[#C5A15B] pb-1 hover:text-[#DFC285] transition-colors"
                  >
                    <span>Go to Full Donation Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
