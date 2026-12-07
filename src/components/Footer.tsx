import { ArrowUpRight } from 'lucide-react';
import { CLUB_INFO } from '../data/waxobeData';

export function Footer() {
  return (
    <footer className="bg-[#171110] text-[#EAE4DF] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 flex items-start gap-4">
            <div className="bg-[#FAF9F7] rounded-md p-2 shrink-0">
              <img
                src="./assets/waxobe-logo.png"
                alt="WA-XO-BE Archers emblem"
                className="w-12 h-auto object-contain mix-blend-multiply"
              />
            </div>
            <div className="space-y-2">
              <p className="font-display text-2xl font-bold text-white tracking-tight">
                {CLUB_INFO.name}
              </p>
              <p className="text-sm text-[#C8BEB8] max-w-sm leading-relaxed">
                {CLUB_INFO.tagline}
              </p>
              <p className="text-xs text-[#9C9089]">
                {CLUB_INFO.affiliation} · {CLUB_INFO.stateAffiliation}
              </p>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="font-semibold text-white">Club Grounds &amp; Mail</p>
            <p className="text-xs text-[#C8BEB8]">
              Range: {CLUB_INFO.address.street}, {CLUB_INFO.address.cityStateZip}
            </p>
            <p className="text-xs text-[#C8BEB8]">
              Mail: {CLUB_INFO.mailingAddress.box}, {CLUB_INFO.mailingAddress.cityStateZip}
            </p>
            <p className="text-xs text-[#C8BEB8]">
              Meetings: 2nd Monday of each month at 6:30 PM
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-white">Club Links</p>
            <ul className="space-y-1.5 text-xs text-[#C8BEB8]">
              <li>
                <a
                  href={CLUB_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FBECC5] transition-colors"
                >
                  Facebook (@officialWaXoBe)
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CLUB_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FBECC5] transition-colors"
                >
                  Instagram (@waxobe_archers)
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CLUB_INFO.social.joadFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FBECC5] transition-colors"
                >
                  Wa-Xo-Be JOAD Group
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CLUB_INFO.social.merchStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FBECC5] transition-colors"
                >
                  Club Merchandise (Yours Truly Designs)
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9C9089]">
          <p>
            © {new Date().getFullYear()} {CLUB_INFO.legalName} · Monmouth Junction, NJ
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#programs" className="hover:text-white transition-colors">
              Programs
            </a>
            <a href="#leagues" className="hover:text-white transition-colors">
              Leagues
            </a>
            <a href="#results" className="hover:text-white transition-colors">
              Results
            </a>
            <a href="#membership" className="hover:text-white transition-colors">
              Membership
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
