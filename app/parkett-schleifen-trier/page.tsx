import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { beforeImage, afterImage, projects } from "@/lib/images";

const BASE = "https://holzkunst-borne.com";
const URL = BASE + "/parkett-schleifen-trier";
const title = "Parkett schleifen Trier, Bitburg & Luxemburg";
const description = "Parkett schleifen, renovieren, ölen und mit Wasserlack versiegeln in Trier, Bitburg und Luxemburg. Schreinermeister Julian Borne – echte Referenzen und Beratung.";
const heroAlt = "Abgeschliffener und mit wasserbasiertem Parkettlack versiegelter Boden nach der Aufarbeitung durch Holzkunst Borne";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/parkett-schleifen-trier" },
  openGraph: {
    title, description, url: URL, siteName: "Holzkunst Borne",
    type: "website", locale: "de_DE", images: [{ url: afterImage, alt: heroAlt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [afterImage] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": URL + "#webpage", url: URL,
      name: title, description, inLanguage: "de",
      primaryImageOfPage: { "@type": "ImageObject", url: BASE + afterImage },
      mainEntity: { "@id": URL + "#service" },
      breadcrumb: { "@id": URL + "#breadcrumb" },
    },
    {
      "@type": "Service", "@id": URL + "#service", name: "Parkett schleifen und aufarbeiten",
      serviceType: "Parkettrenovierung, Parkett abschleifen, ölen und versiegeln",
      provider: { "@type": "LocalBusiness", name: "Holzkunst Borne", url: BASE, telephone: "+4916092962709" },
      areaServed: [
        { "@type": "Place", name: "Trier" },
        { "@type": "Place", name: "Trierweiler" },
        { "@type": "Place", name: "Bitburg" },
        { "@type": "Place", name: "Region Trier" },
        { "@type": "Country", name: "Luxemburg" },
      ],
      url: URL, description, image: BASE + afterImage,
    },
    {
      "@type": "BreadcrumbList", "@id": URL + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Parkett schleifen", item: URL },
      ],
    },
  ],
};

const steps = [
  { title: "Bestand prüfen", text: "Ich schaue mir Holzart, Aufbau, Nutzschicht, Schäden und den Zustand der Oberfläche an. So lässt sich entscheiden, ob eine Aufarbeitung sinnvoll ist und welche Arbeiten notwendig sind." },
  { title: "Parkett abschleifen", text: "Die alte Oberfläche wird in aufeinander abgestimmten Schleifgängen abgetragen. Randbereiche und Ecken werden separat bearbeitet; geeignete kleine Fugen und Fehlstellen können bei Bedarf ausgebessert werden." },
  { title: "Oberfläche erneuern", text: "Je nach Holz, Nutzung und gewünschter Optik wird der Boden geölt oder lackiert und versiegelt. Du erhältst Hinweise zur Trocknungszeit und Pflege der gewählten Oberfläche." },
];

const faqs = [
  { question: "Was kostet Parkett schleifen pro Quadratmeter?", answer: "Der Preis hängt von der Fläche, dem Zustand des Bodens, dem Schleifaufwand, eventuellen Reparaturen und der gewünschten Oberflächenbehandlung ab. Auch Randarbeiten, Sockelleisten und die Zugänglichkeit können eine Rolle spielen. Mit Fotos, der ungefähren Quadratmeterzahl und dem Ort kann ich dein Vorhaben zunächst einschätzen und ein individuelles Angebot erstellen." },
  { question: "Kann jedes Parkett abgeschliffen werden?", answer: "Massivholzparkett lässt sich bei ausreichender verbleibender Stärke häufig mehrfach renovieren. Bei Mehrschichtparkett muss insbesondere die verbliebene Nutzschicht geprüft werden. Laminat kann dagegen nicht wie echtes Holzparkett abgeschliffen werden." },
  { question: "Parkett ölen oder versiegeln – was ist besser?", answer: "Eine geölte Oberfläche unterstreicht die natürliche Holzoptik und lässt sich je nach System lokal auffrischen. Eine Lackversiegelung bildet einen schützenden Film und ist im Alltag häufig pflegeleicht. Welche Variante passt, hängt von der Beanspruchung, dem gewünschten Aussehen und deinen Pflegegewohnheiten ab." },
  { question: "Wie lange dauert eine Parkettrenovierung?", answer: "Das hängt von der Fläche, vom Zustand, vom notwendigen Reparatur- und Schleifaufwand sowie von der gewählten Oberfläche ab. Den Zeitpunkt, ab dem du den Boden begehen, möblieren und reinigen kannst, stimmen wir anhand der verwendeten Produkte und ihrer Trocknungszeiten ab." },
  { question: "Kannst du auch Würfelparkett, Fischgrätparkett und alte Dielen aufarbeiten?", answer: "Ja, sofern die vorhandene Substanz es zulässt. Bei Würfelparkett, Fischgrätparkett, Stabparkett oder Holzdielen prüfe ich den Aufbau, die Verlegung und die vorhandene Nutzschicht, bevor die Bearbeitung geplant wird." },
];

