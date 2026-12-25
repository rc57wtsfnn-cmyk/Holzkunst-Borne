import type { Metadata } from "next";
import Link from "next/link";
import ProjectShowcase from "@/components/ProjectShowcase";

export const metadata: Metadata = {
  title: "Projekte",
  description:
    "Ausgewählte Arbeiten von Holzkunst Borne — Treppen, Parkett und Maßmöbel vom Schreinermeister für Trier, Bitburg und Luxemburg.",
  alternates: { canonical: "/projekte" },
};

export default function ProjektePage() {
  return (
    <>
      {/* PAGE HEAD */}
      <section className="relative border-b border-line bg-ink2 px-6 pb-20 pt-44 md:px-12">
        <span className="eyebrow mb-5 block">Referenzen</span>
        <h1 className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[1.05]">
          Ausgewählte
          <br />
          <em className="font-serif italic text-gold">Arbeiten.</em>
        </h1>
      </section>

      <ProjectShowcase />
      <section className="border-t border-line px-6 py-12 md:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl">Dein eigenes Projekt planen</h2>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4 font-sans text-sm text-goldlt">
            <Link href="/treppenbau-trier-luxemburg" className="underline underline-offset-4">Treppenbau in Trier, Bitburg &amp; Luxemburg</Link>
            <Link href="/parkett-schleifen-trier" className="underline underline-offset-4">Parkett schleifen in Trier, Bitburg &amp; Luxemburg</Link>
            <Link href="/moebel-nach-mass-trier" className="underline underline-offset-4">Möbel nach Maß für Trier, Bitburg &amp; Luxemburg</Link>
            <Link href="/mammuttisch-eiche" className="underline underline-offset-4">Mammuttische aus Eiche</Link>
          </div>
        </div>
      </section>
    </>
  );
}
