import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, User, AlertTriangle, CheckCircle, Power, Battery, Monitor, RotateCcw } from "lucide-react";
import { articleSchema } from "@/lib/schema";

const canonicalUrl = "https://techsolutionsutrecht.nl/blog/laptop-start-niet-op-5-oplossingen";

export const metadata: Metadata = {
  title: "Laptop Start Niet Op? 5 Praktische Oplossingen",
  description: "Laptop doet niets meer? Probeer deze 5 oplossingen voordat je naar de reparateur gaat. Werkt het niet? Wij helpen in Utrecht. Bel of WhatsApp!",
  keywords: ["laptop start niet op", "laptop doet niets", "laptop start niet", "laptop probleem", "laptop reparatie utrecht"],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: "Laptop Start Niet Op? 5 Praktische Oplossingen",
    description: "Probeer deze vijf praktische controles voordat je professionele hulp inschakelt.",
    type: "article",
    url: canonicalUrl,
    locale: "nl_NL",
    publishedTime: "2025-02-25",
    modifiedTime: "2026-07-18",
    authors: ["Hamed (Max)"],
  },
};

const blogPostingSchema = articleSchema({
  title: "Laptop Start Niet Op? 5 Praktische Oplossingen",
  description: "Laptop doet niets meer? Probeer deze vijf praktische controles voordat je professionele hulp inschakelt.",
  url: canonicalUrl,
  datePublished: "2025-02-25",
  dateModified: "2026-07-18",
  author: "Hamed (Max)",
});

const solutions = [
  {
    step: 1,
    icon: Power,
    title: "Hard Reset (Force Shutdown)",
    description: "Houd de power-knop 30 seconden ingedrukt. Laat los, wacht 10 seconden, en start opnieuw op. Dit reset de hardware en lost vaak tijdelijke problemen op.",
  },
  {
    step: 2,
    icon: Battery,
    title: "Check de Oplader",
    description: "Controleer of de oplader goed is aangesloten. Probeer een ander stopcontact. Als het lampje niet brandt, is mogelijk de adapter of kabel defect.",
  },
  {
    step: 3,
    icon: Monitor,
    title: "Externe Monitor Test",
    description: "Sluit je laptop aan op een externe monitor (via HDMI). Werkt die wel? Dan is waarschijnlijk alleen het scherm kapot, niet de hele laptop.",
  },
  {
    step: 4,
    icon: RotateCcw,
    title: "RAM Modules Resetten",
    description: "Voor gevorderde gebruikers: open de laptop en haal de RAM modules eruit en weer erin. Slecht contact met geheugen kan startproblemen veroorzaken.",
  },
  {
    step: 5,
    icon: AlertTriangle,
    title: "Wacht en Probeer Opnieuw",
    description: "Soms is de laptop oververhit of heeft een interne bescherming geactiveerd. Laat de laptop 1-2 uur rusten op een koele plek zonder aan te zetten.",
  },
];

export default function LaptopStartNietOpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <main className="pb-24">
        {/* Breadcrumb */}
        <nav className="py-4 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
          <div className="container-custom">
            <ol className="flex items-center gap-2 text-sm flex-wrap">
              <li><Link href="/" className="text-[var(--color-muted)] hover:text-primary transition-colors">Home</Link></li>
              <li className="text-[var(--color-muted)]">/</li>
              <li><Link href="/blog" className="text-[var(--color-muted)] hover:text-primary transition-colors">Blog</Link></li>
              <li className="text-[var(--color-muted)]">/</li>
              <li><span className="text-[var(--color-ink)] font-medium">Artikel</span></li>
            </ol>
          </div>
        </nav>

        <div className="container-custom pt-8">
          <div className="max-w-3xl mx-auto">
            {/* Back Link */}
            <Link 
              href="/blog"
              className="inline-flex items-center text-[var(--color-muted)] hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Terug naar blog
            </Link>

            {/* Category */}
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Reparaties
            </span>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-ink)] mb-6">
              Laptop Start Niet Op?{" "}
              <span className="text-[var(--color-primary)]">5 Oplossingen</span>{" "}
              die Wél Werken
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-[var(--color-muted)] mb-12 pb-12 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>TechSolutionsUtrecht</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>25 februari 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>5 min leestijd</span>
              </div>
            </div>

            {/* Intro */}
            <div className="prose prose-invert max-w-none mb-12">
              <p className="text-xl text-[var(--color-muted)] leading-relaxed">
                Paniek is niet nodig. Voordat je naar de reparateur rent, probeer deze 
                <strong className="text-[var(--color-ink)]">5 oplossingen</strong>. 
                Ze lossen 70% van de startproblemen op — zonder kosten.
              </p>
            </div>

            {/* Warning Box */}
            <div className="p-6 bg-yellow-500/10 border border-yellow-500/30 rounded-xl mb-12">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[var(--color-ink)] mb-2">Belangrijk</p>
                  <p className="text-[var(--color-muted)]">
                    Heb je recent <strong>vloeistof gemorst</strong> op je laptop? 
                    Doe dan <strong>NIET</strong> proberen op te starten. 
                    Neem direct contact op met een reparateur voor waterschade behandeling.
                  </p>
                </div>
              </div>
            </div>

            {/* Solutions */}
            <div className="space-y-8 mb-12">
              {solutions.map((solution) => (
                <div key={solution.step} className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <solution.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                          {solution.step}
                        </span>
                        <h2 className="text-xl font-bold text-[var(--color-ink)]">
                          {solution.title}
                        </h2>
                      </div>
                      <p className="text-[var(--color-muted)]">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* When to Call Pro */}
            <div className="p-8 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl mb-12">
              <h2 className="text-2xl font-bold text-[var(--color-ink)] mb-6">
                Wanneer naar de reparateur?
              </h2>
              
              <p className="text-[var(--color-muted)] mb-4">
                Geen van de oplossingen geholpen? Dan is er mogelijk sprake van:
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-[var(--color-muted)]">Defect moederbord</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-[var(--color-muted)]">Kapotte voedingscircuit</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-[var(--color-muted)]">Beschadigde schermkabel</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-[var(--color-muted)]">Harde schijf defect</span>
                </li>
              </ul>

              <div className="p-4 bg-primary/10 rounded-xl">
                <p className="text-[var(--color-ink)] font-medium mb-4">
                  Wij repareren laptops in Utrecht. Vaak binnen 24 uur.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    Afspraak maken
                  </Link>
                  <a 
                    href="https://wa.me/31625518708"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    WhatsApp direct
                  </a>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            <div className="border-t border-[var(--color-border)] pt-12">
              <h3 className="text-xl font-bold text-[var(--color-ink)] mb-6">
                Gerelateerde artikelen
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Link 
                  href="/blog/macbook-waterschade-wat-te-doen"
                  className="p-6 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl hover:border-primary transition-colors"
                >
                  <span className="text-xs text-primary font-medium">Reparaties</span>
                  <h4 className="font-semibold text-[var(--color-ink)] mt-2">
                    MacBook Waterschade? Dit Moet je NU Doen
                  </h4>
                </Link>
                
                <Link 
                  href="/blog/wat-kost-website-laten-maken"
                  className="p-6 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl hover:border-primary transition-colors"
                >
                  <span className="text-xs text-primary font-medium">Websites</span>
                  <h4 className="font-semibold text-[var(--color-ink)] mt-2">
                    Wat Kost een Website Laten Maken?
                  </h4>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
