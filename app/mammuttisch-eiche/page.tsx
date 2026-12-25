import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { diningImage } from "@/lib/images";
import MammutAnfrage from "@/components/MammutAnfrage";
import { mammutBohlen } from "@/lib/mammuttische";

const BASE = "https://holzkunst-borne.com";
const URL = BASE + "/mammuttisch-eiche";
const title = "Mammuttisch aus Eiche | XXL Monolith-Esstisch nach Maß";
const description = "Handgefertigte XXL Mammuttische aus einer einzigen massiven Eichenbohle: Monolith-Esstische und Konferenztische nach Maß vom Schreinermeister. Trier, Bitburg, Luxemburg und weitere Regionen auf Anfrage.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mammuttisch-eiche" },
  openGraph: {
    title,
    description,
    url: URL,
    siteName: "Holzkunst Borne",
    type: "website",
    locale: "de_DE",
    images: [{ url: diningImage, width: 1206, height: 1509, alt: "Eichen-Mammuttisch mit natürlicher Baumkante von Holzkunst Borne" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [diningImage] },
};

const faqs = [
  ["Was ist ein Mammuttisch oder Monolith-Esstisch?", "Ein Mammuttisch ist ein besonders großer Massivholztisch. Bei meinen Monolith- und Monoblocktischen besteht die Platte aus einer einzigen breiten Eichenbohle statt aus miteinander verleimten schmalen Lamellen. Sie besitzt dadurch eine eigene, durchgehende Maserung."],
  ["Ist ein Esstisch mit 300 cm Länge möglich?", "Ja, die Auswahl umfasst für kommende Projekte Eichenbohlen mit etwa 3 m Roh­länge. Das tatsächliche Fertigmaß richtet sich nach der gewählten Bohle, ihren Endrissen, der Kantenbearbeitung und dem Zuschnitt. Kleinere Maße sind ebenfalls möglich."],
  ["Kann ich eine 120 oder 130 cm breite Tischplatte wählen?", "Besonders breite Bohlen sind für große Tafeln interessant. Die natürliche Baumkante kann an verschiedenen Stellen unterschiedlich breit sein. Ich prüfe deshalb die nutzbare Breite der konkreten Bohle, bevor wir das endgültige Maß vereinbaren."],
  ["Was kostet ein Mammuttisch aus Eiche?", "Der Preis hängt von der konkreten Bohle, den Maßen, der Oberfläche, der Gestaltung des Gestells und dem Aufwand ab. Nach der Auswahl erhältst du ein individuelles Angebot. Die Anfrage auf dieser Seite ist unverbindlich."],
  ["Sind Lieferung und Aufbau möglich?", "Abholung in Trierweiler-Udelfangen sowie Lieferung und Aufbau im Raum Trier und Bitburg sowie in Luxemburg können individuell abgestimmt werden. Auch weiter entfernte Lieferorte prüfe ich auf Anfrage. Bei einer sehr schweren, einteiligen Tischplatte klären wir vorab Zugang, Türen, Treppen und Transportkosten."],
  ["Kann ich den Tisch als Konferenztisch planen lassen?", "Ja. Ein großer Monolith-Tisch eignet sich auch für repräsentative Besprechungsräume. Die Ausführung, Beinfreiheit, Zahl der Sitzplätze und mögliche Sonderwünsche stimmen wir gemeinsam ab."],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": URL + "#webpage",
      url: URL,
      name: title,
      description,
      inLanguage: "de",
      primaryImageOfPage: { "@type": "ImageObject", url: BASE + diningImage },
      mainEntity: { "@id": URL + "#service" },
      breadcrumb: { "@id": URL + "#breadcrumb" },
    },
    {
      "@type": "Service",
      "@id": URL + "#service",
      serviceType: "Anfertigung von XXL Mammuttischen, Monolith-Esstischen und Konferenztischen aus Eiche nach Maß",
      provider: { "@type": "LocalBusiness", name: "Holzkunst Borne", url: BASE, telephone: "+4916092962709" },
      areaServed: [{ "@type": "Place", name: "Region Trier" }, { "@type": "City", name: "Bitburg" }, { "@type": "Country", name: "Luxemburg" }],
      url: URL,
      description,
    },
    {
      "@type": "BreadcrumbList",
      "@id": URL + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Mammuttische aus Eiche", item: URL },
      ],
    },
  ],
};

