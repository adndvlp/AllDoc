import Link from '@docusaurus/Link';
import type {ReactNode} from 'react';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {getConcept} from '@site/src/content/concepts';
import type {Block, Note, Route} from '@site/src/content/authoring/contracts';
import {Blocks} from '../ContentBlock';
import styles from '../SqlNotes/styles.module.css';
import reading from './styles.module.css';

function Section({title,items,className,children}: {title:string; items?:Block[]; className?:string; children?:ReactNode}) {
  return <section className={className ?? reading.section}>
    <h2>{title}</h2>
    {items && <Blocks items={items} />}
    {children}
  </section>;
}

function Folded({label,items}: {label:string; items:Block[]}) {
  return <details className={styles.result}>
    <summary>{label}</summary>
    <Blocks items={items} />
  </details>;
}

/** Lector del contrato desde cero (specs/contenido/07-didactica.md). */
export default function ContentNote({note,ruta,children}: {note:Note; ruta?:Route; children?:ReactNode}) {
  // «Antes de empezar» une las fichas que la ruta de esta tecnología enseña antes y los prerrequisitos escritos a mano.
  const links = [...(ruta?.antes ?? [])];
  for (const id of note.requiere) {
    const item = getConcept(id)!;
    if (!links.some(link => link.href === item.slug)) links.push({titulo:item.title,href:item.slug});
  }
  const assumed = ruta?.supone ?? [];
  return <HtmlClassNameProvider className="concept-note-page">
    <section className={styles.concept + ' ' + reading.note} aria-label={note.titulo} data-content-note={note.id}>
      <Section title="Qué aprenderás" items={note.objetivo} className={reading.objective} />
      {(links.length > 0 || assumed.length > 0) && <nav className={reading.links} aria-label="Antes de empezar">
        <span>Antes de empezar</span>
        {links.map(link => <Link key={link.href} to={link.href}>{link.titulo}</Link>)}
        {assumed.length > 0 && <span className={reading.assumed}>Se da por sabido: {assumed.join(' y ')}.</span>}
      </nav>}
      {ruta?.anticipa.map(link => <p key={link.href} className={reading.ahead}>
        Aquí aparece «{link.titulo}». Lo estudiarás en detalle en <Link to={link.href}>{link.titulo}</Link>.
      </p>)}
      <Section title="Para qué sirve" items={note.proposito} />
      <Section title="Idea intuitiva" items={note.idea} />
      <Section title="Definición precisa" items={note.definicion}>
        <p className={reading.source}>Fuente: <Link href={note.referencia}>{new URL(note.referencia).hostname}</Link></p>
      </Section>
      {children}
      <div className={styles.variants}>
        {note.ejemplos.map((example,i) => <section key={example.id} className={styles.variant} data-content-example={example.id}>
          <h2 className={styles.variantTitle}>{example.titulo ?? ('Ejemplo'+(note.ejemplos.length > 1 ? ' ' + (i+1) : ''))}</h2>
          <Blocks items={example.contenido} />
          <div className={reading.outcome} data-content-result>
            <h3>Resultado</h3>
            <Blocks items={example.resultado} />
          </div>
        </section>)}
      </div>
      <Section title="Comprueba" items={note.comprueba} className={reading.check}>
        <Folded label="Ver respuesta" items={note.respuesta} />
      </Section>
      <Section title="Error frecuente" items={note.error} className={reading.mistake} />
      {note.nota && <Section title="Nota" items={note.nota} />}
      <Section title="Para recordar" items={note.recordar} className={styles.remember} />
      <Section title="Ejercicio" items={note.ejercicio} className={reading.check}>
        <Folded label="Ver solución" items={note.solucion} />
      </Section>
      {note.comparacion && <Section title={note.comparacion.titulo} items={note.comparacion.contenido} />}
    </section>
  </HtmlClassNameProvider>;
}
