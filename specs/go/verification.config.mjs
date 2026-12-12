import config from '../../docusaurus.config.ts';

const [name, options] = config.presets[0];
export default {...config, onBrokenLinks: 'ignore', presets: [[name, {
  ...options,
  docs: {...options.docs, sidebarPath: './specs/go/verification-sidebars.mjs', include: [
    'lenguajes/index.mdx', 'lenguajes/go/**/*.mdx', 'lenguajes/rust/**/*.mdx', 'lenguajes/sql/**/*.mdx',
    'analisis-de-datos/index.mdx', 'analisis-de-datos/sql/**/*.mdx',
  ]},
}]]};
