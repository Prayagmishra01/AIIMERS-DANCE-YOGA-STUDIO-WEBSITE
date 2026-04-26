"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES } from "@/lib/site";

export function Gallery() {
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  const slides = GALLERY_IMAGES.map((img) => ({ src: img.src }));

  return (
    <section
      id="gallery"
      className="relative py-20 md:py-28"
      aria-labelledby="gallery-heading"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="Gallery"
            id="gallery-heading"
            title="Inside the studio"
            subtitle="A glimpse of movement, stillness, and community—demo imagery for layout preview."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="columns-2 gap-4 sm:columns-3">
            {GALLERY_IMAGES.map((img, i) => (
              <button
                key={`${img.src}-${i}`}
                type="button"
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-maroon/10 bg-white/50 shadow-md ring-1 ring-white/60 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                onClick={() => {
                  setSlide(i);
                  setOpen(true);
                }}
                aria-label={`Open gallery image: ${img.alt}`}
              >
                <Image
                  src={img.thumb}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-950/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </ScrollReveal>
      </Container>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={slide}
        slides={slides}
        on={{ view: ({ index }) => setSlide(index) }}
      />
    </section>
  );
}
