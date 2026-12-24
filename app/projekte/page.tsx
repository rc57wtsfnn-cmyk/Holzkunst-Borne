import type { Metadata } from "next";
import Link from "next/link";
import ProjectShowcase from "@/components/ProjectShowcase";

export const metadata: Metadata = {
  title: "Projekte",
  description:
    "Ausgewählte Arbeiten von Holzkunst Borne — Treppen, Parkett und Maßmöbel aus der Region Trier.",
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
          <h2 className="font-serif text-3xl">Ein Esstisch aus einer einzigen Eichenbohle?</h2>
          <Link href="/mammuttisch-eiche" className="mt-4 inline-block font-sans text-sm text-goldlt underline underline-offset-4">Mammuttische aus Eiche entdecken</Link>
        </div>
      </section>
    </>
  );
}
