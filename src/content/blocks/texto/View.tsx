import Link from '@docusaurus/Link';
import type {Inline} from '../../authoring/contracts';

export function RichText({items}: {items:Inline[]}) {
  return items.map((part,i) => {
    switch (part.type) {
      case 'text': return part.value;
      case 'inlineCode': return <code key={i}>{part.value}</code>;
      case 'emphasis': return <em key={i}><RichText items={part.children} /></em>;
      case 'strong': return <strong key={i}><RichText items={part.children} /></strong>;
      case 'link': return <Link key={i} to={part.href}><RichText items={part.children} /></Link>;
    }
  });
}

export default function TextView({datos}: {datos:Inline[]}) {
  return <p><RichText items={datos} /></p>;
}
