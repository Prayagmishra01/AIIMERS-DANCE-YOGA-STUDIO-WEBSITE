import {
  Baby,
  Brain,
  Dumbbell,
  Flame,
  HeartPulse,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/site";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  HeartPulse,
  Flame,
  Brain,
  Dumbbell,
  Baby,
  Wind,
};

export function Services() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28"
      aria-labelledby="services-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"
        aria-hidden
      />
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="Services"
            id="services-heading"
            title="Programs designed for Jaipur lifestyles"
            subtitle="From therapeutic yoga to high-energy dance—pick your lane (or blend both)."
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon] ?? HeartPulse;
            return (
              <ScrollReveal key={s.title} delay={i * 0.05}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/10 bg-white/70 p-6 shadow-md shadow-maroon-900/5 ring-1 ring-white/60 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-gold-500/35 hover:shadow-xl hover:shadow-maroon-900/10">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-900/5 text-maroon-900 transition group-hover:bg-maroon-900 group-hover:text-beige">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-maroon-900">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-maroon-900/75">
                    {s.description}
                  </p>
                  <div className="mt-5 h-px w-0 bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-300 group-hover:w-full" />
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
