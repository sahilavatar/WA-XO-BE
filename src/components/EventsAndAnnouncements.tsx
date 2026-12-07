import { ArrowUpRight, Calendar, FileText } from 'lucide-react';
import { ANNOUNCEMENTS, FEATURED_EVENT } from '../data/waxobeData';

export function EventsAndAnnouncements() {
  return (
    <section className="py-16 lg:py-20 bg-[#FAF9F7] border-b border-[#E2DDD6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Featured Upcoming Event (7 columns) — Exact #7F170E Brand Crimson */}
          <div className="lg:col-span-7 bg-[#7F170E] text-white rounded-lg p-7 sm:p-9">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#FBECC5]">
              <span>Featured Club Shoot</span>
              <span aria-hidden="true">·</span>
              <span>{FEATURED_EVENT.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{FEATURED_EVENT.subtitle}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              {FEATURED_EVENT.title}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#F7ECEA] leading-relaxed">
              {FEATURED_EVENT.description}
            </p>

            <div className="mt-6 pt-6 border-t border-white/20 flex flex-wrap items-center gap-5">
              <a
                href={FEATURED_EVENT.recentChampionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#171110] bg-[#FBECC5] hover:bg-[#F5DFAA] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Recent Club Champions (PDF)
              </a>
              <a
                href="#results"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#FBECC5] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                View All Past Event Results
              </a>
            </div>
          </div>

          {/* Club Announcements (5 columns) */}
          <div className="lg:col-span-5">
            <div className="pb-4 border-b border-[#E2DDD6]">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171110]">
                Club Announcements
              </h2>
              <p className="mt-1 text-sm text-[#5C504D]">
                Current bulletins, partnerships, and program notices
              </p>
            </div>

            <div className="divide-y divide-[#E2DDD6]">
              {ANNOUNCEMENTS.map((item) => (
                <article key={item.id} className="py-5 first:pt-4 last:pb-0">
                  <p className="text-xs font-medium text-[#6B5D5A]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#171110]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4A3F3D] leading-relaxed">
                    {item.summary}
                  </p>
                  <a
                    href={item.linkUrl}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold text-[#7F170E] hover:text-[#62110A] underline-offset-4 hover:underline"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
