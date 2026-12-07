import { ArrowRight, PlayCircle } from 'lucide-react';
import { CLUB_INFO, HERO_MEDIA } from '../data/waxobeData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section id="top" className="relative bg-[#171110] text-white">
      {/* Main Hero Frame */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center overflow-hidden">
        <SafeImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          fallbackTitle={CLUB_INFO.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Measured dark oxblood-charcoal scrim for WCAG AA contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#140D0C]/95 via-[#171110]/82 to-[#171110]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#FBECC5] tracking-wide mb-4">
                Established {CLUB_INFO.foundedYear} · {CLUB_INFO.affiliation} · Monmouth Junction, NJ
              </p>

              <h1 className="font-display font-bold tracking-tight text-white text-balance leading-[1.02] text-[clamp(2.5rem,5vw,4.25rem)]">
                New Jersey’s Home for Indoor, Field &amp; 3D Archery
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#EAE4DF] leading-relaxed max-w-xl">
                {CLUB_INFO.tagline} {CLUB_INFO.mission}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#friday-shoots"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#7F170E] hover:bg-[#62110A] border border-white/15 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBECC5]"
                >
                  Book Friday Night Shoot
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={CLUB_INFO.social.clubTourVideo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#FBECC5] hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  Watch Club Tour Video
                </a>
              </div>
            </div>

            {/* Official Heritage Arrowhead Emblem Display */}
            <div className="hidden lg:flex flex-col items-center shrink-0 bg-[#FAF9F7]/95 border border-[#E2DDD6] rounded-lg p-6 shadow-xl">
              <img
                src="./assets/waxobe-logo.png"
                alt="Official WA-XO-BE Archers arrowhead crest with red eagle and arrow"
                className="w-44 h-auto object-contain mix-blend-multiply"
              />
              <p className="mt-3 font-mono text-xs font-medium text-[#4A3F3D] tabular-nums">
                Est. 1946 · 53 Major Rd
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Club Fact Strip below hero */}
      <div className="bg-[#1E1413] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="py-5 sm:pr-6">
              <dt className="text-xs font-medium text-[#C8BEB8]">Heritage</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
                Founded July 1946
              </dd>
              <p className="mt-0.5 text-xs text-[#DFD7D2]">Milltown roots · Major Rd since 1968</p>
            </div>

            <div className="py-5 sm:px-6">
              <dt className="text-xs font-medium text-[#C8BEB8]">Indoor Target Hall</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
                20 NFAA Lanes
              </dd>
              <p className="mt-0.5 text-xs text-[#DFD7D2]">20-yard competition &amp; league hall</p>
            </div>

            <div className="py-5 sm:px-6">
              <dt className="text-xs font-medium text-[#C8BEB8]">Outdoor Grounds</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
                22.9 Private Acres
              </dd>
              <p className="mt-0.5 text-xs text-[#DFD7D2]">28-target field, 3D &amp; broadhead ranges</p>
            </div>

            <div className="py-5 sm:pl-6">
              <dt className="text-xs font-medium text-[#C8BEB8]">Public &amp; Member Access</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
                Fridays 7–9 PM Public
              </dd>
              <p className="mt-0.5 text-xs text-[#DFD7D2]">24/7 range access for active members</p>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
