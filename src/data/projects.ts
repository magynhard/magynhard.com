export interface LocalizedText {
  en: string;
  de: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface OpenSourceProject {
  slug: string;
  name: string;
  category: 'gtk4' | 'cli';
  badge: string;
  typeLabel: LocalizedText;
  tech: string;
  license: string;
  repoUrl: string;
  summary: LocalizedText;
  description: LocalizedText;
  features: {
    en: string[];
    de: string[];
  };
  install: {
    label: string;
    command: string;
  }[];
  screenshots: ProjectScreenshot[];
}

export const mqttMaster = {
  slug: 'mqtt-master',
  name: 'DevLord MQTT Master',
  version: 'Public Beta',
  summary: {
    en: 'A compact, native MQTT 3.1.1 & MQTT 5 desktop workspace for developers and IoT engineers — built for clarity, dense information design, and instant payload inspection.',
    de: 'Ein kompakter, nativer MQTT-3.1.1- & MQTT-5-Desktop-Workspace für Softwareentwickler und IoT-Profis — gebaut für Übersicht, klares Informationsdesign und blitzschnelle Payload-Analyse.',
  },
  description: {
    en: 'DevLord MQTT Master combines a fast Rust/Tauri 2 backend with a thoughtfully structured desktop UI. Manage multiple broker connections with Auto/MQTT 5/MQTT 3.1.1 negotiation, inspect live payloads in a dedicated side pane, search and filter message histories, and switch seamlessly between Classic Dark and Light themes.',
    de: 'DevLord MQTT Master verbindet ein schnelles Rust-/Tauri-2-Backend mit einer durchdachten Desktop-Oberfläche. Verwalte mehrere Broker-Verbindungen mit Auto-/MQTT-5-/MQTT-3.1.1-Aushandlung, inspiziere Live-Payloads im dedizierten Side-Pane, durchsuche Nachrichtenverläufe und wechsle nahtlos zwischen Classic-Dark- und Light-Theme.',
  },
  features: {
    en: [
      {
        title: 'MQTT 3.1.1 & MQTT 5 Support',
        desc: 'Automatic protocol negotiation, MQTT 5 User Properties, and clear connection & subscription diagnostics.',
      },
      {
        title: 'Structured Workspace & Side Pane',
        desc: 'Resizable panes for connection trees, message tables, live payloads, and side-by-side detail inspection.',
      },
      {
        title: 'Smart Format Auto-Detection',
        desc: 'Inspect JSON, plain text, and structured payloads cleanly with search, filtering, and export options.',
      },
      {
        title: 'Classic Dark & Light Themes',
        desc: 'Crafted native-feeling desktop appearance with high contrast and calm typography for long debugging sessions.',
      },
    ],
    de: [
      {
        title: 'MQTT 3.1.1 & MQTT 5',
        desc: 'Automatische Protokollaushandlung, MQTT-5-User-Properties sowie klare Fehler- und Verbindungsdiagnose.',
      },
      {
        title: 'Durchdachter Workspace & Side-Pane',
        desc: 'Flexibel teilbare Bereiche für Verbindungsbaum, Nachrichtentabelle, Live-Payload und Detail-Inspektor.',
      },
      {
        title: 'Intelligente Format-Erkennung',
        desc: 'Payloads direkt als JSON oder Klartext inspizieren — inklusive Suche, Filter und Export.',
      },
      {
        title: 'Classic-Dark- & Light-Theme',
        desc: 'Aufgeräumtes, kontrastreiches Desktop-Design für entspanntes Arbeiten auch in langen Debugging-Sessions.',
      },
    ],
  },
  downloads: [
    { os: 'linux', label: 'Linux (.AppImage / .deb)', file: 'DevLord-MQTT-Master-Beta.AppImage' },
    { os: 'macos', label: 'macOS (Apple Silicon / Intel)', file: 'DevLord-MQTT-Master-Beta.dmg' },
    { os: 'windows', label: 'Windows (.exe / .msi)', file: 'DevLord-MQTT-Master-Beta-setup.exe' },
  ],
  roadmap: {
    en: [
      {
        phase: 'PHASE 1 · NOW',
        title: 'Public Beta (12 Months)',
        desc: 'Full access to DevLord MQTT Master, continuous updates & community-driven feature roadmap.',
      },
      {
        phase: 'PHASE 2 · v1.0 LAUNCH',
        title: 'Fair Indie Licensing',
        desc: 'Transparent licensing without dark patterns, plus an exclusive founder discount for beta users.',
      },
      {
        phase: 'COMING NEXT',
        title: 'More DevLord Suite Tools',
        desc: 'A growing family of focused commercial desktop tools for developers and power users.',
      },
    ],
    de: [
      {
        phase: 'PHASE 1 · JETZT',
        title: 'Public Beta (12 Monate)',
        desc: 'Voller Zugriff auf DevLord MQTT Master, laufende Updates & Community-getriebene Roadmap.',
      },
      {
        phase: 'PHASE 2 · v1.0 LAUNCH',
        title: 'Faires Indie-Lizenzmodell',
        desc: 'Transparente Lizenzierung ohne Dark Patterns plus exklusiver Founder-Rabatt für Beta-Tester.',
      },
      {
        phase: 'AUSBLICK',
        title: 'Weitere DevLord-Tools',
        desc: 'Eine wachsende Familie fokussierter kommerzieller Desktop-Tools für Entwickler und Profi-User.',
      },
    ],
  },
  screenshots: [
    {
      src: '/images/products/mqtt-master-dark.png',
      alt: {
        en: 'DevLord MQTT Master workspace in Classic Dark theme with message table and payload side pane',
        de: 'DevLord MQTT Master Workspace im Classic-Dark-Theme mit Nachrichtentabelle und Payload-Side-Pane',
      },
      caption: {
        en: 'Classic Dark Theme — Connections, live payload view, message table, and side-pane payload inspector',
        de: 'Classic-Dark-Theme — Verbindungen, Live-Payload, Nachrichtentabelle und Payload-Detailansicht im Side-Pane',
      },
    },
    {
      src: '/images/products/mqtt-master-light.png',
      alt: {
        en: 'DevLord MQTT Master workspace in Classic Light theme',
        de: 'DevLord MQTT Master Workspace im Classic-Light-Theme',
      },
      caption: {
        en: 'Classic Light Theme — Clean table layout with live search, column sorting, and export',
        de: 'Classic-Light-Theme — Klares Tabellenlayout mit Live-Suche, Spaltensortierung und Export',
      },
    },
  ],
};

export const openSourceProjects: OpenSourceProject[] = [
  {
    slug: 'disk-view',
    name: 'Disk View',
    category: 'gtk4',
    badge: 'GTK4 · Linux',
    typeLabel: { en: 'Desktop App', de: 'Desktop-App' },
    tech: '.NET 10 · GTK4 · libadwaita',
    license: 'MIT License',
    repoUrl: 'https://github.com/magynhard/disk-view',
    summary: {
      en: 'A clean GTK4 and libadwaita app for Linux that shows your drives, partitions, and disk usage at a glance — with one-click mount/unmount and GiB/GB switching.',
      de: 'Eine aufgeräumte GTK4- und libadwaita-App für Linux, die Laufwerke, Partitionen und Speicherbelegung auf einen Blick zeigt — inkl. Mount/Unmount und GiB/GB-Umschaltung.',
    },
    description: {
      en: 'If all you want is a quick, reliable overview of your drives and how much space you are using, Disk View is built for you. It groups physical drives (NVMe, SATA, USB, SD/MMC) with their partitions, supports local and network mounts, handles UDisks2 mount/unmount actions asynchronously, and switches seamlessly between GiB and GB.',
      de: 'Für alle, die schnell und übersichtlich ihre Laufwerke, Partitionen und Speicherbelegung im Blick behalten wollen: Disk View gruppiert physische Datenträger (NVMe, SATA, USB, SD/MMC) samt Partitionen, unterstützt lokale und Netzwerk-Mounts, führt Mount/Unmount asynchron per UDisks2 aus und schaltet direkt zwischen GiB und GB um.',
    },
    features: {
      en: [
        'Compact drive groups (NVMe, SATA, USB, SD/MMC) with native Adwaita expander rows',
        'Mounted local filesystems, network mounts, and unmounted partitions (incl. NTFS/exFAT/EFI/BitLocker detection)',
        'One-click mount & unmount per partition or collectively per drive via UDisks2',
        'Instant GiB / GB unit toggle, 15s auto-refresh, and native light/dark system appearance',
      ],
      de: [
        'Kompakte Laufwerksgruppen (NVMe, SATA, USB, SD/MMC) mit nativen Adwaita-Expander-Zeilen',
        'Gemountete Dateisysteme, Netzwerk-Mounts sowie ungemountete Partitionen (inkl. NTFS/exFAT/EFI/BitLocker)',
        'Ein-Klick-Mount & -Unmount je Partition oder gesammelt pro Laufwerk über UDisks2',
        'Sofortiger GiB-/GB-Wechsel, automatische Aktualisierung und natives Hell-/Dunkel-Design',
      ],
    },
    install: [
      {
        label: 'Flatpak (Signed Repository)',
        command: 'flatpak install --user --from https://flatpak.magynhard.de/disk-view/de.magynhard.DiskView.flatpakref',
      },
    ],
    screenshots: [
      {
        src: '/images/projects/disk-view.png',
        alt: {
          en: 'Disk View showing drive groups and disk usage in dark mode',
          de: 'Disk View zeigt Laufwerksgruppen und Speicherbelegung im Dark Mode',
        },
        caption: {
          en: 'Disk View — Drive groups, partition usage bars, and mount controls in dark mode',
          de: 'Disk View — Laufwerksgruppen, Belegungsbalken und Mount-Steuerung im Dark Mode',
        },
      },
    ],
  },
  {
    slug: 'system-view',
    name: 'System View',
    category: 'gtk4',
    badge: 'GTK4 · Linux',
    typeLabel: { en: 'Desktop App', de: 'Desktop-App' },
    tech: '.NET 10 · GTK4 · libadwaita',
    license: 'MIT License',
    repoUrl: 'https://github.com/magynhard/system-view',
    summary: {
      en: 'Native Linux hardware and system information explorer bringing components, connected devices, and live readings together in a crisp GTK4 interface.',
      de: 'Native Linux-App für Hardware- und Systeminformationen — vereint Komponenten, angeschlossene Geräte und Live-Werte in einer klaren GTK4-Oberfläche.',
    },
    description: {
      en: 'System View gives you a fast, easy-to-understand overview of what is inside your computer and what is connected to it. Explore CPU, memory, graphics, displays, audio, network, power, and sensor readings in a thoughtfully organized GTK4 and libadwaita interface.',
      de: 'System View liefert einen schnellen, klar strukturierten Überblick über alles, was im Rechner steckt und angeschlossen ist: Prozessor, Arbeitsspeicher, Grafik, Monitore, Audio, Netzwerk, Energieversorgung und Sensoren in einer nativen GTK4- und libadwaita-Oberfläche.',
    },
    features: {
      en: [
        'Clean overview of system hardware, OS details, and connected peripherals',
        'Dedicated views for processor, memory, graphics, monitors, network, audio, power, and sensors',
        'Live telemetry readings presented with clear visual hierarchy',
        'Available as signed Flatpak (x86_64 & ARM64) and standalone AppImage',
      ],
      de: [
        'Übersichtliche Darstellung von Hardware, Betriebssystem und angeschlossenen Geräten',
        'Eigene Ansichten für Prozessor, Arbeitsspeicher, Grafik, Monitore, Netzwerk, Audio, Stromversorgung und Sensoren',
        'Live-Messwerte mit klarer visueller Struktur statt überladener Tabellen',
        'Verfügbar als signiertes Flatpak (x86_64 & ARM64) sowie als AppImage',
      ],
    },
    install: [
      {
        label: 'Flatpak (Signed Repository)',
        command: 'flatpak install --user --from https://flatpak.magynhard.de/system-view/de.magynhard.SystemView.flatpakref',
      },
    ],
    screenshots: [
      {
        src: '/images/projects/system-view.png',
        alt: {
          en: 'System View hardware overview in dark mode',
          de: 'System View Hardware-Übersicht im Dark Mode',
        },
        caption: {
          en: 'System View — Hardware summary and system overview',
          de: 'System View — Hardware-Zusammenfassung und Systemübersicht',
        },
      },
      {
        src: '/images/projects/system-view-processor.png',
        alt: {
          en: 'System View processor details view',
          de: 'System View Prozessor-Detailansicht',
        },
        caption: {
          en: 'Processor view — CPU topology, clocks, caches, and capabilities',
          de: 'Prozessor-Ansicht — CPU-Topologie, Taktraten, Caches und Features',
        },
      },
      {
        src: '/images/projects/system-view-graphics.png',
        alt: {
          en: 'System View graphics and GPU details view',
          de: 'System View Grafik- und GPU-Detailansicht',
        },
        caption: {
          en: 'Graphics view — GPU hardware, drivers, and display capabilities',
          de: 'Grafik-Ansicht — GPU-Hardware, Treiber und Anzeigeinformationen',
        },
      },
    ],
  },
  {
    slug: 'archive-installer',
    name: 'Archive Installer',
    category: 'gtk4',
    badge: 'GTK4 · Linux',
    typeLabel: { en: 'Desktop App & CLI', de: 'Desktop-App & CLI' },
    tech: '.NET 10 · GTK4 · libadwaita',
    license: 'MIT License',
    repoUrl: 'https://github.com/magynhard/archive-installer',
    summary: {
      en: 'Native GTK4 app — with a built-in headless CLI — for cleanly installing, updating, and managing standalone Linux tar and zip releases in /opt.',
      de: 'Native GTK4-App mit integriertem CLI zum sauberen Installieren, Aktualisieren und Verwalten portabler Linux-tar- und zip-Releases in /opt.',
    },
    description: {
      en: 'Tired of unpacking .tar.gz and .zip releases by hand? Drop an archive into Archive Installer and it handles structured installation into /opt, desktop launchers, safe updates with backups, installation logs, and clean removal — both via GTK4 GUI and headless CLI.',
      de: 'Keine Lust mehr, .tar.gz- und .zip-Releases von Hand zu entpacken? Einfach das Archiv hineinziehen: Archive Installer übernimmt die saubere Installation in /opt, legt Desktop-Starter an, verwaltet Updates inklusive Backups, protokolliert jeden Schritt und ermöglicht rückstandsfreie Deinstallation — per GTK4-Oberfläche oder CLI.',
    },
    features: {
      en: [
        'Drag-and-drop installation for .tar.gz, .tar.xz, and .zip Linux releases into /opt',
        'Automatic desktop launcher creation, updates, and rollback-safe backups',
        'Overview of all managed installations plus full install/update logs',
        'Built-in headless CLI for scripted automation alongside the GTK4 GUI',
      ],
      de: [
        'Drag-and-Drop-Installation für .tar.gz-, .tar.xz- und .zip-Linux-Releases nach /opt',
        'Automatische Desktop-Starter, Updates und sichere Backups vor Überschreiben',
        'Übersicht aller verwalteten Installationen samt vollständigem Installationsprotokoll',
        'Integriertes Headless-CLI für Skripte & Automatisierung zusätzlich zur GTK4-GUI',
      ],
    },
    install: [
      {
        label: 'Flatpak (Signed Repository)',
        command: 'flatpak install --user --from https://flatpak.magynhard.de/archive-installer/de.magynhard.ArchiveInstaller.flatpakref',
      },
    ],
    screenshots: [
      {
        src: '/images/projects/archive-installer.png',
        alt: {
          en: 'Archive Installer drag-and-drop install view',
          de: 'Archive Installer Drag-and-Drop-Installationsansicht',
        },
        caption: {
          en: 'Drag-and-drop install view for standalone tar and zip archives',
          de: 'Drag-and-Drop-Ansicht zum Installieren portabler tar- und zip-Archive',
        },
      },
      {
        src: '/images/projects/archive-installer-installed.png',
        alt: {
          en: 'Archive Installer list of installed applications',
          de: 'Archive Installer Übersicht der installierten Anwendungen',
        },
        caption: {
          en: 'Managed applications view — update or remove installed archives cleanly',
          de: 'Verwaltete Anwendungen — installierte Archive sauber aktualisieren oder entfernen',
        },
      },
      {
        src: '/images/projects/archive-installer-log.png',
        alt: {
          en: 'Archive Installer detailed operation log',
          de: 'Archive Installer detailliertes Installationsprotokoll',
        },
        caption: {
          en: 'Transparent operation log for every extraction, launcher, and cleanup step',
          de: 'Transparentes Protokoll für jeden Entpack-, Starter- und Aufräumschritt',
        },
      },
    ],
  },
  {
    slug: 'rvm-windows',
    name: 'rvm-windows',
    category: 'cli',
    badge: 'Windows · CLI',
    typeLabel: { en: 'DevTool', de: 'DevTool' },
    tech: 'Node.js / RubyInstaller · Windows',
    license: 'MIT License',
    repoUrl: 'https://github.com/magynhard/rvm-windows',
    summary: {
      en: 'Reimplementation of the most important rvm.io features for native Windows — install, switch, and auto-detect Ruby versions via .ruby-version or Gemfile.',
      de: 'Umsetzung der wichtigsten rvm.io-Funktionen für natives Windows — Ruby-Versionen installieren, sofort wechseln und automatisch per .ruby-version oder Gemfile erkennen.',
    },
    description: {
      en: 'Based on rubyinstaller.org packages, rvm-windows brings familiar RVM command-line workflows to native Windows Command Prompt and PowerShell without needing Cygwin or WSL. It automatically detects .ruby-version files or Gemfile version definitions and switches your active Ruby runtime seamlessly.',
      de: 'Auf Basis von rubyinstaller.org bringt rvm-windows vertraute RVM-Workflows direkt in die native Windows-Eingabeaufforderung und PowerShell — ganz ohne Cygwin oder WSL. Projektbezogene .ruby-version-Dateien und Gemfile-Definitionen werden automatisch erkannt und aktiviert.',
    },
    features: {
      en: [
        'Automatic installation of RubyInstaller x64 releases (2.4.x+) plus manual registration of existing Rubies',
        'Automatic recognition of .ruby-version files and Gemfile Ruby definitions with autoswitch',
        'Instant Ruby version switching in classic Command Prompt and PowerShell',
        'Per-user configuration in ~/.rvm with shared system storage in C:\\ProgramData\\rvm',
      ],
      de: [
        'Automatische Installation von RubyInstaller-x64-Releases (ab 2.4.x) sowie Einbindung vorhandener Rubies',
        'Automatische Erkennung von .ruby-version-Dateien und Gemfile-Angaben mit Autoswitch',
        'Sofortiger Versionswechsel in klassischer Eingabeaufforderung (CMD) und PowerShell',
        'Benutzerkonfiguration in ~/.rvm bei gemeinsam genutztem Speicher unter C:\\ProgramData\\rvm',
      ],
    },
    install: [
      { label: 'Install via npm', command: 'npm install -g rvm-windows' },
    ],
    screenshots: [
      {
        src: '/images/projects/rvm-windows.svg',
        alt: {
          en: 'rvm-windows terminal session switching Ruby versions on Windows',
          de: 'rvm-windows Terminal-Ansicht beim Wechsel von Ruby-Versionen unter Windows',
        },
        caption: {
          en: 'rvm-windows — Listing and switching Ruby versions in Windows PowerShell',
          de: 'rvm-windows — Ruby-Versionen in der Windows PowerShell auflisten und wechseln',
        },
      },
      {
        src: '/images/projects/rvm-windows-logo.png',
        alt: {
          en: 'rvm-windows official logo',
          de: 'rvm-windows offizielles Logo',
        },
        caption: {
          en: 'rvm-windows project badge',
          de: 'rvm-windows Projekt-Logo',
        },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): OpenSourceProject | undefined {
  return openSourceProjects.find((p) => p.slug === slug);
}
