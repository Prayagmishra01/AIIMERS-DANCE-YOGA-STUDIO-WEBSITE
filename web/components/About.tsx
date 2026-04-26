import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/site";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=1200&q=80";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-maroon/5 bg-gradient-to-b from-beige to-beige-muted py-20 md:py-28"
      aria-labelledby="about-heading"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="About us"
            id="about-heading"
            title="Where dance energy meets yoga calm"
            subtitle={`${SITE.name} is a boutique movement studio in Hathoj, Jaipur—built for real bodies, real schedules, and real results.`}
          />
        </ScrollReveal>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl border border-maroon/10 bg-white/60 shadow-xl shadow-maroon-900/10 ring-1 ring-white/60 backdrop-blur-md">
              <div className="absolute inset-0 bg-gradient-to-tr from-maroon-900/10 via-transparent to-gold-500/10" />
              <Image
                src={ABOUT_IMAGE}
                alt="Certified yoga instructor guiding alignment in a peaceful studio"
                width={900}
                height={1100}
                className="h-full w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal className="order-1 space-y-6 lg:order-2" delay={0.08}>
            <p className="text-lg leading-relaxed text-maroon-900/85">
              Whether you are easing pain, building strength, or rediscovering
              joy through dance, our coaching is structured, safe, and
              surprisingly fun.
            </p>
            <div className="rounded-2xl border border-maroon/10 bg-white/70 p-6 shadow-md shadow-maroon-900/5 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                Lead trainer
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-maroon-900">
                {SITE.trainer.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-maroon-800/80">
                {SITE.trainer.title}
              </p>
              <p className="mt-4 text-base leading-relaxed text-maroon-900/80">
                {SITE.trainer.bio}
              </p>
            </div>
            <ul className="grid gap-3 text-sm text-maroon-900/80 sm:grid-cols-2">
              <li className="flex items-start gap-2 rounded-xl bg-white/60 px-3 py-2 ring-1 ring-maroon/5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                Small batches for personal attention
              </li>
              <li className="flex items-start gap-2 rounded-xl bg-white/60 px-3 py-2 ring-1 ring-maroon/5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                Therapeutic + performance pathways
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
