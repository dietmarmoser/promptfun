# 🎨 PromptFun

<div align="center">

![PromptFun Logo](public/logo.png)

**Die Community-Plattform für KI-Prompts – teilen, entdecken und inspirieren lassen.**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-prompt.sellerfun.eu-purple?style=for-the-badge)](https://prompt.sellerfun.eu)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)

</div>

---

## 📖 Über das Projekt

PromptFun ist eine moderne Web-Plattform, auf der Nutzer ihre besten KI-Prompts teilen und von der Community profitieren können. Jeder Prompt wird zweisprachig (Deutsch & Englisch) gespeichert und kann mit Bildern, Videos und Ergebnissen angereichert werden.

### ✨ Features

- 🌍 **Zweisprachige Prompts** – Jeder Prompt in Deutsch und Englisch
- 🖼️ **Bilder & Videos** – Medien zum Prompt hochladen und anzeigen
- 🤖 **AI Prompt Generator** – KI-gestützte Prompt-Erstellung
- 🔍 **Öffentlicher Zugang** – Prompts ohne Login durchstöbern (erste 20 sichtbar)
- 👤 **Benutzerverwaltung** – Registrierung, Login und Google SSO
- 🛡️ **Admin-Dashboard** – Kategorien, Plattformen und Prompts verwalten
- 🎠 **Bildkarussell** – Animierte Galerie auf der Startseite
- 📊 **Google Analytics** – Integriertes Tracking
- 🔎 **SEO-optimiert** – Dynamische Sitemap, robots.txt und Structured Data
- ☕ **Spenden-Seite** – "Pay What You Want" Unterstützungsmöglichkeit
- 📱 **Responsive Design** – Optimiert für alle Bildschirmgrößen
- 🍪 **DSGVO-konform** – Cookie-Consent, Datenschutz, Impressum und AGB

---

## 🛠️ Tech Stack

| Technologie | Verwendung |
|---|---|
| **Next.js 14** | Full-Stack React Framework (App Router) |
| **TypeScript** | Typsichere Entwicklung |
| **Prisma** | ORM für Datenbankzugriff |
| **PostgreSQL** | Relationale Datenbank |
| **Tailwind CSS** | Utility-first CSS Framework |
| **NextAuth.js** | Authentifizierung (E-Mail + Google SSO) |
| **Framer Motion** | Animationen und Übergänge |
| **AWS S3** | Cloud-Speicher für Bilder und Videos |
| **shadcn/ui** | UI-Komponentenbibliothek |
| **Embla Carousel** | Bildkarussell mit Autoplay |
| **Sharp** | Bildoptimierung und Konvertierung |

---

## 📁 Projektstruktur

```
promptfun/
├── app/                    # Next.js App Router
│   ├── api/                # API-Endpunkte
│   │   ├── admin/          # Admin-APIs (Kategorien, Plattformen, Prompts)
│   │   ├── auth/           # NextAuth Authentifizierung
│   │   ├── files/          # Datei-Serving (Bilder/Videos)
│   │   ├── prompts/        # CRUD für Prompts
│   │   └── generate-prompt/# AI Prompt Generator
│   ├── admin/              # Admin-Seiten
│   ├── auth/               # Login & Registrierung
│   ├── prompts/            # Prompt-Übersicht & Detail
│   ├── donate/             # Spenden-Seite
│   ├── agb/                # AGB
│   ├── datenschutz/        # Datenschutz
│   ├── impressum/          # Impressum
│   ├── layout.tsx          # Root Layout mit GA
│   ├── page.tsx            # Startseite
│   ├── sitemap.ts          # Dynamische Sitemap
│   └── robots.ts           # Robots.txt Konfiguration
├── components/             # React-Komponenten
│   ├── admin/              # Admin-Komponenten
│   ├── ui/                 # shadcn/ui Basiskomponenten
│   ├── hero.tsx            # Hero-Bereich mit Karussell
│   ├── navigation.tsx      # Hauptnavigation
│   ├── prompt-card.tsx     # Prompt-Karte
│   ├── prompt-detail.tsx   # Prompt-Detailansicht
│   ├── prompt-form.tsx     # Prompt-Formular (Erstellen/Bearbeiten)
│   ├── cookie-consent.tsx  # DSGVO Cookie Banner
│   └── structured-data.tsx # SEO Structured Data
├── lib/                    # Hilfsfunktionen
│   ├── auth.ts             # Auth-Konfiguration
│   ├── db.ts               # Prisma Client
│   ├── s3.ts               # AWS S3 Funktionen
│   └── utils.ts            # Allgemeine Utilities
├── prisma/
│   └── schema.prisma       # Datenbankschema
├── public/
│   ├── carousel/           # Karussell-Bilder (WebP)
│   ├── logo.png            # App-Logo
│   └── favicon.png         # Favicon
└── scripts/
    └── seed.ts             # Datenbank-Seed
```

---

## 🗄️ Datenbankmodell

```
User ──┐
       ├── Prompt ──┬── PromptImage
       │            ├── PromptVideo
Category ──┘        └── Result
Platform ──┘
```

- **User** – Benutzer mit Auth-Daten und Admin-Flag
- **Prompt** – Zweisprachiger Prompt mit Kategorie und Plattform
- **PromptImage/Video** – Medien-Uploads zum Prompt
- **Result** – Ergebnisse (Bild, Dokument, Video, Landingpage)
- **Category/Platform** – Verwaltbare Klassifizierungen

---

## 🚀 Installation

### Voraussetzungen

- Node.js 18+
- PostgreSQL-Datenbank
- AWS S3 Bucket (für Datei-Uploads)

### Setup

```bash
# Repository klonen
git clone https://github.com/dietmarmoser/promptfun.git
cd promptfun

# Abhängigkeiten installieren
yarn install

# Umgebungsvariablen konfigurieren
cp .env.example .env
# .env Datei mit eigenen Werten ausfüllen

# Datenbank migrieren
yarn prisma db push
yarn prisma generate

# Entwicklungsserver starten
yarn dev
```

### Umgebungsvariablen

Erstelle eine `.env` Datei mit folgenden Variablen:

```env
# Datenbank
DATABASE_URL="postgresql://user:password@host:5432/dbname"

# NextAuth
NEXTAUTH_SECRET="dein-geheimer-schluessel"
NEXTAUTH_URL="https://deine-domain.de"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="deine-google-client-id"
GOOGLE_CLIENT_SECRET="dein-google-client-secret"

# AWS S3
AWS_REGION="eu-central-1"
AWS_BUCKET_NAME="dein-bucket-name"
AWS_FOLDER_PREFIX="uploads/"

# Google Analytics (optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
```

---

## 📸 Screenshots

| Startseite | Prompt-Übersicht | Prompt-Detail |
|---|---|---|
| Hero mit Karussell | Alle Prompts mit Suchfunktion | Zweisprachige Anzeige mit Medien |

---

## 🤝 Mitwirken

Beiträge sind herzlich willkommen! So kannst du mitmachen:

1. 🍴 Forke das Repository
2. 🌿 Erstelle einen Feature-Branch (`git checkout -b feature/neues-feature`)
3. 💾 Committe deine Änderungen (`git commit -m 'Neues Feature hinzugefügt'`)
4. 📤 Pushe den Branch (`git push origin feature/neues-feature`)
5. 🔃 Erstelle einen Pull Request

---

## 📄 Lizenz

Dieses Projekt steht unter der [MIT-Lizenz](LICENSE).

---

## 👥 Betreiber

**Ewald-Moser - Sellerfun GbR**\
vertreten durch Kristian Ewald und Dietmar Moser\
Langestr. 10, D-34590 Wabern

📧 info@sellerfun.de\
📞 07672341099

---

<div align="center">

**⭐ Wenn dir PromptFun gefällt, gib dem Projekt einen Stern! ⭐**

[☕ Kaffee spenden](https://prompt.sellerfun.eu/donate)

</div>
