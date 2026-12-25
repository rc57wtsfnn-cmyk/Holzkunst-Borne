import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const BASE = "https://holzkunst-borne.com";
const URL = BASE + "/moebel-nach-mass-trier";
const title = "Möbel nach Maß Trier, Bitburg & Luxemburg";
const description = "Einbauschränke, Garderoben, Badmöbel, TV-Boards und Massivholztische nach Maß. Vom Schreinermeister für Trier, Bitburg und Luxemburg.";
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
      areaServed: [{ "@type": "Place", name: "Region Trier" }, { "@type": "City", name: "Bitburg" }, { "@type": "Country", name: "Luxemburg" }],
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

const referenceProjects = [
  {
    id: "tv-lowboard",
    title: "Schwebendes TV-Board nach Maß",
    text: "Strukturierte Holzfronten treffen auf einen hellen Korpus und indirekte LED-Beleuchtung. Die Detailaufnahme zeigt den gezinkten Schubkasten aus Eiche und die plastische Struktur der Front.",
    photos: [
      { src: "/images/moebel-referenzen/tv-lowboard-strukturfront-led.webp", alt: "Maßgefertigtes schwebendes TV-Lowboard mit strukturierten Holzfronten und violetter LED-Beleuchtung", caption: "Gesamtansicht" },
      { src: "/images/moebel-referenzen/tv-lowboard-eiche-schubkasten-detail.webp", alt: "Detail eines gezinkten Eichenschubkastens mit strukturierter Massivholzfront am TV-Board", caption: "Schubkasten und Holzverbindung" },
    ],
  },
  {
    id: "eiche-vitrine",
    title: "Eichenvitrine mit beleuchteten Glasböden",
    text: "Markante Holzmaserung, eine natürliche Baumkante und beleuchtete Glasböden setzen die Vitrine in Szene. Die offene Ansicht zeigt den Innenraum mit seinen separat wirkenden Glasebenen.",
    photos: [
      { src: "/images/moebel-referenzen/eiche-vitrine-led-geschlossen.webp", alt: "Schmale maßgefertigte Eichenvitrine mit natürlicher Baumkante, Glasfront und integrierter Beleuchtung", caption: "Vitrine im Wohnraum" },
      { src: "/images/moebel-referenzen/eiche-vitrine-glasboeden-led.webp", alt: "Geöffnete Eichenvitrine mit beleuchteten Glasböden und sichtbarer Holzmaserung", caption: "Glasböden und Innenansicht" },
    ],
  },
  {
    id: "garderobe",
    title: "Einbaugarderobe mit Lamellen und Sitzbank",
    text: "Ein raumhoher Schrank, eine Sitznische mit Holzlamellen und integrierter Stauraum nutzen den vorhandenen Platz. Hinter den schlichten Fronten sorgen Fächer und Kleiderstangen für eine durchdachte Innenaufteilung.",
    photos: [
      { src: "/images/moebel-referenzen/garderobe-eiche-lamellen-geschlossen.webp", alt: "Individuelle Einbaugarderobe mit hellen grifflosen Fronten, Holzlamellen und Sitzbank", caption: "Garderobe mit geschlossenen Fronten" },
      { src: "/images/moebel-referenzen/garderobe-einbauschrank-innenaufteilung.webp", alt: "Geöffneter maßgefertigter Garderobenschrank mit Fächern, Kleiderstangen und Schuhklappe", caption: "Innenaufteilung und Stauraum" },
    ],
  },
] as const;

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
                <em className="font-serif italic text-gold">für Trier, Bitburg und Luxemburg.</em>
              </h1>
              <p className="mt-8 max-w-2xl font-sans text-lg font-light leading-[1.85] text-cream/75">
                Ein Möbelstück, das genau in deinen Raum passt: Als Schreinermeister plane und fertige ich individuelle Einbauschränke, Garderoben, Badmöbel, TV-Boards und Tische in meiner Werkstatt in Trierweiler – für Kunden in Trier, Bitburg und Luxemburg.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/kontakt#anfrage" className="border border-gold bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:bg-goldlt">Möbelprojekt anfragen</Link>
                <Link href="#referenzen" className="border border-cream/40 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream">Möbelprojekte ansehen</Link>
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

      <section id="referenzen" className="scroll-mt-24 border-b border-line px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Möbel nach Maß aus meiner Werkstatt</h2>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {referenceProjects.map((project) => (
              <article key={project.id} id={project.id} className="grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16">
                <div>
                  <h3 className="font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-tight">{project.title}</h3>
                  <p className="mt-4 max-w-md font-sans text-sm leading-[1.9] text-cream/75">{project.text}</p>
                </div>
                <div className="grid grid-cols-2 items-start gap-3 sm:gap-6">
                  {project.photos.map((photo) => (
                    <figure key={photo.src} className="min-w-0">
                      <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={photo.alt + " – Foto vergrößern"} className="group relative block aspect-[3/4] overflow-hidden border border-line bg-ink2 focus-visible:outline-2 focus-visible:outline-goldlt">
                        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1023px) 45vw, 33vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
                        <span aria-hidden="true" className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-ink/80 font-sans text-lg text-cream">↗</span>
                      </a>
                      <figcaption className="mt-3 font-sans text-xs leading-relaxed text-cream/70 sm:text-sm">{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="/kontakt#anfrage" className="border border-gold bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:bg-goldlt">Eigenes Möbel anfragen</Link>
            <Link href="/projekte#moebel" className="font-sans text-sm text-goldlt underline underline-offset-4">Weitere Referenzen ansehen</Link>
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
            <span className="eyebrow mb-5 block">Trier · Trierweiler · Bitburg · Luxemburg</span>
            <h2 className="max-w-2xl font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">
              Dein Raum. Deine Maße. Ein Schreinermeister als Ansprechpartner.
            </h2>
            <p className="mt-5 max-w-2xl font-sans text-sm font-light leading-[1.9] text-cream/75">
              Ich berate dich persönlich, plane das Möbel passend zur Einbausituation und stimme Material und Ausführung mit dir ab. Von meiner Werkstatt in Trierweiler-Udelfangen aus betreue ich auch Möbelprojekte und Einbauten im Raum Bitburg.
            </p>
          </div>
          <Link href="/kontakt#anfrage" className="shrink-0 border border-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-ink">Projekt besprechen</Link>
        </div>
      </section>
    </div>
  );
}
