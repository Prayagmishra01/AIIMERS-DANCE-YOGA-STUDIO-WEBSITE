"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/site";

const INTERVAL_MS = 6000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const n = TESTIMONIALS.length;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % n),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [n, reduce]);

  const prev = () => setIndex((i) => (i - 1 + n) % n);
  const next = () => setIndex((i) => (i + 1) % n);

  const t = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="relative border-t border-maroon/5 bg-beige-muted/80 py-20 md:py-28"
      aria-labelledby="testimonials-heading"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="Testimonials"
            id="testimonials-heading"
            title="Loved by Jaipur movers & mindful movers"
            subtitle="Real stories from students exploring yoga classes in Jaipur and dance classes in Hathoj Jaipur."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute -left-2 top-6 text-gold-500/30 sm:-left-4">
              <Quote className="h-16 w-16 sm:h-24 sm:w-24" aria-hidden />
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-maroon/10 bg-white/75 p-8 shadow-xl shadow-maroon-900/10 ring-1 ring-white/80 backdrop-blur-md sm:p-10 md:p-12">
              <div className="mb-4 flex gap-1" aria-hidden>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-gold-500 text-gold-500"
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={t.name}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="font-heading text-xl font-medium leading-relaxed text-maroon-900 sm:text-2xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8 text-sm">
                    <span className="font-semibold text-maroon-900">
                      {t.name}
                    </span>
                    <span className="text-maroon-800/70"> · {t.area}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between gap-4">
                <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Show testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        i === index
                          ? "w-8 bg-maroon-800"
                          : "w-2 bg-maroon-900/20 hover:bg-maroon-900/35"
                      }`}
                      onClick={() => setIndex(i)}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-maroon/15 bg-white text-maroon-900 shadow-sm transition hover:border-gold-500/40 hover:bg-beige"
                    aria-label="Previous testimonial"
                    onClick={prev}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-maroon/15 bg-white text-maroon-900 shadow-sm transition hover:border-gold-500/40 hover:bg-beige"
                    aria-label="Next testimonial"
                    onClick={next}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
