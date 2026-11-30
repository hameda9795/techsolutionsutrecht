import { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { Award, Users, Zap, TrendingUp, CheckCircle, Linkedin } from "lucide-react";

export const metadata: Metadata = {
  title: "Over Hamed (Max) | Webdeveloper & SEO-specialist in Utrecht",
  description: "Leer Hamed (Max) kennen, webdeveloper in Utrecht-Zuilen met 12+ jaar ervaring. Bekijk zijn werk en aanpak voor WordPress websites, webshops en SEO.",
  openGraph: {
    title: "Over Hamed (Max) | Webdeveloper & SEO-specialist in Utrecht",
    description: "Leer Hamed (Max) kennen - een ervaren webdeveloper met 12+ jaar ervaring in Utrecht. Specialist in websites, webshops en SEO.",
    type: "profile",
    locale: "nl_NL",
    url: "https://techsolutionsutrecht.nl/over-ons",
    siteName: "TechSolutionsUtrecht",
  },
  twitter: {
    card: "summary_large_image",
    title: "Over Hamed (Max) | Webdeveloper & SEO-specialist in Utrecht",
    description: "Leer Hamed (Max) kennen - een ervaren webdeveloper met 12+ jaar ervaring in Utrecht. Specialist in websites, webshops en SEO.",
  },
  alternates: {
    canonical: "https://techsolutionsutrecht.nl/over-ons",
  },
};

const values = [
  {
    icon: Award,
    title: "Kwaliteit staat voorop",
    description: "Ik lever alleen werk waar ik trots op ben. Geen shortcuts, geen half werk - alleen professionele resultaten.",
  },
  {
    icon: Users,
    title: "Persoonlijk contact",
    description: "Je werkt direct met mij, de developer. Geen accountmanagers, geen miscommunicatie - altijd direct contact.",
  },
  {
    icon: TrendingUp,
    title: "Resultaatgericht",
    description: "Mijn doel is jouw succes. Een website die niet alleen mooi is, maar ook klanten oplevert.",
  },
  {
    icon: Zap,
    title: "Snel en efficiënt",
    description: "Dankzij moderne technologie en 12 jaar ervaring werk ik sneller dan traditionele bureaus.",
  },
];

const certifications = [
  "12 jaar WordPress ervaring",
  "WooCommerce expert",
  "SEO specialist",
  "Google Search Console: analyse en monitoring",
];

export default function OverMijPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Hamed (Max)",
    "jobTitle": "Webdeveloper & SEO Specialist",
    "url": "https://techsolutionsutrecht.nl/over-ons",
    "image": "https://techsolutionsutrecht.nl/profile.webp",
    "description": "Ervaren webdeveloper met 12+ jaar ervaring in Utrecht. Specialist in WordPress, Next.js, React, SEO en AI-integraties.",
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Universiteit Utrecht",
      "description": "Studie wiskunde"
    },
    "worksFor": {
      "@type": "Organization",
      "name": "TechSolutionsUtrecht",
      "url": "https://techsolutionsutrecht.nl"
    },
    "sameAs": [
      "https://linkedin.com/company/techsolutionsutrecht",
      "https://www.instagram.com/techsolutionsutrecht/",
      "https://facebook.com/techsolutionsutrecht"
    ],
    "knowsAbout": [
      "Webdevelopment",
      "SEO",
      "WordPress",
      "Next.js",
      "React",
      "AI-integraties",
      "Webdesign"
    ],
    "identifier": {
      "@type": "PropertyValue",
      "propertyID": "KvK",
      "value": "99202301"
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <main className="pt-24 pb-24 bg-[var(--color-bg)]">
        <div className="max-w-6xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="py-4 mb-8">
            <ol className="flex items-center gap-2 text-sm">
              <li><Link href="/" className="text-[var(--color-muted)] hover:text-[var(--color-primary)]">Home</Link></li>
              <li className="text-slate-400">/</li>
              <li><span className="text-[var(--color-ink)] font-medium">Over mij</span></li>
            </ol>
          </nav>

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[var(--color-primary)] font-semibold text-sm uppercase tracking-wider">
              Over mij
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-ink)] mt-4 mb-6">
              Hallo, ik ben{" "}
              <span className="text-[var(--color-primary)]">
                Hamed (Max)
              </span>
            </h1>
            <p className="text-xl text-[var(--color-muted)]">
              Webdeveloper, IT-consultant en SEO-specialist in Utrecht
            </p>
            <div className="mt-4">
              <a
                href="https://linkedin.com/company/techsolutionsutrecht"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#0A66C2] font-semibold hover:underline"
              >
                <Linkedin className="w-5 h-5" />
                Bekijk mijn LinkedIn profiel
              </a>
            </div>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <blockquote className="text-2xl sm:text-3xl font-medium text-[var(--color-ink)] leading-relaxed mb-6">
                "Technologie verandert, maar mijn passie voor goede websites blijft. Met 12+ jaar ervaring bouw ik sites die werken."
              </blockquote>
              
              <div className="space-y-4 text-[var(--color-muted)]">
                <p>
                  Ik ben Hamed (Max), software engineer en de persoon achter TechSolutionsUtrecht. 
                  Naast mijn studie wiskunde hier in Utrecht heb ik de afgelopen 12 jaar gewerkt aan websites, webshops en online vindbaarheid.
                </p>
                <p>
                  Wat begon als freelance projecten is nu mijn eigen bedrijf geworden. 
                  Mijn doel: ondernemers helpen met een website die écht werkt en goed gevonden wordt op Google.
                </p>
                
                <p>
                  Ik programmeer niet alleen code; ik denk mee over je merk. Voor websites kies ik een passende
                  techniek, bijvoorbeeld WordPress of Next.js. Daarnaast help ik met webshops, SEO, onderhoud en praktische automatisering.
                </p>
                
                <p>
                  Daarnaast ben ik gespecialiseerd in AI-integraties. Slimme chatbots, geautomatiseerde analyses - 
                  technologie die je daadwerkelijk tijd bespaart.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-[var(--color-primary)]/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                    <img 
                      src="/profile.webp" 
                      alt="Hamed (Max)" 
                      className="w-full h-full object-contain bg-[var(--color-surface)]"
                    />
                  </div>
                  <div className="text-6xl font-extrabold text-[var(--color-primary)]">
                    2013
                  </div>
                  <div className="text-[var(--color-muted)] mt-2">Gestart met webdevelopment</div>
                </div>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-bold text-[var(--color-ink)] text-center mb-12">
              Mijn waarden
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="p-6 bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-[var(--color-primary)]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-ink)] mb-2">{value.title}</h3>
                  <p className="text-[var(--color-muted)]">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-[var(--color-primary)] rounded-2xl p-8 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Expertise & Ervaring</h2>
                <p className="text-white/90">
                  Met meer dan 12 jaar hands-on ervaring in webdevelopment weet ik wat werkt. 
                  Ik blijf continu leren en volg de nieuwste technologieën.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-sm text-white/90">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
