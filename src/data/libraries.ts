import type { LocalizedText } from './projects';

export interface LibraryItem {
  name: string;
  ecosystem: 'js' | 'ruby';
  installCmd: string;
  repoUrl: string;
  license: string;
  summary: LocalizedText;
}

/**
 * Add or edit your JavaScript / TypeScript packages and Ruby gems here.
 * They automatically appear on both /open-source/libraries and /de/open-source/libraries.
 */
export const libraries: LibraryItem[] = [
  {
    name: '@magynhard/js-library-1',
    ecosystem: 'js',
    installCmd: 'npm install @magynhard/js-library-1',
    repoUrl: 'https://github.com/magynhard',
    license: 'MIT',
    summary: {
      en: 'Placeholder entry for your JavaScript / TypeScript library — replace with your actual npm package name, description, and repo link.',
      de: 'Platzhalter für deine JavaScript-/TypeScript-Library — einfach durch Paketnamen, Beschreibung und GitHub-Link ersetzen.',
    },
  },
  {
    name: '@magynhard/js-library-2',
    ecosystem: 'js',
    installCmd: 'npm install @magynhard/js-library-2',
    repoUrl: 'https://github.com/magynhard',
    license: 'MIT',
    summary: {
      en: 'Focused, zero-bloat JavaScript utility built for modern browser and Node.js runtimes.',
      de: 'Schlanke JavaScript-Utility ohne Ballast für moderne Browser- und Node.js-Umgebungen.',
    },
  },
  {
    name: 'magynhard-ruby-gem-1',
    ecosystem: 'ruby',
    installCmd: 'gem install magynhard-ruby-gem-1',
    repoUrl: 'https://github.com/magynhard',
    license: 'MIT',
    summary: {
      en: 'Placeholder entry for your Ruby gem — replace with your actual gem name, RubyGems/GitHub link, and description.',
      de: 'Platzhalter für dein Ruby-Gem — einfach durch Gem-Namen, RubyGems-/GitHub-Link und Beschreibung ersetzen.',
    },
  },
  {
    name: 'magynhard-ruby-gem-2',
    ecosystem: 'ruby',
    installCmd: 'gem install magynhard-ruby-gem-2',
    repoUrl: 'https://github.com/magynhard',
    license: 'MIT',
    summary: {
      en: 'Lightweight Ruby library designed for clean APIs and straightforward integration.',
      de: 'Leichtgewichtige Ruby-Bibliothek mit klarer API und unkomplizierter Integration.',
    },
  },
];