export default function MammuttischPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="border-b border-line bg-ink2 px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Brotkrumennavigation" className="mb-9 flex items-center gap-3 font-sans text-sm text-cream/65">
            <Link href="/" className="hover:text-goldlt">Startseite</Link><span aria-hidden="true">/</span><span>Mammuttische</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-18">
            <div>
              <p className="eyebrow mb-5">Möbelmanufaktur · Schreinermeister in 5. Generation</p>
              <h1 className="font-serif text-[clamp(3rem,6.3vw,5.6rem)] leading-[1.02]">
                Mammuttische <br className="hidden sm:block" /><em className="font-serif italic text-goldlt">aus massiver Eiche.</em>
              </h1>
              <p className="mt-7 max-w-xl font-sans text-base font-light leading-[1.85] text-cream/80 md:text-lg">
                Ein Stamm. Eine massive Tischplatte. Dein Unikat. Ich fertige XXL Monolith-Esstische und große Konferenztische aus einer einzigen Eichenbohle – in meiner Werkstatt in Trierweiler, individuell nach deinen Vorstellungen.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#anfrage" className="border border-goldlt bg-goldlt px-6 py-3.5 font-sans text-sm font-medium text-ink transition-colors hover:bg-cream">Mammuttisch anfragen</a>
                <a href="#bohlen" className="border border-cream/40 px-6 py-3.5 font-sans text-sm text-cream transition-colors hover:border-goldlt">Holz und Maße ansehen</a>
              </div>
            </div>
            <figure className="relative">
              <div className="relative aspect-[4/5] overflow-hidden border border-line">
                <Image src={diningImage} alt="Handgefertigter Esstisch aus einer massiven Eichenbohle mit natürlicher Baumkante, Referenzprojekt von Holzkunst Borne" fill preload sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 font-sans text-sm text-cream/70">Referenzprojekt · Baumkantentisch aus Eiche</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="bohlen" className="scroll-mt-24 px-6 py-18 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-4">Ausgewählte Eichenbohlen</p>
              <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.08]">Vom Stamm zum <em className="text-goldlt">XXL Esstisch.</em></h2>
            </div>
            <div className="space-y-4 font-sans text-base font-light leading-[1.85] text-cream/80">
              <p>Entdecke sechs außergewöhnliche Eichenbohlen mit rund drei Metern Länge. Du wählst das Stück, dessen Maserung, Form und Baumkante zu deinem Raum passen. Aus dieser Bohle plane und fertige ich deinen persönlichen Mammuttisch.</p>
              <p>Die Fotos zeigen die tatsächlichen Rohbohlen. Die eingezeichneten Maße dienen der Orientierung. Fertigmaße, Holzfeuchte, Nutzbarkeit von Rissen und Ästen, aktuelle Verfügbarkeit sowie Preis werden individuell geprüft und bestätigt.</p>
            </div>
          </div>
          <dl className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              ["Rohlänge", "300–320 cm"],
              ["Rohbreite", "ca. 83–145 cm"],
              ["Rohstärke", "ca. 7,5–9 cm"],
            ].map(([label, value]) => (
              <div key={label} className="bg-ink2 p-6 md:p-8">
                <dt className="font-sans text-sm text-cream/70">{label}</dt>
                <dd className="mt-3 font-serif text-4xl text-cream md:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 flex flex-wrap items-end justify-between gap-5">
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-tight">Wähle deine Eichenbohle.</h2>
            <p className="font-sans text-sm text-cream/70">Sechs Unikate · Preis und Verfügbarkeit auf Anfrage</p>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mammutBohlen.map((bohle) => (
              <article key={bohle.id} className="flex flex-col overflow-hidden border border-line bg-ink2">
                <a href={bohle.image} target="_blank" rel="noopener noreferrer" aria-label={`Originalfoto der Eichenbohle ${bohle.id} öffnen`} className="relative block aspect-[4/5] overflow-hidden bg-ink3">
                  <Image src={bohle.image} alt={`XXL Eichenbohle ${bohle.id}, ${bohle.character}, Rohmaterial für einen Monolith-Mammuttisch`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain transition-transform duration-500 hover:scale-[1.035]" />
                </a>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="font-serif text-3xl">Eiche {bohle.id}</h3>
                  <p className="mt-2 font-sans text-base font-light text-cream/80">{bohle.character}</p>
                  <dl className="my-5 grid grid-cols-3 gap-2 border-y border-line py-4 font-sans text-sm">
                    <div><dt className="text-cream/60">Länge</dt><dd className="mt-1 text-cream">ca. {bohle.length} cm</dd></div>
                    <div><dt className="text-cream/60">Breite</dt><dd className="mt-1 text-cream">ca. {bohle.width} cm</dd></div>
                    <div><dt className="text-cream/60">Stärke</dt><dd className="mt-1 text-cream">ca. {bohle.thickness} cm</dd></div>
                  </dl>
                  <a href={`/mammuttisch-eiche?bohle=${bohle.id}#anfrage`} className="mt-auto border border-goldlt px-4 py-3 text-center font-sans text-sm text-goldlt transition-colors hover:bg-goldlt hover:text-ink">Bohle {bohle.id} anfragen</a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 font-sans text-sm leading-relaxed text-cream/70">Alle Maße sind ungefähre, aus den Bildmarkierungen abgelesene Rohmaße in Zentimetern; die Breite variiert entlang der Baumkante. Die Bohlen haben natürliche Risse und weitere Merkmale. Keine Aussage über die garantierte nutzbare Breite oder den späteren Zustand.</p>
        </div>
      </section>

      <section className="border-y border-line bg-ink2 px-6 py-18 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl font-serif text-[clamp(2.3rem,4vw,3.8rem)] leading-tight">Dein Monoblocktisch, passend zu deinem Raum.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Baumkante oder klare Linie", "Die natürliche Wuchsform kann erhalten bleiben. Für eine strengere Form besprechen wir, welche gerade Kante an der Bohle möglich ist."],
              ["Oberfläche und Gestell", "Eine ruhige, geölte Eichenoberfläche, ein Gestell aus Stahl oder Holz: Material, Gestaltung und Konstruktion werden passend zur Platte abgestimmt."],
              ["Esstisch oder Konferenztisch", "Für großzügige Essbereiche, lange Tafeln oder repräsentative Besprechungsräume stimmen wir die Sitzplätze, Beinfreiheit und Tischhöhe individuell ab."],
            ].map(([heading, body]) => (
              <article key={heading} className="border-t border-gold/60 pt-6">
                <h3 className="font-serif text-2xl">{heading}</h3>
                <p className="mt-4 font-sans text-base font-light leading-[1.85] text-cream/75">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="anfrage" className="scroll-mt-24 px-6 py-18 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-4">Persönliche Beratung</p>
            <h2 className="font-serif text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.08]">Plane deinen <em className="text-goldlt">eigenen Tisch.</em></h2>
            <p className="mt-6 font-sans text-base font-light leading-[1.85] text-cream/80">Beschreibe dein Wunschmaß und die Ausführung. Wir klären die passende Eichenbohle, Preis, Fertigungszeit sowie Lieferung und Montage persönlich. Du gehst mit deiner Anfrage keine Kaufverpflichtung ein.</p>
            <p className="mt-6 font-sans text-base font-light leading-[1.85] text-cream/80">Du möchtest lieber direkt sprechen? Ich bin Julian Borne, Schreinermeister in Trierweiler-Udelfangen.</p>
            <div className="mt-6 flex flex-wrap gap-4 font-sans text-sm">
              <a href="tel:+4916092962709" className="border-b border-goldlt pb-1 text-goldlt">0160 92962709</a>
              <a href="https://wa.me/4916092962709?text=Hallo%20Julian%2C%20ich%20interessiere%20mich%20f%C3%BCr%20einen%20Mammuttisch%20aus%20Eiche." target="_blank" rel="noopener noreferrer" className="border-b border-goldlt pb-1 text-goldlt">WhatsApp</a>
            </div>
          </div>
          <MammutAnfrage />
        </div>
      </section>

      <section className="border-t border-line bg-ink2 px-6 py-18 md:px-12 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-[clamp(2.3rem,4vw,3.4rem)] leading-tight">Häufige Fragen zu Mammuttischen</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map(([question, answer]) => (
              <details key={question} className="py-5">
                <summary className="cursor-pointer font-serif text-xl text-cream hover:text-goldlt">{question}</summary>
                <p className="mt-4 font-sans text-base font-light leading-[1.8] text-cream/75">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm">
            <Link href="/moebel-nach-mass-trier" className="text-goldlt underline underline-offset-4">Weitere Massivholzmöbel nach Maß</Link>
            <Link href="/projekte#moebel" className="text-goldlt underline underline-offset-4">Weitere Referenzprojekte</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
