export type Locale = 'en' | 'de';

export function getLocalizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const stripped = clean.replace(/^\/de(\/|$)/, '/');
  if (locale === 'en') {
    return stripped === '' ? '/' : stripped;
  }
  return stripped === '/' ? '/de/' : `/de${stripped}`;
}

export const translations = {
  en: {
    siteTitle: 'MAGYNHARD — Thoughtful Tools for Developers & Power Users',
    siteDescription:
      'MAGYNHARD crafts well-designed, thoughtful software for developers and power users — from DevLord MQTT Master to native GTK4 Linux apps, rvm-windows, and JS/Ruby libraries.',
    nav: {
      products: 'Products',
      openSource: 'Open Source',
      betaProgram: 'Beta Program',
      studio: 'Studio',
    },
    hero: {
      badge: 'Public Beta Open — DevLord MQTT Master (12 Months Free)',
      title1: 'Well-Designed Tools for',
      title2: 'Developers & Power Users.',
      subtitle:
        'MAGYNHARD builds thoughtful, high-craft software with a strong focus on clarity, usability, and speed — from commercial developer tools like DevLord MQTT Master to native GTK4 Linux apps and open-source utilities.',
      ctaPrimary: 'Learn more about MQTT Master',
      ctaSecondary: 'Explore Open Source',
    },
    product: {
      kicker: 'Commercial Product · Flagship',
      badge: 'Public Beta · Free for 12 Months',
      betaPromiseTitle: '1-Year Public Beta Promise',
      betaPromiseText:
        'Use DevLord MQTT Master completely free during the 12-month Public Beta. Early adopters help shape v1.0 and lock in a founder discount at commercial launch.',
      detailsCta: 'Learn more',
      downloadCta: 'Download Public Beta',
      backHome: 'Back to Overview',
      screenshotsTitle: 'Screenshots & Interface',
      featuresTitle: 'Key Capabilities',
      downloadsTitle: 'Download Public Beta',
      roadmapTitle: 'Public Beta & Release Roadmap',
      clickToZoom: 'Click to enlarge',
    },
    oss: {
      kicker: 'Open Source',
      title: 'Desktop Apps & Developer Tools',
      subtitle:
        'Thoughtful native GTK4 Linux applications, Windows developer tooling, and reusable libraries.',
      filterAll: 'All',
      filterGtk4: 'GTK4 Apps',
      filterCli: 'Windows / CLI',
      viewDetails: 'Learn more →',
      viewGithub: 'GitHub →',
      libsTitle: 'Open Source Libraries & Packages',
      libsDesc:
        'A curated collection of lightweight JavaScript packages and Ruby gems for everyday development — browse the full catalog with install commands and links on the dedicated libraries page.',
      libsCta: 'All JS & Ruby Libraries',
      backToOss: 'Back to Open Source',
      installTitle: 'Installation & Quick Start',
      featuresTitle: 'Highlights',
      screenshotsTitle: 'Screenshots',
    },
    libraries: {
      kicker: 'Open Source Catalog',
      title: 'JavaScript & Ruby Libraries',
      subtitle:
        'Focused, dependency-light packages and Ruby gems built for real-world projects.',
      filterAll: 'All',
      filterJs: 'JavaScript / TS',
      filterRuby: 'Ruby Gems',
      repository: 'Repository →',
    },
    studio: {
      p1Title: 'Thoughtful Design & UX',
      p1Desc:
        'Tools for developers and power users deserve genuine design craft. Every screen is built for visual clarity, calm ergonomics, and fast workflows.',
      p2Title: 'Built for Real-World Workflows',
      p2Desc:
        'No bloated dashboards or gimmicks — focused native applications that solve everyday engineering and desktop tasks cleanly and reliably.',
      p3Title: 'Open Source & Independent Products',
      p3Desc:
        'Commercial tools like DevLord MQTT Master fund sustainable, independent development while open-source apps and libraries give back to the community.',
    },
    footer: {
      contact: 'Contact',
      imprint: 'Imprint',
      privacy: 'Privacy',
    },
  },
  de: {
    siteTitle: 'MAGYNHARD — Durchdachte Tools für Entwickler & Profi-User',
    siteDescription:
      'MAGYNHARD entwickelt gut designte, durchdachte Software für Softwareentwickler und Profi-User — von DevLord MQTT Master über native GTK4-Linux-Apps bis zu rvm-windows und JS-/Ruby-Libraries.',
    nav: {
      products: 'Produkte',
      openSource: 'Open Source',
      betaProgram: 'Beta-Programm',
      studio: 'Studio',
    },
    hero: {
      badge: 'Public Beta gestartet — DevLord MQTT Master (12 Monate kostenlos)',
      title1: 'Durchdachte Tools für',
      title2: 'Entwickler & Profi-User.',
      subtitle:
        'MAGYNHARD entwickelt gut designte, fokussierte Software mit hohem Anspruch an Klarheit, Ergonomie und Geschwindigkeit — von kommerziellen Entwicklertools wie DevLord MQTT Master bis hin zu nativen GTK4-Linux-Apps und Open-Source-Projekten.',
      ctaPrimary: 'Mehr über MQTT Master erfahren',
      ctaSecondary: 'Open Source entdecken',
    },
    product: {
      kicker: 'Kommerzielles Produkt · Flagship',
      badge: 'Public Beta · 12 Monate kostenlos',
      betaPromiseTitle: '1 Jahr Public Beta – transparent & kostenlos',
      betaPromiseText:
        'Nutze DevLord MQTT Master während der 12-monatigen Public Beta komplett kostenlos. Early Adopter gestalten v1.0 aktiv mit und sichern sich einen Founder-Rabatt zum kommerziellen Launch.',
      detailsCta: 'Mehr erfahren',
      downloadCta: 'Public Beta herunterladen',
      backHome: 'Zurück zur Übersicht',
      screenshotsTitle: 'Screenshots & Oberfläche',
      featuresTitle: 'Funktionen im Überblick',
      downloadsTitle: 'Public Beta herunterladen',
      roadmapTitle: 'Public Beta & Release-Roadmap',
      clickToZoom: 'Klicken zum Vergrößern',
    },
    oss: {
      kicker: 'Open Source',
      title: 'Desktop-Apps & Developer-Tools',
      subtitle:
        'Durchdachte native GTK4-Anwendungen für Linux, Windows-Entwicklertools und wiederverwendbare Bibliotheken.',
      filterAll: 'Alle',
      filterGtk4: 'GTK4-Apps',
      filterCli: 'Windows / CLI',
      viewDetails: 'Mehr erfahren →',
      viewGithub: 'GitHub →',
      libsTitle: 'Open-Source-Bibliotheken & Pakete',
      libsDesc:
        'Eine kuratierte Sammlung schlanker JavaScript-Pakete und Ruby-Gems für den Entwickleralltag — die komplette Übersicht mit Installationsbefehlen findest du auf der Detailseite.',
      libsCta: 'Alle JS- & Ruby-Libraries',
      backToOss: 'Zurück zu Open Source',
      installTitle: 'Installation & Schnellstart',
      featuresTitle: 'Highlights',
      screenshotsTitle: 'Screenshots',
    },
    libraries: {
      kicker: 'Open-Source-Katalog',
      title: 'JavaScript- & Ruby-Libraries',
      subtitle:
        'Fokussierte, leichtgewichtige Pakete und Ruby-Gems aus dem Entwickleralltag.',
      filterAll: 'Alle',
      filterJs: 'JavaScript / TS',
      filterRuby: 'Ruby Gems',
      repository: 'Repository →',
    },
    studio: {
      p1Title: 'Gutes Design & echte Usability',
      p1Desc:
        'Tools für Softwareentwickler und Profi-User verdienen echtes Design-Handwerk. Jede Ansicht ist auf Übersicht, Ergonomie und schnelle Arbeitsabläufe ausgelegt.',
      p2Title: 'Durchdacht für den Alltag',
      p2Desc:
        'Keine überladenen Oberflächen, sondern fokussierte native Werkzeuge, die tägliche Aufgaben im Entwickler- und Desktop-Alltag sauber und zuverlässig lösen.',
      p3Title: 'Open Source & eigene Produkte',
      p3Desc:
        'Kommerzielle Produkte wie DevLord MQTT Master sichern nachhaltige, unabhängige Entwicklung — während Open-Source-Apps und Libraries der Community etwas zurückgeben.',
    },
    footer: {
      contact: 'Kontakt',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
    },
  },
} as const;
