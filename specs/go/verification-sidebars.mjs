import sidebars from '../../sidebars.ts';

export default {
  analisisDeDatos: sidebars.analisisDeDatos.filter(item => item.label === 'SQL'),
  lenguajes: sidebars.lenguajes.filter(item => ['Go', 'Rust', 'SQL'].includes(item.label)),
};
