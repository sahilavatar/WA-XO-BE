import { useState } from 'react';
import { ArrowUpRight, Check, Mail } from 'lucide-react';
import {
  CLUB_INFO,
  COMMUNITY_PROGRAMS,
  FRIDAY_NIGHT_SHOOTS,
  JOAD_PROGRAM,
} from '../data/waxobeData';
import { SafeImage } from './SafeImage';

export function ProgramsSection() {
  const [archerName, setArcherName] = useState('');
  const [adults, setAdults] = useState(1);
  const [youth, setYouth] = useState(0);
  const [ownBow, setOwnBow] = useState('Club Equipment Needed');
  const [copied, setCopied] = useState(false);

  const totalCost = adults * 10 + youth * 5;
  const totalArchers = adults + youth;

  const emailSubject = encodeURIComponent(
    `Friday Night Shoot Registration Request - ${archerName.trim() || 'Guest'}`
  );
  const emailBodyText = `Hello WA-XO-BE Friday Night Shoots Team,\n\nI would like to pre-register for the upcoming Friday Night Shoot (arriving by 6:30 PM, shooting 7:00 PM - 9:00 PM):\n\nPrimary Contact / Archer: ${archerName.trim() || '[Your Full Name]'}\nAdults (18+, $10 each): ${adults}\nYouth (17 & under, $5 each) / College w/ ID ($5): ${youth}\nTotal Archers: ${totalArchers} (Estimated Fee: $${totalCost})\nEquipment: ${ownBow}\n\nI understand minors under 18 must be accompanied by a legal guardian remaining on site, and capacity is limited to 30 pre-registered archers.\n\nThank you!`;
  const mailtoHref = `mailto:${CLUB_INFO.contacts.fridayShootsEmail}?subject=${emailSubject}&body=${encodeURIComponent(emailBodyText)}`;

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CLUB_INFO.contacts.fridayShootsEmail}\nSubject: Friday Night Shoot Registration Request\n\n${emailBodyText}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be restricted in some browsers; mailto remains primary action
    }
  };

  return (
    <section id="programs" className="py-20 lg:py-24 bg-[#FAF9F7] border-b border-[#E2DDD6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#6B5D5A]">
            03. Club Programs &amp; Instruction
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110] text-balance">
            Open Public Shooting, Youth Olympic Pathways &amp; University Outreach
          </h2>
        </div>

        {/* Friday Night Shoots Feature Block */}
        <div
          id="friday-shoots"
          className="bg-white border border-[#E2DDD6] rounded-lg p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Details (7 cols) */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#7F170E]">
                Public Program · {FRIDAY_NIGHT_SHOOTS.schedule}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#171110]">
                {FRIDAY_NIGHT_SHOOTS.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#5C504D]">
                {FRIDAY_NIGHT_SHOOTS.arrivalRequirement} · {FRIDAY_NIGHT_SHOOTS.capacity}
              </p>

              {/* Pricing Strip */}
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E2DDD6]">
                {FRIDAY_NIGHT_SHOOTS.pricing.map((tier) => (
                  <div key={tier.group}>
                    <dt className="text-xs text-[#6B5D5A]">{tier.group}</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-[#171110] tabular-nums">
                      {tier.fee}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 space-y-3">
                {FRIDAY_NIGHT_SHOOTS.rules.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 text-sm text-[#4A3F3D] leading-relaxed"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7F170E] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Pre-Registration Composer (5 cols) */}
            <div className="lg:col-span-5 bg-[#FAF9F7] border border-[#E2DDD6] rounded-lg p-6 sm:p-7">
              <h4 className="font-display text-2xl font-bold text-[#171110]">
                Pre-Registration Request
              </h4>
              <p className="mt-1 text-xs text-[#5C504D] leading-relaxed">
                Reservations are confirmed by email on a first-come, first-served basis (30-archer limit).
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="friday-name"
                    className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                  >
                    Primary Contact / Archer Name
                  </label>
                  <input
                    id="friday-name"
                    type="text"
                    value={archerName}
                    onChange={(e) => setArcherName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="friday-adults"
                      className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                    >
                      Adults ($10)
                    </label>
                    <select
                      id="friday-adults"
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] tabular-nums focus:outline-none focus:border-[#7F170E]"
                    >
                      {[0, 1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Adult' : 'Adults'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="friday-youth"
                      className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                    >
                      Youth / College ($5)
                    </label>
                    <select
                      id="friday-youth"
                      value={youth}
                      onChange={(e) => setYouth(Number(e.target.value))}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] tabular-nums focus:outline-none focus:border-[#7F170E]"
                    >
                      {[0, 1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Archer' : 'Archers'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="friday-equipment"
                    className="block text-xs font-medium text-[#4A3F3D] mb-1.5"
                  >
                    Equipment Preference
                  </label>
                  <select
                    id="friday-equipment"
                    value={ownBow}
                    onChange={(e) => setOwnBow(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#D4CEC6] rounded-md text-[#171110] focus:outline-none focus:border-[#7F170E]"
                  >
                    <option value="Club Equipment Needed">
                      Need Free Club Equipment
                    </option>
                    <option value="Bringing Personal Bow (Needs Safety Inspection)">
                      Bringing Personal Bow (for inspection)
                    </option>
                  </select>
                </div>

                <div className="pt-2 border-t border-[#E2DDD6] flex items-center justify-between text-sm">
                  <span className="text-[#5C504D]">Estimated Range Fee</span>
                  <span className="font-mono font-semibold text-[#171110] tabular-nums">
                    ${totalCost} ({totalArchers} {totalArchers === 1 ? 'archer' : 'archers'})
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a
                    href={mailtoHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Email Registration
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyTemplate}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#171110] bg-white border border-[#D4CEC6] hover:bg-[#F2EFEB] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#7F170E]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      'Copy Email Text'
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#6B5D5A]">
                  Direct email:{' '}
                  <a
                    href={CLUB_INFO.contacts.fridayShootsSubjectUrl}
                    className="font-medium text-[#7F170E] underline-offset-2 hover:underline"
                  >
                    {CLUB_INFO.contacts.fridayShootsEmail}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* JOAD & Community Programs Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* JOAD Card (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E2DDD6] rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#1E1413]">
              <SafeImage
                src={JOAD_PROGRAM.image}
                alt={JOAD_PROGRAM.alt}
                fallbackTitle="WA-XO-BE JOAD Program"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#6B5D5A]">
                  USA Archery · {JOAD_PROGRAM.ages}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#171110]">
                  {JOAD_PROGRAM.title} ({JOAD_PROGRAM.fullName})
                </h3>
                <p className="mt-3 text-sm text-[#4A3F3D] leading-relaxed">
                  {JOAD_PROGRAM.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {JOAD_PROGRAM.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-[#4A3F3D]"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7F170E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2DDD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5C504D] max-w-md">
                  {JOAD_PROGRAM.statusNote}
                </p>
                <a
                  href={CLUB_INFO.social.joadFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  JOAD Facebook Group
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Rutgers, Township & Scout Groups (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-[#E2DDD6] rounded-lg p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#6B5D5A]">
                University &amp; Group Instruction
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#171110]">
                Rutgers, Adult Ed &amp; Scout Partnerships
              </h3>
              <p className="mt-3 text-sm text-[#4A3F3D] leading-relaxed">
                Beyond public Friday nights and member leagues, WA-XO-BE partners with regional educational and youth organizations to bring structured archery instruction to Central New Jersey.
              </p>

              <ul className="mt-6 divide-y divide-[#E2DDD6] border-t border-b border-[#E2DDD6]">
                {COMMUNITY_PROGRAMS.map((item) => (
                  <li key={item} className="py-3.5 text-sm text-[#171110] leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 bg-[#FAF9F7] border border-[#E2DDD6] rounded-md p-5">
              <p className="text-xs font-medium text-[#6B5D5A]">
                Scout Groups &amp; Corporate Team Building
              </p>
              <p className="mt-1 text-sm text-[#171110]">
                To schedule a private Scout or team-building session, contact{' '}
                <span className="font-semibold">{CLUB_INFO.contacts.groupsCoordinatorName}</span>:
              </p>
              <a
                href={`mailto:${CLUB_INFO.contacts.groupsCoordinatorEmail}`}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7F170E] hover:underline underline-offset-4"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {CLUB_INFO.contacts.groupsCoordinatorEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
