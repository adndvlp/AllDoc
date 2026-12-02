import Link from '@docusaurus/Link';
import {getConcept} from '@site/src/content/concepts';

export default function RelatedNotes({ids}: {ids: readonly string[]}) {
  return <nav aria-label="Apuntes relacionados">
    <p>Ver también</p>
    <ul>{ids.map(id => {
      const concept = getConcept(id);
      if (!concept) throw new Error('Ficha relacionada desconocida: ' + id);
      return <li key={id}><Link to={concept.slug}>{concept.title}</Link></li>;
    })}</ul>
  </nav>;
}
