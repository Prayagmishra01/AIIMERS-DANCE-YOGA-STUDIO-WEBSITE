import Link from "next/link";
import { SITE } from "@/lib/site";
import { buildWaUrl, defaultWhatsAppGreeting } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-maroon/10 bg-maroon-950 py-12 text-beige/80">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-brand text-2xl font-bold text-white">Aiimers</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {SITE.name} — yoga classes in Jaipur, dance classes in Hathoj
              Jaipur, and weight loss yoga Jaipur, led by certified trainer{" "}
              {SITE.trainer.name}.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-heading text-base font-semibold text-white">
              Visit
            </p>
            <address className="mt-3 not-italic leading-relaxed">
              {SITE.address.streetAddress}
              <br />
              {SITE.address.addressLocality}, Jaipur
              <br />
              {SITE.address.addressRegion} {SITE.address.postalCode}
            </address>
          </div>
          <div className="text-sm">
            <p className="font-heading text-base font-semibold text-white">
              Contact
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href={`tel:${SITE.phoneTel}`}
                  className="text-gold-300 hover:underline"
                >
                  {SITE.phoneDisplay}
                </Link>
              </li>
              <li>
                <Link
                  href={buildWaUrl(defaultWhatsAppGreeting())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp chat
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          © {year} {SITE.name}. Demo website & imagery — replace with your own
          photos before launch.
        </p>
      </Container>
    </footer>
  );
}
