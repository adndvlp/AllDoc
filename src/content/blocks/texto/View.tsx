import Link from '@docusaurus/Link';
import type {Inline} from '../../authoring/contracts';
import {pieces} from './wrap';

// El navegador puede partir una línea tras un guion, así que `-encoding` quedaba como «-» y «encoding»,
// y parecía una raya de la frase. Una palabra corta con guion no se parte; se puede partir entre palabras.
function keepHyphenated(value:string) {
  return pieces(value).map(({text,keep},i) => keep ? <span key={i} style={{whiteSpace:'nowrap'}}>{text}</span> : text);
}

export function RichText({items}: {items:Inline[]}) {
  return items.map((part,i) => {
    switch (part.type) {
      case 'text': return part.value;
      case 'inlineCode': return <code key={i}>{keepHyphenated(part.value)}</code>;
      case 'emphasis': return <em key={i}><RichText items={part.children} /></em>;
      case 'strong': return <strong key={i}><RichText items={part.children} /></strong>;
      case 'link': return <Link key={i} to={part.href}><RichText items={part.children} /></Link>;
    }
  });
}

export default function TextView({datos}: {datos:Inline[]}) {
  return <p><RichText items={datos} /></p>;
}
