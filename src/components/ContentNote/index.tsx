import Link from '@docusaurus/Link';
import type {ReactNode} from 'react';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {getConcept} from '@site/src/content/concepts';
import type {Block, Note} from '@site/src/content/authoring/contracts';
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
export default function ContentNote({note,children}: {note:Note; children?:ReactNode}) {
  return <HtmlClassNameProvider className="concept-note-page">
    <section className={styles.concept + ' ' + reading.note} aria-label={note.titulo} data-content-note={note.id}>
      <Section title="Qué aprenderás" items={note.objetivo} className={reading.objective} />
      {note.requiere.length > 0 && <nav className={reading.links} aria-label="Antes de empezar">
        <span>Antes de empezar</span>
        {note.requiere.map(id => {
          const item = getConcept(id)!;
          return <Link key={id} to={item.slug}>{item.title}</Link>;
        })}
      </nav>}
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
