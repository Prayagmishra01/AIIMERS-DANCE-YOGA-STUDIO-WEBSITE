"use client";

import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonNative } from "@/components/ui/Button";
import { GOAL_OPTIONS, SITE } from "@/lib/site";
import { buildWaUrl } from "@/lib/whatsapp";

const MAP_EMBED =
  "https://maps.google.com/maps?q=97+Balaji+Vihar,+Opp.+Care+International+School,+Hathoj,+Jaipur,+Rajasthan+302012&hl=en&z=16&ie=UTF8&output=embed";

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState<(typeof GOAL_OPTIONS)[number]>(
    GOAL_OPTIONS[0],
  );

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = [
      `Hello ${SITE.name},`,
      `I'd like to book a free demo / ask about classes.`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Goal: ${goal}`,
      ``,
      `Location: Hathoj, Jaipur`,
    ].join("\n");
    window.open(buildWaUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="relative border-t border-maroon/5 bg-gradient-to-b from-beige-muted to-beige py-20 md:py-28"
      aria-labelledby="contact-heading"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            id="contact-heading"
            title="Visit, call, or WhatsApp — we reply fast"
            subtitle="Same address and phone everywhere online (NAP) for easy discovery: yoga classes in Jaipur and dance classes in Hathoj Jaipur."
          />
        </ScrollReveal>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <ScrollReveal className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-maroon/10 bg-white/70 shadow-lg ring-1 ring-white/80 backdrop-blur-md">
              <iframe
                title="Google Map — Aiimers Dance & Yoga Studio, Hathoj, Jaipur"
                src={MAP_EMBED}
                className="h-72 w-full md:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <address className="space-y-4 not-italic">
              <div className="flex gap-3 rounded-2xl border border-maroon/10 bg-white/70 p-4 backdrop-blur-md">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                  aria-hidden
                />
                <div className="text-sm leading-relaxed text-maroon-900/85">
                  <p className="font-semibold text-maroon-900">{SITE.name}</p>
                  <p>{SITE.address.full}</p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="flex flex-col gap-1 rounded-2xl border border-maroon/10 bg-white/70 p-4 text-sm font-semibold text-maroon-900 shadow-sm backdrop-blur-md transition hover:border-gold-500/40 sm:flex-row sm:items-center sm:gap-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-maroon-900/5 text-maroon-900">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-wide text-maroon-900/60">
                      Click to call
                    </span>
                    <span className="text-base">{SITE.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={buildWaUrl(
                    `Hi! I'd like to know about classes at ${SITE.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#25D366]/40 bg-white/70 p-4 text-sm font-semibold text-maroon-900 shadow-sm backdrop-blur-md transition hover:border-[#25D366]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C7E]">
                    <MessageCircle className="h-5 w-5" aria-hidden />
                  </span>
                  WhatsApp
                </a>
              </div>
            </address>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-maroon/10 bg-white/80 p-6 shadow-xl shadow-maroon-900/10 ring-1 ring-white/80 backdrop-blur-md sm:p-8"
            >
              <h3 className="font-heading text-xl font-semibold text-maroon-900">
                Quick lead form
              </h3>
              <p className="mt-2 text-sm text-maroon-900/70">
                Submit opens WhatsApp with your details prefilled — no account
                needed.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="text-xs font-semibold uppercase tracking-wide text-maroon-900/70"
                  >
                    Name
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-maroon/15 bg-white/90 px-4 py-3 text-sm text-maroon-900 outline-none ring-maroon-900/10 transition focus:border-gold-500/50 focus:ring-2"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lead-phone"
                    className="text-xs font-semibold uppercase tracking-wide text-maroon-900/70"
                  >
                    Phone
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-maroon/15 bg-white/90 px-4 py-3 text-sm text-maroon-900 outline-none ring-maroon-900/10 transition focus:border-gold-500/50 focus:ring-2"
                    placeholder="+91 …"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lead-goal"
                    className="text-xs font-semibold uppercase tracking-wide text-maroon-900/70"
                  >
                    Goal
                  </label>
                  <select
                    id="lead-goal"
                    name="goal"
                    value={goal}
                    onChange={(e) =>
                      setGoal(e.target.value as (typeof GOAL_OPTIONS)[number])
                    }
                    className="mt-1.5 w-full rounded-xl border border-maroon/15 bg-white/90 px-4 py-3 text-sm text-maroon-900 outline-none ring-maroon-900/10 transition focus:border-gold-500/50 focus:ring-2"
                  >
                    {GOAL_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <ButtonNative
                type="submit"
                variant="primary"
                className="mt-8 w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Send via WhatsApp
              </ButtonNative>
            </form>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
