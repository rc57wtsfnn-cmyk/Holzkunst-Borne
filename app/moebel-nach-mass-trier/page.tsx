import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const BASE = "https://holzkunst-borne.com";
const URL = BASE + "/moebel-nach-mass-trier";
const title = "Möbel nach Maß Trier & Luxemburg | Schreinermeister";
const description = "Einbauschränke, Garderoben, Badmöbel, TV-Boards und Massivholztische nach Maß. Individuell geplant und gefertigt bei Trier, auch für Luxemburg.";
const image = "/images/IMG-20260625-WA0007.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/moebel-nach-mass-trier" },
  openGraph: {
    title,
    description,
    url: URL,
    siteName: "Holzkunst Borne",
    type: "website",
    locale: "de_DE",
    images: [{ url: image, alt: "Schwebendes maßgefertigtes Lowboard aus Nussbaum mit Stein von Holzkunst Borne" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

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
      primaryImageOfPage: { "@type": "ImageObject", url: BASE + image },
      mainEntity: { "@id": URL + "#service" },
      breadcrumb: { "@id": URL + "#breadcrumb" },
    },
    {
      "@type": "Service",
      "@id": URL + "#service",
      serviceType: "Möbelbau und individuelle Einbaumöbel nach Maß",
      provider: { "@type": "LocalBusiness", name: "Holzkunst Borne", url: BASE, telephone: "+4916092962709" },
      areaServed: [{ "@type": "Place", name: "Region Trier" }, { "@type": "Country", name: "Luxemburg" }],
      url: URL,
      description,
    },
    {
      "@type": "BreadcrumbList",
      "@id": URL + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Möbel nach Maß", item: URL },
      ],
    },
  ],
};

const steps = [
  { title: "Idee und Aufmaß", text: "Wir besprechen den Raum, deinen Bedarf und die Details. Maße und Einbausituation bilden die Grundlage für den Entwurf." },
  { title: "Material und Gestaltung", text: "Holz, Oberfläche, Farben, Griffe und Innenaufteilung stimmen wir passend zur Nutzung und zum übrigen Raum ab." },
  { title: "Fertigung und Montage", text: "Dein Möbel wird in meiner Werkstatt gefertigt und vor Ort präzise eingebaut – mit Blick auf saubere Anschlüsse und langlebige Funktion." },
];

