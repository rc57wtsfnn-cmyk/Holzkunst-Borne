"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mammutBohlen } from "@/lib/mammuttische";

export default function MammutAnfrage() {
  const [bohle, setBohle] = useState("Noch offen");
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("bohle");
    if (id && mammutBohlen.some((b) => b.id === id)) setBohle(id);
  }, []);
  const [groesse, setGroesse] = useState("Noch offen");
  const [kante, setKante] = useState("Natürliche Baumkante");
  const [gestell, setGestell] = useState("Noch offen");
  const [lieferort, setLieferort] = useState("");
  const [freitext, setFreitext] = useState("");
  const nachricht = [
    "Ausgewählte Bohle: " + bohle,
    "Wunschmaß: " + groesse,
    "Kante: " + kante,
    "Gestell: " + gestell,
    "Lieferort / PLZ: " + (lieferort.trim() || "Noch offen"),
    "Weitere Wünsche: " + (freitext.trim() || "Keine Angabe"),
  ].join("\n");

  return (
    <form action="/api/kontakt" method="POST" className="space-y-5 border border-line bg-ink2 p-5 md:p-9">
      <h3 className="font-serif text-3xl">Unverbindliche Anfrage</h3>
      <input type="hidden" name="art" value="XXL Mammuttisch / Monolith-Esstisch Eiche" />
      <input type="hidden" name="nachricht" value={nachricht} />
      <label className="block font-sans text-sm text-cream/85">Deine gewünschte Eichenbohle
        <select className="field-input mt-2" value={bohle} onChange={(e) => setBohle(e.target.value)}>
          <option>Noch offen</option>
          {mammutBohlen.map((b) => <option key={b.id} value={b.id}>{b.id} · ca. {b.length} cm lang</option>)}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 font-sans text-sm text-cream/85">Wunschmaß
          <select className="field-input mt-2" value={groesse} onChange={(e) => setGroesse(e.target.value)}>
            <option>Noch offen</option>
            <option>Ca. 250 × 90 cm</option>
            <option>Ca. 280 × 100 cm</option>
            <option>Ca. 300 × 100 cm</option>
            <option>Ca. 300 × 120 cm oder breiter</option>
            <option>Anderes Maß (siehe Wünsche)</option>
          </select>
        </label>
        <label className="space-y-2 font-sans text-sm text-cream/85">Kante
          <select className="field-input mt-2" value={kante} onChange={(e) => setKante(e.target.value)}>
            <option>Natürliche Baumkante</option>
            <option>Gerade Kante</option>
            <option>Beratung gewünscht</option>
          </select>
        </label>
        <label className="space-y-2 font-sans text-sm text-cream/85">Gestell
          <select className="field-input mt-2" value={gestell} onChange={(e) => setGestell(e.target.value)}>
            <option>Noch offen</option>
            <option>Stahl</option>
            <option>Massivholz</option>
            <option>Individuelle Ausführung</option>
          </select>
        </label>
        <label className="space-y-2 font-sans text-sm text-cream/85">Lieferort / PLZ
          <input className="field-input mt-2" type="text" value={lieferort} onChange={(e) => setLieferort(e.target.value)} placeholder="z. B. Trier" maxLength={120} />
        </label>
        <label className="space-y-2 font-sans text-sm text-cream/85">Name *
          <input className="field-input mt-2" name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label className="space-y-2 font-sans text-sm text-cream/85">E-Mail oder Telefon *
          <input className="field-input mt-2" name="kontakt" required maxLength={160} />
        </label>
      </div>
      <label className="block font-sans text-sm text-cream/85">Weitere Wünsche
        <textarea className="field-input mt-2 min-h-28 resize-y" value={freitext} onChange={(e) => setFreitext(e.target.value)} placeholder="z. B. Tischhöhe, Sitzplätze, Zugang zur Wohnung" maxLength={2000} />
      </label>
      <button type="submit" className="w-full cursor-pointer border border-goldlt bg-goldlt px-5 py-3.5 font-sans text-sm font-medium text-ink hover:bg-cream">Angebot anfragen</button>
      <p className="font-sans text-sm leading-relaxed text-cream/70">Die Anfrage ist unverbindlich. Deine Angaben werden zur Bearbeitung deiner Anfrage verwendet. <Link href="/datenschutz" className="underline underline-offset-2">Datenschutz</Link></p>
    </form>
  );
}
