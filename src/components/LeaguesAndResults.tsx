import { useState } from 'react';
import { ArrowUpRight, Download, FileSpreadsheet, FileText } from 'lucide-react';
import {
  EVENT_RESULTS,
  JERSEY_GIRLS_RESULTS,
  LEAGUES,
  WEEKLY_CADENCE,
} from '../data/waxobeData';

type LeagueFilter = 'all' | 'active' | 'legacy';
type ResultCategory = 'All' | 'Club Championship' | 'Lancaster / Vegas' | 'NFAA / State';
type ResultsYear = '2026' | '2025' | '2024';

export function LeaguesAndResults() {
  const [leagueFilter, setLeagueFilter] = useState<LeagueFilter>('all');
  const [jgYear, setJgYear] = useState<ResultsYear>('2026');
  const [resultFilter, setResultFilter] = useState<ResultCategory>('All');

  const filteredLeagues = LEAGUES.filter((league) => {
    if (leagueFilter === 'all') return true;
    if (leagueFilter === 'active') return league.status !== 'Legacy Archive';
    return league.status === 'Legacy Archive';
  });

  const filteredResults = EVENT_RESULTS.filter((item) =>
    resultFilter === 'All' ? true : item.category === resultFilter
  );

  return (
    <section id="leagues" className="py-20 lg:py-24 bg-white border-b border-[#E2DDD6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Leagues */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2DDD6]">
            <div>
              <p className="text-xs font-medium text-[#6B5D5A]">
                04. Competitive &amp; Recreational Leagues
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110] text-balance">
                Year-Round Archery Leagues for Every Bow Style
              </h2>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F2EFEB] rounded-md self-start md:self-auto"
              role="group"
              aria-label="Filter leagues"
            >
              {[
                { key: 'all', label: 'All Leagues' },
                { key: 'active', label: 'Active & Seasonal' },
                { key: 'legacy', label: 'Legacy Archive' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setLeagueFilter(tab.key as LeagueFilter)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    leagueFilter === tab.key
                      ? 'bg-[#7F170E] text-white'
                      : 'text-[#5C504D] hover:text-[#171110]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredLeagues.map((league) => (
              <article
                key={league.id}
                className="bg-[#FAF9F7] border border-[#E2DDD6] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#6B5D5A]">
                    {league.status} · {league.schedule}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#171110]">
                    {league.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#7F170E] tabular-nums">
                    {league.cost}
                  </p>
                  <p className="mt-1.5 text-xs text-[#5C504D]">{league.format}</p>

                  <ul className="mt-4 space-y-2 border-t border-[#E2DDD6] pt-4">
                    {league.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[#4A3F3D] leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7F170E] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(league.contact || league.note) && (
                  <div className="mt-5 pt-4 border-t border-[#E2DDD6] text-xs text-[#5C504D] space-y-1.5">
                    {league.note && (
                      <p className="font-semibold text-[#7F170E]">{league.note}</p>
                    )}
                    {league.contact && (
                      <p>
                        Coordinator: <span className="font-semibold text-[#171110]">{league.contact.name}</span>
                        {league.contact.phone && (
                          <>
                            {' · '}
                            <span className="font-mono tabular-nums">{league.contact.phone}</span>
                          </>
                        )}
                        {league.contact.email && (
                          <>
                            {' · '}
                            <a
                              href={`mailto:${league.contact.email}`}
                              className="text-[#7F170E] font-medium hover:underline"
                            >
                              {league.contact.email}
                            </a>
                          </>
                        )}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Jersey Girls Weekly Results PDF Archive */}
          <div className="mt-10 bg-[#FAF9F7] border border-[#E2DDD6] rounded-lg p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2DDD6]">
              <div>
                <p className="text-xs font-medium text-[#6B5D5A]">
                  League Standings Archive
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#171110]">
                  Jersey Girls Weekly Results
                </h3>
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 bg-[#EAE5DF] rounded-md self-start sm:self-auto"
                role="group"
                aria-label="Select Jersey Girls results season"
              >
                {(['2026', '2025', '2024'] as ResultsYear[]).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setJgYear(yr)}
                    className={`px-3.5 py-1.5 text-xs font-mono font-semibold rounded transition-colors tabular-nums ${
                      jgYear === yr
                        ? 'bg-[#7F170E] text-white'
                        : 'text-[#4A3F3D] hover:text-[#171110]'
                    }`}
                  >
                    {yr} Season
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-2.5">
              {JERSEY_GIRLS_RESULTS[jgYear].map((week) => (
                <a
                  key={`${jgYear}-${week.label}`}
                  href={week.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-semibold text-[#171110] bg-white border border-[#E2DDD6] hover:border-[#7F170E] hover:bg-[#F9ECEB] rounded-md transition-colors tabular-nums"
                >
                  <span>{week.label}</span>
                  <Download className="w-3.5 h-3.5 text-[#7F170E] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Schedule & Event Results */}
        <div id="results" className="space-y-14">
          {/* Weekly Club Schedule */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2DDD6]">
              <div>
                <p className="text-xs font-medium text-[#6B5D5A]">
                  05. Club Schedule &amp; NJSNFAA Calendar
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171110]">
                  Weekly Range &amp; Meeting Cadence
                </h2>
              </div>
              <a
                href="https://www.waxobe.com/njsnfaa-schedule"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7F170E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                NJSNFAA State Schedule Reference
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 overflow-x-auto border border-[#E2DDD6] rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F7] border-b border-[#E2DDD6] text-xs font-semibold text-[#5C504D]">
                    <th className="py-3.5 px-4">Day / Cadence</th>
                    <th className="py-3.5 px-4">Time</th>
                    <th className="py-3.5 px-4">Session</th>
                    <th className="py-3.5 px-4">Eligibility &amp; Fee</th>
                    <th className="py-3.5 px-4">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DDD6] text-sm">
                  {WEEKLY_CADENCE.map((row) => (
                    <tr key={row.event} className="hover:bg-[#FAF9F7]/80 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-[#171110] whitespace-nowrap">
                        {row.day}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#4A3F3D] tabular-nums whitespace-nowrap">
                        {row.time}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#7F170E] whitespace-nowrap">
                        {row.event}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#4A3F3D] tabular-nums">
                        {row.access}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5C504D] max-w-xs">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Competition & Tournament Event Results */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E2DDD6]">
              <div>
                <p className="text-xs font-medium text-[#6B5D5A]">
                  Recent &amp; Past Competition Records
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#171110]">
                  Event &amp; Championship Results
                </h3>
              </div>

              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFEB] rounded-md self-start md:self-auto"
                role="group"
                aria-label="Filter tournament results"
              >
                {(
                  [
                    'All',
                    'Club Championship',
                    'Lancaster / Vegas',
                    'NFAA / State',
                  ] as ResultCategory[]
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setResultFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                      resultFilter === cat
                        ? 'bg-[#7F170E] text-white'
                        : 'text-[#5C504D] hover:text-[#171110]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 overflow-x-auto border border-[#E2DDD6] rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF9F7] border-b border-[#E2DDD6] text-xs font-semibold text-[#5C504D]">
                    <th className="py-3.5 px-4">Event Name</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Updated Date</th>
                    <th className="py-3.5 px-4 text-right">Scorecard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DDD6] text-sm">
                  {filteredResults.map((res) => (
                    <tr
                      key={`${res.name}-${res.date}`}
                      className="hover:bg-[#FAF9F7]/80 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#171110]">
                        {res.name}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#5C504D]">
                        {res.category}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#4A3F3D] tabular-nums whitespace-nowrap">
                        {res.date}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#7F170E] bg-[#F9ECEB] hover:bg-[#F2DBD9] rounded transition-colors"
                        >
                          {res.format === 'XLSX' ? (
                            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          Download {res.format}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