export default function ParkettSchleifenPage() {
  const floors = projects.filter((project) => project.category === "parkett");
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="border-b border-line bg-ink2 px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Brotkrumennavigation" className="mb-9 flex items-center gap-3 font-sans text-sm text-cream/65">
            <Link href="/" className="hover:text-goldlt">Startseite</Link><span aria-hidden="true">/</span><span>Parkett schleifen</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <span className="eyebrow mb-5 block">Holzkunst Borne · Schreinermeister Julian Borne</span>
              <h1 className="max-w-4xl font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[1.05]">
                Parkett schleifen
                <br />
                <em className="italic text-gold">in Trier, Bitburg und Luxemburg.</em>
              </h1>
              <p className="mt-8 max-w-2xl font-sans text-lg font-light leading-[1.85] text-cream/75">
                Kratzer, Laufspuren, Flecken oder eine stumpfe Oberfläche? Ein vorhandener Holzboden muss nicht gleich ersetzt werden. Als Schreinermeister arbeite ich Parkett und geeignete Holzdielen in Trier, Bitburg, Trierweiler und Luxemburg auf – vom Abschleifen bis zur neuen geölten oder versiegelten Oberfläche.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/kontakt#anfrage" className="border border-gold bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:bg-goldlt">Parkettaufarbeitung anfragen</Link>
                <Link href="#referenzen" className="border border-cream/40 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream">Vorher / Nachher ansehen</Link>
              </div>
            </div>
            <figure>
              <a href={afterImage} target="_blank" rel="noopener noreferrer" aria-label="Foto des aufgearbeiteten Parkettbodens vergrößern" className="relative block aspect-[4/3] overflow-hidden border border-line">
                <Image src={afterImage} alt={heroAlt} fill preload sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </a>
              <figcaption className="mt-3 font-sans text-sm text-cream/70">Echte Referenz · Abgeschliffen und mit Wasserlack versiegelt</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="referenzen" className="scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow mb-5 block">Aus Ranz mach Glanz</span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Parkett aufarbeiten: Vorher und Nachher</h2>
          <p className="mt-5 max-w-2xl font-sans text-sm font-light leading-[1.9] text-cream/75">
            An diesem Projekt siehst du, wie sich das Erscheinungsbild eines alten Holzbodens durch Abschleifen und eine neue Versiegelung mit Wasserlack verändern kann. Die Maserung kommt wieder zur Geltung, ohne den vorhandenen Boden zu ersetzen.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { src: beforeImage, alt: "Abgenutztes, fleckiges Parkett vor dem Abschleifen und Aufarbeiten", label: "Vorher · Abgenutzte Oberfläche" },
              { src: afterImage, alt: heroAlt, label: "Nachher · Abgeschliffen und mit Wasserlack lackiert" },
            ].map((photo) => (
              <figure key={photo.src}>
                <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={photo.alt + " – Foto vergrößern"} className="relative block aspect-[4/3] overflow-hidden border border-line bg-ink2">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
                </a>
                <figcaption className="mt-3 font-sans text-sm text-cream/70">{photo.label}</figcaption>
              </figure>
            ))}
          </div>
          <h3 className="mt-14 font-serif text-2xl">Würfelparkett schleifen und aufarbeiten</h3>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-[1.9] text-cream/75">Auch klassisches Würfelparkett (Mosaikparkett) lässt sich bei geeigneter Substanz erhalten und neu aufarbeiten. Diese Bilder zeigen den Boden während der Oberflächenbehandlung.</p>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {[
              { src: "/images/parkett-referenzen/wuerfelparkett-oberflaechenbehandlung.webp", alt: "Abgeschliffenes Würfelparkett während der Oberflächenbehandlung – Sichtbarer Unterschied zur unbehandelten Holzfläche", caption: "Würfelparkett während der Oberflächenbehandlung" },
              { src: "/images/parkett-referenzen/wuerfelparkett-aufarbeitung.webp", alt: "Mosaikparkett bei der Aufarbeitung mit sichtbarem Übergang zwischen behandelter und unbehandelter Fläche", caption: "Einblick in die Parkettaufarbeitung" },
            ].map((photo) => (
              <figure key={photo.src}>
                <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={photo.alt + " – Foto vergrößern"} className="relative block aspect-[3/4] overflow-hidden border border-line bg-ink2">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-center" />
                </a>
                <figcaption className="mt-3 font-sans text-sm text-cream/70">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <h3 className="mt-14 font-serif text-2xl">Weitere Parkettarbeiten</h3>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-[1.9] text-cream/75">Ob Fischgrät oder Landhausdiele – hier sind weitere Beispiele aus meinen Bodenprojekten.</p>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {floors.map((project) => (
              <figure key={project.src}>
                <a href={project.src} target="_blank" rel="noopener noreferrer" aria-label={project.title + " – Foto vergrößern"} className="relative block aspect-[4/3] overflow-hidden border border-line bg-ink2">
                  <Image src={project.src} alt={project.title + " aus Eiche – Parkettprojekt Holzkunst Borne"} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
                </a>
                <figcaption className="mt-3 font-sans text-sm text-cream/70">{project.title} · {project.meta}</figcaption>
              </figure>
            ))}
          </div>
          <Link href="/projekte#parkett" className="mt-8 inline-block font-sans text-sm text-goldlt underline underline-offset-4">Alle Parkett- und Bodenreferenzen ansehen</Link>
        </div>
      </section>

      <section className="border-t border-line bg-ink2 px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow mb-5 block">Von der Bestandsaufnahme bis zur Oberfläche</span>
          <h2 className="max-w-3xl font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.12]">So wird dein Parkett renoviert.</h2>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.title} className="bg-ink p-8 md:p-10">
                <h3 className="font-serif text-2xl">{step.title}</h3>
                <p className="mt-4 font-sans text-sm font-light leading-[1.85] text-cream/75">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <article>
              <h3 className="font-serif text-2xl">Parkett ölen lassen</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Öl hebt die Maserung des Holzes hervor und eignet sich für eine natürliche, angenehm matte Optik. Die Oberfläche und ihre Pflege werden auf das verwendete Holz und die Nutzung abgestimmt.</p>
            </article>
            <article>
              <h3 className="font-serif text-2xl">Parkett lackieren und versiegeln</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Eine geeignete Lackversiegelung schützt die Holzoberfläche. Gemeinsam wählen wir das passende System und den gewünschten Glanzgrad für deinen Boden aus.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Häufige Fragen zur Parkettaufarbeitung</h2>
          <div className="mt-8 max-w-3xl space-y-8 font-sans text-sm leading-[1.9] text-cream/75">
            {faqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="font-serif text-2xl text-cream">{faq.question}</h3>
                <p className="mt-3">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink2 px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <span className="eyebrow mb-5 block">Trier · Bitburg · Trierweiler · Luxemburg</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">Dein Parkett hat ein zweites Leben verdient.</h2>
          </div>
          <div className="space-y-5 font-sans text-sm font-light leading-[1.9] text-cream/75">
            <p>Meine Werkstatt liegt in Trierweiler-Udelfangen. Von dort aus betreue ich Parkettprojekte in Trier und Umgebung, beispielsweise in Konz, Saarburg oder Bitburg, sowie nach Absprache in Luxemburg.</p>
            <p>Schick mir gerne Fotos deines Bodens, die ungefähre Fläche, den Projektort und deine Wünsche zur Oberfläche. Dann können wir besprechen, welche Aufarbeitung sinnvoll ist.</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/kontakt#anfrage" className="border border-gold bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:bg-goldlt">Unverbindlich anfragen</Link>
              <a href="tel:+4916092962709" className="inline-flex items-center text-goldlt underline underline-offset-4">0160 92962709</a>
              <a href="https://wa.me/4916092962709?text=Hallo%20Julian%2C%20ich%20m%C3%B6chte%20mein%20Parkett%20aufarbeiten%20lassen." target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-goldlt underline underline-offset-4">WhatsApp</a>
            </div>
            <Link href="/schreiner-trier" className="inline-block text-gold underline underline-offset-4">Weitere Schreinerarbeiten in der Region</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
