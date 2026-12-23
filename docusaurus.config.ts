import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {Module} from 'webpack';
import webpack from 'webpack';
import {themes} from 'prism-react-renderer';
import {paletteBootstrapScript} from './src/content/palettes';
import {parseConceptFrontMatter} from './src/lib/concept-front-matter.ts';
import {docsBasePath} from './src/content/concepts.ts';
import {markdownCatalog} from './src/content/generated/catalog.ts';
import {validateRuntimeLocation, validateLocalPreview} from './src/practice/isolation/policy.ts';
import {readVerifiedCppRecipes} from './scripts/lib/cpp-web-recipes.mjs';
import {readCsharpBrowserEvidence} from './scripts/lib/csharp-web-recipes.mjs';
import {readVerifiedGoRecipes} from './scripts/lib/go-browser-recipes.mjs';

// Los grupos convertidos conservan sus rutas de importación históricas.
const convertedTools = new Set(markdownCatalog.technologies.filter(t=>t.slot).map(t=>t.id));
const practiceOrigin = process.env.PRACTICE_ORIGIN ?? (new URL(process.env.SITE_URL ?? 'http://localhost:3000').hostname === 'localhost' ? 'http://localhost:3001' : '');
if (practiceOrigin) validateRuntimeLocation(process.env.PRACTICE_APP_ORIGIN ?? (process.env.SITE_URL || 'http://127.0.0.1:3000'), practiceOrigin);
const cppPreview = process.env.PRACTICE_CPP_PREVIEW === '1';
if (cppPreview && !practiceOrigin) throw new Error('La vista previa de C++ necesita un origen de práctica');
const cppRecipes = cppPreview ? readVerifiedCppRecipes() : [];
const csharpPreview = process.env.PRACTICE_CSHARP_PREVIEW === '1';
if (csharpPreview) validateLocalPreview(process.env.PRACTICE_APP_ORIGIN ?? process.env.SITE_URL ?? 'http://127.0.0.1:3000', practiceOrigin, 'C#');
const csharpEvidence = csharpPreview ? readCsharpBrowserEvidence() : {recipes: [], completion: false};
const goPreview = process.env.PRACTICE_GO_PREVIEW === '1';
if (goPreview) validateLocalPreview(process.env.PRACTICE_APP_ORIGIN ?? process.env.SITE_URL ?? 'http://127.0.0.1:3000', practiceOrigin, 'Go');
const goRecipes = goPreview ? readVerifiedGoRecipes() : [];
const armPreview = process.env.PRACTICE_ASM_ARM_PREVIEW === '1';
const armPreviewA64 = armPreview && process.env.PRACTICE_ASM_ARM_A64_PREVIEW === '1';
if (armPreview) validateLocalPreview(process.env.SITE_URL ?? 'http://localhost:3000', practiceOrigin);

const config: Config = {
  title: 'AllDoc',
  tagline: 'Lo que aprendes, a la mano.',
  favicon: 'img/mark.svg',
  url: process.env.SITE_URL ?? 'http://localhost:3000',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  clientModules: ['./src/lib/index-address.ts'],
  headTags: [
    {tagName: 'meta', attributes: {name: 'alldoc-practice-origin', content: practiceOrigin}},
    {tagName: 'meta', attributes: {'http-equiv': 'Content-Security-Policy', content: `frame-src ${practiceOrigin || "'none'"}`}},
    {tagName: 'script', attributes: {}, innerHTML: paletteBootstrapScript},
  ],
  markdown: {
    parseFrontMatter: parseConceptFrontMatter,
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
    localeConfigs: {es: {label: 'Español', htmlLang: 'es-MX'}},
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: docsBasePath.slice(1),
          sidebarPath: './sidebars.ts',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],
  plugins: [function noteBodyChunks() {
    return {
      name: 'alldoc-note-bodies',
      configureWebpack(_config, isServer) {
        const plugins = [new webpack.DefinePlugin({
          __ALLDOC_READ_ONLY__: JSON.stringify(process.env.ALLDOC_READ_ONLY==='1'),
          __ASM_ARM_PREVIEW__: JSON.stringify(armPreview),
          __GO_PRACTICE_PREVIEW__: JSON.stringify(goPreview),
          __GO_VERIFIED_RECIPES__: JSON.stringify(goRecipes),
          __ASM_ARM_A64_PREVIEW__: JSON.stringify(armPreviewA64), __CPP_PRACTICE_PREVIEW__: JSON.stringify(cppPreview),
          __CPP_VERIFIED_RECIPES__: JSON.stringify(cppRecipes), __CSHARP_PRACTICE_PREVIEW__: JSON.stringify(csharpPreview),
          __CSHARP_VERIFIED_RECIPES__: JSON.stringify(csharpEvidence.recipes),
          __CSHARP_SEMANTIC_COMPLETION__: JSON.stringify(csharpEvidence.completion)})];
        if (isServer) return {plugins};
        return {plugins, optimization: {splitChunks: {cacheGroups: {
          noteBodies: {
            test: /[/\\]src[/\\](?:content[/\\]notes|practice[/\\]datasets[/\\]rows)[/\\]/,
            name(noteModule: Module) {
              const resource = noteModule.nameForCondition() ?? '';
              const v1 = /[/\\]notes[/\\]v1[/\\]([^/\\]+)[/\\]([^/\\]+)[/\\]([^/\\]+)\.ts$/.exec(resource);
              if (v1) return 'notes-v1.' + v1.slice(1).join('.');
              const tool = resource.split(/[/\\](?:notes|rows)[/\\]/).at(-1)!.split(/[/\\]/)[0].replace(/\.[cm]?[jt]sx?$/, '');
              const splitGroup = (convertedTools.has(tool) && /[/\\]notes[/\\]/.test(resource)) ||
                /[/\\]notes[/\\]sql[/\\]/.test(resource);
              const chapter = splitGroup
                ? '-' + resource.split(/[/\\]/).at(-1)!.replace(/\.[cm]?[jt]sx?$/, '') : '';
              return 'notes-' + (/[/\\]practice[/\\]datasets[/\\]rows[/\\]/.test(resource) ? 'data-' : '') + tool + chapter;
            },
            chunks: 'all', enforce: true, priority: 50,
          },
        }}}};
      },
    };
  }],
  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'AllDoc',
      logo: {alt: '', src: 'img/mark.svg', width: 30, height: 30},
      hideOnScroll: false,
      // Navbar/Content compone áreas y controles a partir del catálogo común.
      items: [],
    },
    docs: {
      sidebar: {hideable: false, autoCollapseCategories: false},
    },
    prism: {
      theme: themes.vsDark,
      darkTheme: themes.vsDark,
      additionalLanguages: ['sql', 'python', 'json', 'bash', 'excel-formula', 'dax', 'visual-basic', 'powerquery', 'r', 'rust', 'toml', 'c', 'cpp', 'csharp', 'go', 'java', 'cmake', 'makefile', 'nasm', 'batch'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
