import Link from '@docusaurus/Link';
import type {ReactNode} from 'react';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {getConcept} from '@site/src/content/concepts';
import type {Note} from '@site/src/content/authoring/contracts';
import {Blocks} from '../ContentBlock';
import styles from '../SqlNotes/styles.module.css';
import reading from './styles.module.css';

export default function ContentNote({note,children}: {note:Note; children?:ReactNode}) {
  return <HtmlClassNameProvider className="concept-note-page">
    <section className={styles.concept + ' ' + reading.note} aria-label={note.titulo} data-content-note={note.id}>
      {note.objetivo && <div className={reading.objective}><h2>Qué aprenderás</h2><Blocks items={note.objetivo} /></div>}
      {note.requiere.length > 0 && <nav className={reading.links} aria-label="Conceptos previos">
        <span>Antes de empezar</span>
        {note.requiere.map(id => {
          const item = getConcept(id)!;
          return <Link key={id} to={item.slug}>{item.title}</Link>;
        })}
      </nav>}
      <div className={styles.definition}><Blocks items={note.explicacion} /></div>
      {children}
      <div className={styles.variants}>
        {note.ejemplos.map((example,i) => <section key={example.id} className={styles.variant} data-content-example={example.id}>
          <h2 className={styles.variantTitle}>{example.titulo ?? ('Ejemplo'+(note.ejemplos.length > 1 ? ' ' + (i+1) : ''))}</h2>
          <Blocks items={example.contenido} />
          <details className={styles.result}>
            <summary>Ver resultado esperado</summary>
            <Blocks items={example.resultado} />
          </details>
        </section>)}
      </div>
      <div className={styles.remember}><h2>Para recordar</h2><Blocks items={note.recordar} /></div>
      {note.nota && <div className={styles.note}><Blocks items={note.nota}/></div>}
      {note.error && <details className={styles.more}><summary>Error frecuente</summary><Blocks items={note.error} /></details>}
      {note.ejercicio && <details className={styles.more}><summary>Ejercicio</summary><Blocks items={note.ejercicio} /></details>}
    </section>
  </HtmlClassNameProvider>;
}
