import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Treppenbauer Trier & Luxemburg | Holztreppen nach Maß",
  description:
    "Holztreppen vom Schreinermeister: Faltwerktreppen, Kragarmtreppen, massive Eichenstufen und Treppenverkleidungen für Trier und Luxemburg. Projekt anfragen.",
  alternates: { canonical: "/treppenbau-trier-luxemburg" },
};

const details = [
  { title: "Passend zum Raum", text: "Grundriss, Öffnung, Anschlüsse und Laufweg fließen in die Planung ein. So fügt sich die Treppe sinnvoll in den vorhandenen Raum." },
  { title: "Material und Gestaltung", text: "Holzart, Oberflächen und Details stimmen wir auf deinen Einrichtungsstil ab – von ruhigem Eichenholz bis zu einem modernen, klaren Auftritt." },
  { title: "Sorgfältige Umsetzung", text: "Von Aufmaß und Abstimmung bis zur Montage hast du einen direkten Ansprechpartner: Schreinermeister Julian Borne." },
];

export default function TreppenbauPage() {
  return (
    <div>
      <section className="border-b border-line bg-ink2 px-6 pb-20 pt-44 md:px-12 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow mb-5 block">Holzkunst Borne · Schreinermeister Julian Borne</span>
          <h1 className="max-w-4xl font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[1.05]">
            Treppenbau für Trier
            <br />
            <em className="font-serif italic text-gold">und Luxemburg.</em>
          </h1>
          <p className="mt-8 max-w-2xl font-sans text-lg font-light leading-[1.85] text-muted">
            Eine Holztreppe prägt den ganzen Raum. Ich plane und fertige individuelle Treppen, die zu deinem Zuhause, den vorhandenen Maßen und deinen Vorstellungen passen – in Trier, Trierweiler und im Großraum Luxemburg.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/kontakt" className="border border-gold bg-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-ink transition-colors hover:bg-goldlt">Treppe anfragen</Link>
            <Link href="/projekte#treppen" className="border border-cream/40 px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream">Treppenprojekte ansehen</Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow mb-5 block">Individuell geplant</span>
          <h2 className="max-w-3xl font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.12]">
            Welche Treppe passt zu deinem Haus?
          </h2>
          <p className="mt-6 max-w-2xl font-sans text-sm font-light leading-[1.9] text-muted">
            Ob Faltwerktreppe aus Eiche, moderne Holztreppe oder eine Lösung mit Glasgeländer: Jede Planung beginnt mit den baulichen Gegebenheiten und der Frage, wie sich die Treppe im Alltag anfühlen soll. Gemeinsam stimmen wir Form, Holz und Ausführung ab.
          </p>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {details.map((item, index) => (
              <article key={item.title} className="bg-ink p-8 md:p-10">
                <span className="font-sans text-xs tracking-[0.18em] text-gold">0{index + 1}</span>
                <h3 className="mt-5 font-serif text-2xl">{item.title}</h3>
                <p className="mt-4 font-sans text-sm font-light leading-[1.85] text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="eyebrow mb-5 block">Treppen aus der eigenen Werkstatt</span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Holztreppen nach Maß: Bauarten und Referenzen</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <article>
              <div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/IMG-20260625-WA0012.jpg" alt="Freischwebende Holztreppe mit indirekter LED-Beleuchtung von Holzkunst Borne" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
              <h3 className="mt-6 font-serif text-2xl">Kragarmtreppen und freischwebende Holztreppen</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-muted">Bei einer Kragarmtreppe stehen die einzelnen Stufen optisch frei im Raum. Wandaufbau, tragfähige Befestigung und Absturzsicherung müssen bereits in der Planung berücksichtigt werden. Holzart, Geländer und Beleuchtung werden passend zum Raum abgestimmt.</p>
            </article>
            <article>
              <div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/IMG-20260625-WA0011.jpg" alt="Beleuchtete Massivholztreppe im Flur von Holzkunst Borne" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
              <h3 className="mt-6 font-serif text-2xl">Massivholztreppen und Treppenverkleidungen</h3>
              <p className="mt-4 font-sans text-sm leading-[1.9] text-muted">Auch eine vorhandene Betontreppe lässt sich mit maßgefertigten Holzstufen gestalten. Aufmaß, Stufenstärken, Anschlüsse und Oberfläche werden auf den Bestand abgestimmt. Eine indirekte Beleuchtung kann die Gestaltung ergänzen.</p>
            </article>
          </div>
          <h3 className="mt-12 font-serif text-2xl">Faltwerktreppen aus Eiche</h3>
          <p className="mt-4 max-w-3xl font-sans text-sm leading-[1.9] text-muted">Das charakteristische Faltwerk verbindet Tritt- und Setzstufen zu einer durchgehenden, klaren Form. Konstruktion, Holzstärke und Befestigung richten sich nach der Einbausituation.</p>
          <Link href="/projekte#treppen" className="mt-7 inline-block text-gold underline underline-offset-4">Weitere Treppenreferenzen ansehen</Link>
        </div>
      </section>
      <section className="bg-ink2 px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">Häufige Fragen zum Treppenbau</h2>
          <div className="mt-8 max-w-3xl space-y-8 font-sans text-sm leading-[1.9] text-muted">
            <div><h3 className="font-serif text-2xl text-cream">Was kostet eine Holztreppe nach Maß?</h3><p className="mt-3">Bauart, Geschosshöhe, Anzahl der Stufen, Holzart, Geländer, Unterkonstruktion und Montage bestimmen den Preis. Für eine konkrete Kalkulation werden die Einbausituation und die gewünschten Details benötigt.</p></div>
            <div><h3 className="font-serif text-2xl text-cream">Kann eine vorhandene Betontreppe mit Holz verkleidet werden?</h3><p className="mt-3">Das ist bei geeigneter Einbausituation möglich. Vor der Fertigung werden Maße, Untergrund, Anschlüsse und die erforderlichen Stufenhöhen geprüft.</p></div>
            <div><h3 className="font-serif text-2xl text-cream">Welche Informationen werden für eine Anfrage benötigt?</h3><p className="mt-3">Fotos, ein Grundriss oder eine Skizze, die ungefähren Maße sowie Angaben zu Holzart, Geländer und Einbauort helfen bei der ersten Einschätzung.</p></div>
          </div>
          <Link href="/kontakt#anfrage" className="mt-10 inline-block border border-gold px-7 py-3.5 font-sans text-sm uppercase tracking-[0.16em] text-gold hover:bg-gold hover:text-ink">Treppenprojekt anfragen</Link>
        </div>
      </section>

      <section className="bg-ink2 px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <span className="eyebrow mb-5 block">Trier · Trierweiler · Luxemburg</span>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">
              Vom ersten Aufmaß bis zur fertigen Treppe.
            </h2>
          </div>
          <div className="space-y-5 font-sans text-sm font-light leading-[1.9] text-muted">
            <p>
              Meine Werkstatt liegt in Trierweiler-Udelfangen, nahe Trier und der luxemburgischen Grenze. Ich betreue Treppenprojekte in der Region persönlich und stimme die Ausführung direkt mit dir ab.
            </p>
            <p>
              Für eine erste Einschätzung besprechen wir Einbausituation, Maße, gewünschte Holzart und Stil. Danach erhältst du eine abgestimmte Planung und ein konkretes Angebot.
            </p>
            <div className="flex flex-wrap gap-5 pt-2">
              <Link href="/kontakt" className="text-gold underline underline-offset-4">Unverbindlich Kontakt aufnehmen</Link>
              <Link href="/schreiner-trier" className="text-gold underline underline-offset-4">Weitere Schreinerarbeiten in Trier</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
