import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, MapPin } from 'lucide-react';
import { CLUB_INFO, FAQ_ITEMS } from '../data/waxobeData';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};

export function FaqAndContact() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter your question or message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Frequently Asked Questions */}
        <div id="faq">
          <div className="max-w-2xl pb-8 border-b border-[#E2DDD6]">
            <p className="text-xs font-medium text-[#6B5D5A]">
              07. Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110]">
              Visiting, Equipment, Scouts &amp; Range Rules
            </h2>
          </div>

          <div className="divide-y divide-[#E2DDD6] border-b border-[#E2DDD6]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-[#7F170E] transition-colors"
                  >
                    <span className="font-display text-xl sm:text-2xl font-semibold text-[#171110]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5C504D] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 max-w-3xl text-sm sm:text-base text-[#4A3F3D] leading-relaxed space-y-3">
                      <p>{item.answer}</p>
                      {item.actionLabel && item.actionTarget && (
                        <a
                          href={item.actionTarget}
                          target={item.isExternal ? '_blank' : undefined}
                          rel={item.isExternal ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7F170E] hover:underline underline-offset-4"
                        >
                          {item.actionLabel}
                          {item.isExternal && (
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          )}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Contact & Directions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Address & Club Contacts (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#6B5D5A]">
                08. Visit or Message Us
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110]">
                Contact WA-XO-BE Archers
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A3F3D] leading-relaxed">
                We would love to talk to you and answer any club, program, league, or membership questions you may have.
              </p>
            </div>

            <div className="bg-[#FAF9F7] border border-[#E2DDD6] rounded-lg p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#6B5D5A]">
                  Range &amp; Clubhouse Address
                </p>
                <p className="mt-1 font-display text-xl font-bold text-[#171110]">
                  {CLUB_INFO.name}
                </p>
                <address className="mt-0.5 not-italic text-sm text-[#4A3F3D]">
                  {CLUB_INFO.address.street}
                  <br />
                  {CLUB_INFO.address.cityStateZip}
                </address>
                <a
                  href={CLUB_INFO.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Get Google Maps Directions
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-[#E2DDD6]">
                <p className="text-xs font-medium text-[#6B5D5A]">
                  Mailing Address (Applications Only)
                </p>
                <address className="mt-1 not-italic font-mono text-xs text-[#171110]">
                  {CLUB_INFO.mailingAddress.name} · {CLUB_INFO.mailingAddress.box},{' '}
                  {CLUB_INFO.mailingAddress.cityStateZip}
                </address>
              </div>

              <div className="pt-4 border-t border-[#E2DDD6] space-y-2 text-xs text-[#4A3F3D]">
                <p>
                  <span className="font-semibold text-[#171110]">Friday Night Shoots:</span>{' '}
                  <a
                    href={CLUB_INFO.contacts.fridayShootsSubjectUrl}
                    className="text-[#7F170E] hover:underline"
                  >
                    {CLUB_INFO.contacts.fridayShootsEmail}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#171110]">Scouts &amp; Group Events:</span>{' '}
                  {CLUB_INFO.contacts.groupsCoordinatorName} (
                  <a
                    href={`mailto:${CLUB_INFO.contacts.groupsCoordinatorEmail}`}
                    className="text-[#7F170E] hover:underline"
                  >
                    {CLUB_INFO.contacts.groupsCoordinatorEmail}
                  </a>
                  )
                </p>
                <p>
                  <span className="font-semibold text-[#171110]">Jersey Girls League:</span>{' '}
                  {CLUB_INFO.contacts.leaguesCoordinatorName} ·{' '}
                  <span className="font-mono tabular-nums">
                    {CLUB_INFO.contacts.leaguesCoordinatorPhone}
                  </span>{' '}
                  (
                  <a
                    href={`mailto:${CLUB_INFO.contacts.leaguesCoordinatorEmail}`}
                    className="text-[#7F170E] hover:underline"
                  >
                    {CLUB_INFO.contacts.leaguesCoordinatorEmail}
                  </a>
                  )
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF9F7] border border-[#E2DDD6] rounded-lg p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto space-y-4">
                <CheckCircle2
                  className="w-10 h-10 text-[#7F170E] mx-auto"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-bold text-[#171110]">
                  We’ll Be In Touch Soon
                </h3>
                <p className="text-sm text-[#4A3F3D] leading-relaxed">
                  Thank you, <span className="font-semibold">{form.firstName}</span>. Your message summary is ready—you can also open your email client directly to send it to our volunteer staff.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${CLUB_INFO.contacts.fridayShootsEmail}?subject=${encodeURIComponent(
                      `WA-XO-BE Club Inquiry from ${form.firstName} ${form.lastName}`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.firstName} ${form.lastName}\nEmail: ${form.email}\nPhone: ${form.phone || 'Not provided'}\n\nMessage:\n${form.message}`
                    )}`}
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors"
                  >
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 text-sm font-medium text-[#171110] bg-white border border-[#D4CEC6] hover:bg-[#F2EFEB] rounded-md transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-first"
                      className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      id="contact-first"
                      type="text"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, firstName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-[#7F170E]">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last"
                      className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-last"
                      type="text"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, lastName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs text-[#7F170E]">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#7F170E]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                  >
                    Write a Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#7F170E]">{errors.message}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#6B5D5A]">
                    For Friday Night Shoot bookings, include archer count &amp; ages.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    Submit Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
