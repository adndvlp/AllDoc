import config from '../../docusaurus.config.ts';

const [name, options] = config.presets[0];

export default {
  ...config,
  // El catálogo global enlaza también a las fichas excluidas de este build de pruebas.
  onBrokenLinks: 'ignore',
  presets: [[name, {
    ...options,
    docs: {...options.docs, sidebarPath: './specs/csharp/verification-sidebars.mjs', include: [
      'lenguajes/index.mdx',
      'lenguajes/csharp/**/*.mdx',
      'lenguajes/rust/**/*.mdx',
      'lenguajes/sql/**/*.mdx',
      'analisis-de-datos/sql/**/*.mdx',
    ]},
  }]],
};
