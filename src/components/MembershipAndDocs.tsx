import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import {
  CLUB_DOCUMENTS,
  CLUB_INFO,
  MEMBERSHIP_RATES,
  MEMBERSHIP_STEPS,
} from '../data/waxobeData';

type TierKey = 'adult' | 'family' | 'junior' | 'college';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function MembershipAndDocs() {
  const [selectedTier, setSelectedTier] = useState<TierKey>('adult');
  const [hasSpouse, setHasSpouse] = useState(true);
  const [extraMembers, setExtraMembers] = useState(0);
  const [joinMonthIndex, setJoinMonthIndex] = useState(0);

  const prorationFactor = (12 - joinMonthIndex) / 12;

  const baseDuesMap: Record<TierKey, number> = {
    adult: 160,
    family: 160 + (hasSpouse ? 26.65 : 0) + extraMembers * 10.66,
    junior: 53.3,
    college: 53.3,
  };

  const initiationMap: Record<TierKey, number> = {
    adult: 106.6,
    family: 106.6,
    junior: 0,
    college: 0,
  };

  const proratedDues = baseDuesMap[selectedTier] * prorationFactor;
  const initiationNow = initiationMap[selectedTier];
  const subtotal = proratedDues + initiationNow;
  const salesTax = subtotal * 0.07;
  const estimatedTotal = subtotal + salesTax;
  const proratedWorkHours = Math.round(20 * prorationFactor);

  return (
    <section
      id="membership"
      className="py-20 lg:py-24 bg-[#FAF9F7] border-b border-[#E2DDD6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#6B5D5A]">
            06. Become a Member &amp; Document Library
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110] text-balance">
            Member-Driven Club Access &amp; Two-Meeting Application
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A3F3D] leading-relaxed">
            WA-XO-BE Archers is a member-driven organization. Full membership grants 24/7 access to our indoor 20-lane hall, 28-target outdoor field and 3D courses, and tuning workshop.
          </p>
        </div>

        {/* 4-Step Application Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEMBERSHIP_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-[#E2DDD6] rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-sm font-semibold text-[#7F170E] tabular-nums">
                  Step {item.step}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#171110]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A3F3D] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Rates Table + Interactive Prorated Dues Estimator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official Rates Table (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E2DDD6] rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171110]">
              Current Annual Membership Rates
            </h3>
            <p className="mt-1.5 text-sm text-[#5C504D]">
              Check payment preferred. All fees are subject to 7% NJ sales tax.
            </p>

            <div className="mt-6 overflow-x-auto border border-[#E2DDD6] rounded-md">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F7] border-b border-[#E2DDD6] text-xs font-semibold text-[#5C504D]">
                    <th className="py-3 px-4">Membership Type</th>
                    <th className="py-3 px-4">Initiation Fee</th>
                    <th className="py-3 px-4">Annual Dues</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DDD6] text-sm">
                  {MEMBERSHIP_RATES.map((rate) => (
                    <tr key={rate.tier}>
                      <td className="py-3.5 px-4 align-top">
                        <p className="font-semibold text-[#171110]">{rate.tier}</p>
                        <p className="mt-0.5 text-xs text-[#6B5D5A]">{rate.details}</p>
                      </td>
                      <td className="py-3.5 px-4 align-top font-mono text-xs text-[#171110] tabular-nums">
                        {rate.initiationFee}
                      </td>
                      <td className="py-3.5 px-4 align-top font-mono text-xs font-semibold text-[#7F170E] tabular-nums">
                        {rate.annualDues}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-[#E2DDD6] text-xs text-[#4A3F3D] leading-relaxed">
              <div>
                <p className="font-semibold text-[#171110]">
                  Work Hours &amp; Proration Policy
                </p>
                <p className="mt-1">
                  All members are required to fulfill a mandatory{' '}
                  <span className="font-semibold text-[#171110]">
                    20 hours of club work per year
                  </span>
                  . Work hours and dues are prorated based on the month of application submittal.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#171110]">Mail Applications To</p>
                <address className="mt-1 not-italic font-mono text-xs text-[#171110]">
                  {CLUB_INFO.mailingAddress.name}
                  <br />
                  {CLUB_INFO.mailingAddress.box}
                  <br />
                  {CLUB_INFO.mailingAddress.cityStateZip}
                </address>
                <p className="mt-1 text-[#6B5D5A]">
                  Mailed applications must arrive at least 2 days before the monthly meeting.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Dues Estimator (5 cols) — Exact #7F170E Crimson */}
          <div className="lg:col-span-5 bg-[#7F170E] text-white rounded-lg p-6 sm:p-8">
            <p className="text-xs font-medium text-[#FBECC5]">
              Membership Calculator
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Estimate Prorated Dues &amp; Tax
            </h3>
            <p className="mt-1.5 text-xs text-[#F7ECEA] leading-relaxed">
              Calculates initiation, prorated dues, 7% NJ sales tax, and prorated annual work hours from published club rates.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="tier-select"
                  className="block text-xs font-medium text-[#F7ECEA] mb-1.5"
                >
                  Membership Tier
                </label>
                <select
                  id="tier-select"
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value as TierKey)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#62110A] border border-white/25 rounded-md text-white focus:outline-none focus:border-[#FBECC5]"
                >
                  <option value="adult">Adult Membership</option>
                  <option value="family">Family Membership</option>
                  <option value="junior">Junior Membership</option>
                  <option value="college">College Student Membership</option>
                </select>
              </div>

              {selectedTier === 'family' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <label className="flex items-center gap-2 text-xs text-[#F7ECEA] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasSpouse}
                      onChange={(e) => setHasSpouse(e.target.checked)}
                      className="w-4 h-4 accent-[#FBECC5]"
                    />
                    Include Spouse (+$26.65/yr)
                  </label>

                  <div>
                    <label
                      htmlFor="extra-family"
                      className="block text-xs text-[#F7ECEA] mb-1"
                    >
                      Additional Active Members (+$10.66 ea)
                    </label>
                    <select
                      id="extra-family"
                      value={extraMembers}
                      onChange={(e) => setExtraMembers(Number(e.target.value))}
                      className="w-full px-3 py-1.5 text-xs bg-[#62110A] border border-white/25 rounded text-white tabular-nums"
                    >
                      {[0, 1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} additional
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="join-month"
                  className="block text-xs font-medium text-[#F7ECEA] mb-1.5"
                >
                  Application Submission Month
                </label>
                <select
                  id="join-month"
                  value={joinMonthIndex}
                  onChange={(e) => setJoinMonthIndex(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#62110A] border border-white/25 rounded-md text-white focus:outline-none focus:border-[#FBECC5]"
                >
                  {MONTHS.map((m, idx) => (
                    <option key={m} value={idx}>
                      {m} ({12 - idx}/12 of year)
                    </option>
                  ))}
                </select>
              </div>

              <dl className="mt-4 pt-4 border-t border-white/20 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#F7ECEA]">Initiation Fee</dt>
                  <dd className="font-mono tabular-nums">
                    {selectedTier === 'college'
                      ? '$0.00 due now ($100 deferred)'
                      : `$${initiationNow.toFixed(2)}`}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#F7ECEA]">Prorated Annual Dues</dt>
                  <dd className="font-mono tabular-nums">${proratedDues.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#F7ECEA]">NJ Sales Tax (7%)</dt>
                  <dd className="font-mono tabular-nums">${salesTax.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/20 text-base font-semibold">
                  <dt className="text-[#FBECC5]">Estimated Check Total</dt>
                  <dd className="font-mono text-[#FBECC5] tabular-nums">
                    ${estimatedTotal.toFixed(2)}
                  </dd>
                </div>
                <div className="flex justify-between text-xs pt-1 text-[#EAD7D5]">
                  <dt>Prorated Annual Work Requirement</dt>
                  <dd className="font-mono tabular-nums">{proratedWorkHours} hrs</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Document Library */}
        <div id="documents" className="bg-white border border-[#E2DDD6] rounded-lg p-6 sm:p-8">
          <div className="pb-5 border-b border-[#E2DDD6]">
            <p className="text-xs font-medium text-[#6B5D5A]">
              Club Document Library
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#171110]">
              Download Application &amp; Waiver PDFs
            </h3>
            <p className="mt-1 text-xs text-[#5C504D]">
              All club forms are provided in PDF format. Bring completed copies to the monthly meeting on the 2nd Monday at 6:30 PM.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLUB_DOCUMENTS.map((doc) => (
              <a
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-[#FAF9F7] border border-[#E2DDD6] hover:border-[#7F170E] hover:bg-[#F9ECEB] rounded-lg transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#6B5D5A]">
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#7F170E]" aria-hidden="true" />
                      {doc.format}
                    </span>
                    <Download
                      className="w-4 h-4 text-[#7F170E] group-hover:translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-3 font-display text-xl font-bold text-[#171110]">
                    {doc.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#4A3F3D] leading-relaxed">
                    {doc.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#7F170E]">
                  Download PDF
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
