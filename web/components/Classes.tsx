import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CLASS_DAYS,
  CLASS_ROWS,
  type ClassCell,
} from "@/lib/site";

function chipClass(cell: ClassCell): string {
  if (cell.type === "empty") {
    return "border-dashed border-maroon/15 bg-white/40 text-maroon-900/35";
  }
  if (cell.type === "yoga") {
    return "border-maroon/15 bg-maroon-900/8 text-maroon-900";
  }
  if (cell.type === "dance") {
    return "border-gold-500/35 bg-gold-500/12 text-maroon-950";
  }
  return "border-maroon/15 bg-gradient-to-br from-maroon-900/10 to-gold-500/15 text-maroon-900";
}

export function Classes() {
  return (
    <section
      id="classes"
      className="relative py-20 md:py-28"
      aria-labelledby="classes-heading"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="Timetable"
            id="classes-heading"
            title="Dance + Yoga — structured weekly rhythm"
            subtitle="Sample schedule (subject to batch updates). Message us on WhatsApp for the latest slot availability."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="mb-6 flex flex-wrap items-center gap-4 text-xs font-medium text-maroon-900/80">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-maroon-800" /> Yoga
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-gold-500" /> Dance
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-maroon-800 to-gold-500" />{" "}
              Fusion
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="overflow-x-auto rounded-2xl border border-maroon/10 bg-white/60 shadow-lg shadow-maroon-900/5 ring-1 ring-white/70 backdrop-blur-md [-webkit-overflow-scrolling:touch]">
            <table className="min-w-[640px] w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-maroon/10 bg-maroon-900/[0.04] text-xs font-semibold uppercase tracking-wide text-maroon-900/70">
                  <th scope="col" className="sticky left-0 z-10 bg-beige/95 px-3 py-4 pl-4 backdrop-blur-sm sm:pl-5">
                    Time
                  </th>
                  {CLASS_DAYS.map((d) => (
                    <th
                      key={d}
                      scope="col"
                      className="px-3 py-4 text-center font-heading text-sm font-semibold text-maroon-900"
                    >
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CLASS_ROWS.map((row) => (
                  <tr
                    key={row.time}
                    className="border-b border-maroon/5 last:border-0"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 whitespace-nowrap bg-beige/95 px-3 py-4 pl-4 text-left text-xs font-semibold text-maroon-800 backdrop-blur-sm sm:pl-5 sm:text-sm"
                    >
                      {row.time}
                    </th>
                    {row.cells.map((cell, idx) => (
                      <td key={`${row.time}-${idx}`} className="p-2 align-top">
                        <div
                          className={`min-h-[3.25rem] rounded-xl border px-2 py-2 text-center text-xs font-medium leading-snug sm:text-[13px] ${chipClass(cell)}`}
                        >
                          {cell.label}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