export default function MassmoebelTrierPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="border-b border-line bg-ink2 px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Brotkrumennavigation" className="mb-9 flex items-center gap-3 font-sans text-sm text-cream/65">
            <Link href="/" className="hover:text-goldlt">Startseite</Link><span aria-hidden="true">/</span><span>Möbel nach Maß</span>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <span className="eyebrow mb-5 block">Holzkunst Borne · Maßgefertigte Schreinerarbeiten</span>
              <h1 className="max-w-4xl font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[1.05]">
                Möbel nach Maß
                <br />
                <em className="font-serif italic text-gold">für Trier und Luxemburg.</em>
              </h1>
              <p className="mt-8 max-w-2xl font-sans text-lg font-light leading-[1.85] text-cream/75">
                Ein Möbelstück, das genau in deinen Raum passt: Als Schreinermeister plane und fertige ich individuelle Einbauschränke, Garderoben, Badmöbel, TV-Boards und Tische in meiner Werkstatt in Trierweiler – für Kunden in Trier, der Umgebung und Luxemburg.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/kontakt#anfrage" className="border border-gold bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:bg-goldlt">Möbelprojekt anfragen</Link>
                <Link href="/projekte#moebel" className="border border-cream/40 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream">Möbelprojekte ansehen</Link>
              </div>
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden border border-line">
                <Image src={image} alt="Schwebendes maßgefertigtes Lowboard aus Nussbaum mit Stein von Holzkunst Borne" fill preload sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 font-sans text-sm text-cream/70">Referenzprojekt · Schwebendes Lowboard aus Nussbaum und Stein</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <span className="eyebrow mb-5 block">Passend geplant</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.12]">
              Jede Nische hat Potenzial.
            </h2>
          </div>
          <div className="space-y-5 font-sans text-sm font-light leading-[1.9] text-cream/75">
            <p>
              Schrägen, Ecken und ungewöhnliche Grundrisse lassen sich mit passgenauen Möbeln sinnvoll nutzen. Statt ein Standardmaß an den Raum anzupassen, plane ich das Möbelstück für den Platz, den du hast.
            </p>
            <p>
              Das kann ein raumhoher Einbauschrank, eine Garderobe mit Sitzbank, ein Badmöbel, ein TV-Board oder ein Esstisch aus Massivholz sein. Funktion, Stauraum und Gestaltung werden auf dein Vorhaben abgestimmt.
            </p>
            <Link href="/projekte#moebel" className="inline-block text-gold underline underline-offset-4">Ausgewählte Maßmöbel ansehen</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Massivholzmöbel und individuelle Einzelstücke</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <article>
              <div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/IMG-20260625-WA0006.jpg" alt="Meisterstück Slatewave aus Rüster mit Steinfurnier" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
              <h3 className="mt-6 font-serif text-2xl">Designmöbel und Unikate</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Ausgewählte Hölzer, individuelle Formen und sorgfältig abgestimmte Materialkombinationen machen jedes Einzelstück besonders. Das Meisterstück Slatewave verbindet Rüster mit Steinfurnier und zeigt, wie freie Gestaltung und handwerkliche Präzision zusammenwirken.</p>
            </article>
            <article>
              <div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/IMG-20260625-WA0014.jpg" alt="Maßgefertigter Einbauschrank in einer Dachschräge mit Eichen-Regalnische" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
              <h3 className="mt-6 font-serif text-2xl">Einbauschränke und Garderoben</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Maßmöbel nutzen Schrägen, Nischen und Raumhöhen gezielt aus. Innenaufteilung, Fronten, Oberflächen und Beschläge richten sich nach Nutzung und Einrichtung.</p>
            </article>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <article>
              <div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/IMG-20260625-WA0013.jpg" alt="Individuell eingepasstes weißes Einbaumöbel in einer Wandnische" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
              <h3 className="mt-6 font-serif text-2xl">Schränke und Stauraum für Nischen</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Ob in einer Dachschräge, zwischen zwei Wänden oder unter einer Treppe: Die Innenaufteilung kann individuell für Kleidung, Bücher, Schuhe oder Alltagsgegenstände geplant werden. Fronten und Anschlüsse passen wir an den Raum an.</p>
            </article>
            <article>
              <div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/IMG-20260625-WA0020.jpg" alt="Individuell gefertigter Esstisch aus massiver Eiche mit natürlicher Baumkante" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
              <h3 className="mt-6 font-serif text-2xl">Esstische und Massivholzmöbel</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Für den Essbereich entsteht dein Tisch mit abgestimmter Holzart, Länge, Breite, Oberfläche und Gestell. Bei meinen XXL-Tischen aus einer Eichenbohle kannst du das Rohmaterial selbst auswählen.</p>
              <Link href="/mammuttisch-eiche" className="mt-4 inline-block text-goldlt underline underline-offset-4">Mammuttische und Eichenbohlen entdecken</Link>
            </article>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <article>
              <h3 className="font-serif text-2xl">Badmöbel und Garderoben nach Maß</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Vom Waschtischunterschrank bis zur Garderobe mit Stauraum und Sitzmöglichkeit: Maße, Materialien und Oberflächen werden passend zur täglichen Nutzung ausgewählt.</p>
            </article>
            <article>
              <h3 className="font-serif text-2xl">TV-Boards, Vitrinen und Wohnmöbel</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-cream/75">Bei einem individuellen Lowboard oder einer Vitrine lassen sich offene und geschlossene Fächer, Kabeldurchführungen, Glas und Beleuchtung nach Wunsch in die Planung einbeziehen.</p>
            </article>
          </div>
          <h3 className="mt-10 font-serif text-2xl">Was kostet ein Möbelstück nach Maß?</h3>
          <p className="mt-4 max-w-3xl font-sans text-sm leading-[1.9] text-cream/75">Die Kosten hängen von Abmessungen, Material, Konstruktion, Oberflächen und Montageaufwand ab. Eine Skizze, Maße und Fotos des Raums helfen bei der ersten Einschätzung und einem individuellen Angebot.</p>
          <Link href="/kontakt#anfrage" className="mt-10 inline-block border border-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-gold hover:bg-gold hover:text-ink">Individuelles Möbel anfragen</Link>
        </div>
      </section>

      <section className="bg-ink2 px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow mb-5 block">Von der Idee bis zum Einbau</span>
          <h2 className="max-w-3xl font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.12]">
            So entsteht dein Maßmöbel.
          </h2>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.title} className="bg-ink2 p-8 md:p-10">
                <span className="font-sans text-xs tracking-[0.18em] text-gold">0{index + 1}</span>
                <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
                <p className="mt-4 font-sans text-sm font-light leading-[1.85] text-cream/75">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Häufige Fragen zu Möbeln nach Maß</h2>
          <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
            {[
              ["Muss es immer Massivholz sein?", "Nein. Je nach Möbel, Belastung und Gestaltung kommen Massivholz, furnierte Oberflächen oder geeignete Plattenwerkstoffe infrage. Wir wählen gemeinsam die passende Ausführung."],
              ["Kannst du auch einen Schrank für eine Dachschräge anfertigen?", "Ja. Einbauschränke werden anhand der tatsächlichen Maße, Dachneigung und Anschlüsse geplant. Aufmaß und Innenaufteilung sind bei solchen Möbeln besonders wichtig."],
              ["Was brauche ich für ein erstes Angebot?", "Schick mir einige Fotos, die ungefähren Maße, deine Wünsche zu Optik und Stauraum sowie den Einbauort. So können wir die nächsten Schritte und den Preisrahmen besprechen."],
            ].map(([question, answer]) => (
              <details key={question} className="group py-4">
                <summary className="cursor-pointer font-serif text-xl text-cream">{question}</summary>
                <p className="mt-3 max-w-3xl font-sans text-sm leading-[1.9] text-cream/75">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-5 block">Trier · Trierweiler · Großraum Luxemburg</span>
            <h2 className="max-w-2xl font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">
              Dein Raum. Deine Maße. Ein Schreinermeister als Ansprechpartner.
            </h2>
            <p className="mt-5 max-w-2xl font-sans text-sm font-light leading-[1.9] text-cream/75">
              Ich berate dich persönlich, plane das Möbel passend zur Einbausituation und stimme Material und Ausführung mit dir ab. Meine Werkstatt befindet sich in Trierweiler-Udelfangen.
            </p>
          </div>
          <Link href="/kontakt#anfrage" className="shrink-0 border border-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-ink">Projekt besprechen</Link>
        </div>
      </section>
    </div>
  );
}
