import Link from '@docusaurus/Link';
import type {Inline} from '../../authoring/contracts';

// El navegador puede partir una línea tras un guion, así que `-encoding` quedaba como «-» y «encoding»,
// y parecía una raya de la frase. Una palabra corta con guion no se parte; se puede partir entre palabras.
function keepHyphenated(value:string) {
  return value.split(/(\s+)/).map((word,i) => /^\S{2,24}$/.test(word) && word.includes('-')
    ? <span key={i} style={{whiteSpace:'nowrap'}}>{word}</span>
    : word);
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
