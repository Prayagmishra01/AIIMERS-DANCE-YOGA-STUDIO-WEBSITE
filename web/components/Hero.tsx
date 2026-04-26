"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1920&q=80";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["0%", "28%"],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [1, 1.06],
  );

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-16 sm:pt-20"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 -top-[15%] h-[130%] will-change-transform"
        aria-hidden
      >
        <Image
          src={HERO_IMAGE}
          alt="Yoga and dance studio atmosphere with warm lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        className="absolute inset-0 bg-gradient-to-b from-maroon-950/85 via-maroon-900/70 to-maroon-950/90"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.18),_transparent_55%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-24 pt-10 text-center sm:px-6 lg:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 font-brand text-2xl text-gold-300 sm:text-3xl"
        >
          {SITE.name}
        </motion.p>
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-heading max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          {SITE.headline}
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl"
        >
          {SITE.tagline}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:max-w-lg sm:flex-row sm:items-center"
        >
          <ButtonLink
            href="#contact"
            variant="primary"
            className="w-full sm:w-auto"
          >
            Book Free Demo
          </ButtonLink>
          <ButtonLink
            href={`tel:${SITE.phoneTel}`}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call Now
          </ButtonLink>
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-8 text-sm text-white/70"
        >
          Hathoj, Jaipur ·{" "}
          <Link
            href={`tel:${SITE.phoneTel}`}
            className="font-medium text-gold-300 underline-offset-4 hover:underline"
          >
            {SITE.phoneDisplay}
          </Link>
        </motion.p>
      </div>

      <div
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        aria-hidden
      >
        <motion.div
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="h-10 w-6 rounded-full border border-white/35"
        >
          <div className="mx-auto mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
        </motion.div>
      </div>
    </section>
  );
}
