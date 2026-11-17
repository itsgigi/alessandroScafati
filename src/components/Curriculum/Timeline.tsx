
import type { ReactNode } from "react";
import type { Experience, ExperienceEntry } from "../../utils/types";

type TimelineProps = {
  title: string;
  entries: Experience['teather'] | Experience['cinema'] | Experience['television'] | Experience['advertise'];
};

// Evidenzia le parole chiave ("Regia", "Ruolo:", "Produzione") per rendere
// scansionabili le righe di dettaglio, che dal CMS arrivano come testo unico.
const KEYWORDS = /(Ruolo:|Regia|Produzione|Prod\.)/;
const IS_KEYWORD = /^(Ruolo:|Regia|Produzione|Prod\.)$/;

const highlightKeywords = (text: string): ReactNode[] =>
  text.split(KEYWORDS).map((part, i) =>
    IS_KEYWORD.test(part) ? (
      <span key={i} className="text-gold-light/90 font-normal">{part}</span>
    ) : (
      part
    )
  );

const Timeline = ({ title, entries }: TimelineProps) => {
  const grouped = Array.isArray(entries)
    ? entries.reduce<Map<string, { label: string; startYear: number; endYear: number | null; items: ExperienceEntry[] }>>((acc, entry) => {
        const startYear = Number(entry.year);
        const rawEndYear = entry.endYear ? Number(entry.endYear) : null;
        const endYear = Number.isNaN(rawEndYear) ? null : rawEndYear;
        const key = `${startYear}-${endYear ?? ""}`;

        if (!acc.has(key)) {
          const label = endYear && endYear !== startYear ? `${startYear}–${endYear}` : `${startYear}`;
          acc.set(key, {
            label,
            startYear,
            endYear,
            items: [],
          });
        }

        acc.get(key)?.items.push(entry);
        return acc;
      }, new Map())
    : new Map();

  const sortedGroups = Array.from(grouped.values()).sort((a, b) => {
    if (a.startYear === b.startYear) {
      const endA = a.endYear ?? a.startYear;
      const endB = b.endYear ?? b.startYear;
      return endB - endA;
    }
    return b.startYear - a.startYear;
  });

  const total = sortedGroups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section className="grid md:grid-cols-[13rem_1fr] gap-6 md:gap-12 py-12 md:py-16 border-t border-gold/15 first:border-t-0 text-left font-lato">
      <header className="md:sticky md:top-10 md:self-start">
        <h2 className="font-dancing-script font-semibold text-gold text-4xl md:text-[2.75rem] leading-tight">
          {title}
        </h2>
        {total > 0 && (
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-500">
            {total} {total === 1 ? 'produzione' : 'produzioni'}
          </p>
        )}
      </header>

      {sortedGroups.length === 0 ? (
        <p className="text-zinc-500 font-light">Nessuna esperienza disponibile</p>
      ) : (
        <ol className="relative">
          {sortedGroups.map((group) => (
            <li
              key={`${group.startYear}-${group.endYear ?? ""}`}
              className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6.5rem_1fr] gap-x-4 sm:gap-x-6 pb-8 last:pb-0"
            >
              <div className="pt-0.5 text-sm sm:text-base font-semibold tabular-nums text-gold whitespace-nowrap">
                {group.label}
              </div>

              <ul className="relative border-l border-gold/20 pl-5 sm:pl-6 space-y-5">
                {group.items.map((item: ExperienceEntry, idx: number) => (
                  <li key={`${group.startYear}-${group.endYear ?? ""}-${idx}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[calc(1.25rem+3.5px)] sm:-left-[calc(1.5rem+3.5px)] top-[0.55rem] h-[7px] w-[7px] rounded-full bg-gold ring-4 ring-black"
                    />
                    <p className="text-base sm:text-[1.05rem] font-medium text-zinc-100 leading-snug">
                      {item.description}
                    </p>
                    {item.role && (
                      <p className="mt-1 text-sm font-light leading-relaxed text-zinc-400 max-w-prose">
                        {highlightKeywords(item.role)}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};

export default Timeline;
