import { BadgeCheck, Building2, Gift, Sparkles, type LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_US } from "@/lib/site";

const WHY_ICONS: Record<string, LucideIcon> = {
  Building2,
  BadgeCheck,
  Gift,
  Sparkles,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative border-y border-maroon/5 bg-gradient-to-br from-maroon-900 via-maroon-800 to-maroon-950 py-20 text-beige md:py-28"
      aria-labelledby="why-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.12),_transparent_50%)]"
        aria-hidden
      />
      <Container className="relative">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why choose us"
            id="why-heading"
            title="Premium studio experience. Honest pricing."
            subtitle="Everything you need to start strong—without the gimmicks."
            align="center"
            tone="dark"
          />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {WHY_US.map((item, i) => {
            const Icon = WHY_ICONS[item.icon] ?? Sparkles;
            return (
              <ScrollReveal key={item.title} delay={i * 0.06}>
                <article className="group flex h-full gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-gold-500/35 hover:bg-white/10">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-300 ring-1 ring-gold-500/25 transition group-hover:scale-105 group-hover:bg-gold-500/25">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
