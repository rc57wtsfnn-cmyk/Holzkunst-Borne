# Holzkunst Borne — Website

Website für Holzkunst Borne (Tischlermeister Julian Borne, Trierweiler-Udelfangen).

## Tech-Stack

- **Next.js 16** (App Router), als statischer Export (`output: "export"`)
- **Tailwind CSS 4** + **Motion** (Animationen) + **Lenis** (Smooth Scroll)
- Hosting: **Cloudflare Workers** mit statischen Assets (Auto-Deploy bei Push auf `main`)
- Kontaktformular: Cloudflare Worker + **Brevo** (E-Mail-Versand, EU)

## Lokal entwickeln

```bash
npm install
npm run dev        # Dev-Server auf http://localhost:3000
```

## Build

```bash
npm run build      # erzeugt statischen Export im Ordner out/
```

## Deployment (Cloudflare Workers)

Der Produktions-Worker `holzkunst-born` ist über Cloudflare Workers Builds mit diesem
GitHub-Repo verbunden. Ein Push auf `main` löst einen Build und anschließend ein Deployment aus.

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`
- **Statische Assets:** `out/`, Binding `ASSETS` (siehe [wrangler.jsonc](wrangler.jsonc))
- **Worker-Secret:** `BREVO_API_KEY` (in Cloudflare unter Variables and secrets hinterlegen; niemals ins Repository schreiben)

Die bestehenden Domains `holzkunst-borne.com` und `www.holzkunst-borne.com`
sind in der Wrangler-Konfiguration eingetragen.

## Kontaktformular

Die Formulare auf `/kontakt` und `/mammuttisch-eiche` senden Anfragen an
`/api/kontakt`. [worker.mjs](worker.mjs) verwendet dafür den bestehenden Handler
[`functions/api/kontakt.ts`](functions/api/kontakt.ts) aus der früheren
Pages-Konfiguration. Der Versand erfolgt per Brevo an `info@holzkunst-borne.com`.
Ohne gültigen `BREVO_API_KEY` erscheint eine Fehlermeldung statt einer Versandbestätigung.

## Inhalte ändern

Aktuell stehen Texte und Bildverweise direkt im Code:

- Seiten: `app/` (z. B. `app/page.tsx`, `app/kontakt/page.tsx`)
- Bausteine: `components/`
- Bilder: `public/images/`

> Geplant: **TinaCMS** — damit Inhalte künftig ohne Code über eine Oberfläche
> bearbeitet werden können. Noch nicht eingebaut.

## Domain umstellen

Läuft die echte Domain, an einer Stelle die Basis-URL setzen:

- [`app/layout.tsx`](app/layout.tsx) → `SITE_URL`
- [`app/sitemap.ts`](app/sitemap.ts) und [`app/robots.ts`](app/robots.ts) → `BASE`

## Rechtliches

Impressum (`/impressum`) und Datenschutz (`/datenschutz`) sind gepflegt. Die
Brevo-Anschrift im Datenschutz ist noch als Platzhalter markiert und beim Go-Live
zu ergänzen. **Kein anwaltlich geprüfter Text** — bei Bedarf durch eRecht24 o. Ä.
absichern.
