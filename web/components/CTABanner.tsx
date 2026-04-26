import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-20"
      aria-labelledby="cta-banner-title"
    >
      <div
        className="absolute inset-0 bg-gradient-to-r from-maroon-950 via-maroon-800 to-maroon-900"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,_rgba(212,175,55,0.2),_transparent_55%)]"
        aria-hidden
      />

      <Container className="relative text-center">
        <ScrollReveal>
          <h2
            id="cta-banner-title"
            className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Start Your Fitness Journey Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Book your free trial, tour the studio, and meet Ravish Malhotra—
            <span className="whitespace-nowrap">2 days demo</span> on us.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="#contact" variant="primary">
              Book Free Trial
            </ButtonLink>
            <ButtonLink href="tel:+918079044424" variant="secondary">
              Call +91 8079044424
            </ButtonLink>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
