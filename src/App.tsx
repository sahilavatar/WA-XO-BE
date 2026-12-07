import { useState } from 'react';
import { X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EventsAndAnnouncements } from './components/EventsAndAnnouncements';
import { FacilitiesAndHistory } from './components/FacilitiesAndHistory';
import { ProgramsSection } from './components/ProgramsSection';
import { LeaguesAndResults } from './components/LeaguesAndResults';
import { MembershipAndDocs } from './components/MembershipAndDocs';
import { FaqAndContact } from './components/FaqAndContact';
import { Footer } from './components/Footer';

export default function App() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#171110]">
      {bannerVisible && (
        <div
          role="region"
          aria-label="Redesign credit"
          className="bg-[#171110] text-[#FBECC5] border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 text-xs font-medium">
            <span className="truncate">Concept Redesign by Sahil Banerjee</span>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss concept redesign banner"
              className="inline-flex items-center justify-center w-6 h-6 rounded text-[#EAE4DF] hover:text-white hover:bg-white/10 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBECC5]"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <EventsAndAnnouncements />
        <FacilitiesAndHistory />
        <ProgramsSection />
        <LeaguesAndResults />
        <MembershipAndDocs />
        <FaqAndContact />
      </main>
      <Footer />
    </div>
  );
}
