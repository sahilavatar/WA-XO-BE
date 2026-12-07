import { useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import {
  CLUB_INFO,
  CLUB_OFFICERS,
  FACILITIES,
  HISTORY_TIMELINE,
} from '../data/waxobeData';
import { SafeImage } from './SafeImage';

export function FacilitiesAndHistory() {
  const [selectedFacilityId, setSelectedFacilityId] = useState(FACILITIES[0].id);
  const activeFacility =
    FACILITIES.find((f) => f.id === selectedFacilityId) ?? FACILITIES[0];

  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-b border-[#E2DDD6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Club Tour & Facilities */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2DDD6]">
            <div>
              <p className="text-xs font-medium text-[#6B5D5A]">
                01. Club Tour &amp; Range Facilities
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110] text-balance">
                22.9 Acres Built for Every Archery Discipline
              </h2>
            </div>

            <a
              href={CLUB_INFO.social.clubTourVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#171110] bg-[#F2EFEB] hover:bg-[#E7E2DC] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <PlayCircle className="w-4 h-4 text-[#7F170E]" aria-hidden="true" />
              Take the Video Club Tour
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Selector list (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {FACILITIES.map((facility, idx) => {
                const isActive = facility.id === activeFacility.id;
                return (
                  <button
                    key={facility.id}
                    type="button"
                    onClick={() => setSelectedFacilityId(facility.id)}
                    className={`text-left p-5 rounded-lg border transition-colors ${
                      isActive
                        ? 'bg-[#7F170E] text-white border-[#7F170E]'
                        : 'bg-[#FAF9F7] text-[#171110] border-[#E2DDD6] hover:bg-[#F2EFEB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isActive ? 'text-[#FBECC5]' : 'text-[#6B5D5A]'
                        }`}
                      >
                        0{idx + 1} · {facility.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold">
                      {facility.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs ${
                        isActive ? 'text-[#F7ECEA]' : 'text-[#5C504D]'
                      }`}
                    >
                      {facility.specs}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Facility Media & Details (7 cols) */}
            <div className="lg:col-span-7 flex flex-col border border-[#E2DDD6] rounded-lg overflow-hidden bg-[#FAF9F7]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1413]">
                <SafeImage
                  src={activeFacility.image}
                  alt={activeFacility.alt}
                  fallbackTitle={activeFacility.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#6B5D5A]">
                    {activeFacility.specs}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#171110]">
                    {activeFacility.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4A3F3D] leading-relaxed">
                    {activeFacility.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: History & Club Officers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
          {/* History Timeline (8 cols) */}
          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-[#6B5D5A]">
              02. Club Heritage · Since July 1946
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110] text-balance">
              From a Milltown Sandpit to 22.9 Acres in South Brunswick
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A3F3D] leading-relaxed max-w-2xl">
              WA-XO-BE Archers, Inc. is one of the oldest archery organizations in New Jersey and among the most well-known clubs in the National Field Archery Association, having produced countless state and national champions.
            </p>

            <ol className="mt-8 divide-y divide-[#E2DDD6] border-t border-b border-[#E2DDD6]">
              {HISTORY_TIMELINE.map((stage) => (
                <li
                  key={stage.period}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-sm font-medium text-[#7F170E] tabular-nums">
                      {stage.period}
                    </p>
                    <p className="text-xs text-[#6B5D5A] mt-0.5">{stage.location}</p>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-xl font-semibold text-[#171110]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A3F3D] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Club Officers Directory (4 cols) */}
          <div className="lg:col-span-4">
            <div className="bg-[#FAF9F7] border border-[#E2DDD6] rounded-lg p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#6B5D5A]">
                    Club Governance
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#171110]">
                    Club Officers
                  </h3>
                </div>
                <img
                  src="./assets/waxobe-logo.png"
                  alt="WA-XO-BE Archers crest"
                  className="w-11 h-auto object-contain mix-blend-multiply shrink-0"
                />
              </div>
              <p className="mt-1.5 text-xs text-[#5C504D]">
                Elected volunteer leadership overseeing range safety, operations, and member governance.
              </p>

              <dl className="mt-6 divide-y divide-[#E2DDD6] border-t border-[#E2DDD6]">
                {CLUB_OFFICERS.map((officer) => (
                  <div
                    key={officer.role}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-xs font-medium text-[#6B5D5A]">
                      {officer.role}
                    </dt>
                    <dd className="text-sm font-semibold text-[#171110] text-right">
                      {officer.name}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-5 border-t border-[#E2DDD6]">
                <p className="text-xs text-[#5C504D] leading-relaxed">
                  Monthly club meetings are held on the{' '}
                  <span className="font-semibold text-[#171110]">
                    2nd Monday of each month at 6:30 PM
                  </span>{' '}
                  at 53 Major Rd, Monmouth Junction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
