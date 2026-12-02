import {useId, useRef} from 'react';
import {cArgLimit, type CInput} from '../../../scripts/lib/c-browser-input.mjs';
import styles from './styles.module.css';

export default function CInputs({input, onChange}: {input: CInput; onChange(input: CInput): boolean}) {
  const id = useId();
  const add = useRef<HTMLButtonElement>(null);
  const fields = useRef(new Map<number, HTMLTextAreaElement>());
  const args = input.args;
  const focusArgument = (index: number) => requestAnimationFrame(() => {
    (fields.current.get(index) ?? add.current)?.focus();
  });

  return <div className={styles.cInputs}>
    {input.stdin !== undefined && <label className={styles.cInputField}>
      Entrada estándar
      <textarea rows={3} spellCheck={false} value={input.stdin}
        onChange={event => onChange({...input, stdin: event.target.value})} />
    </label>}
    {args !== undefined && <fieldset aria-describedby={id}>
      <legend>Argumentos</legend>
      <p id={id}>Cada campo es un argumento.</p>
      {args.map((arg, index) => <div key={index} className={styles.cArg}>
        <label className={styles.cInputField}>Argumento {index + 1}
          <textarea rows={1} spellCheck={false} value={arg} ref={field => {
            if (field) fields.current.set(index, field);
            else fields.current.delete(index);
          }} onChange={event => onChange({...input, args: args.map((value, at) => at === index ? event.target.value : value)})} />
        </label>
        <button type="button" aria-label={`Quitar argumento ${index + 1}`} onClick={() => {
          if (onChange({...input, args: args.filter((_, at) => at !== index)})) focusArgument(index);
        }}>Quitar</button>
      </div>)}
      <button type="button" ref={add} disabled={args.length >= cArgLimit} onClick={() => {
        if (onChange({...input, args: [...args, '']})) focusArgument(args.length);
      }}>Añadir argumento</button>
    </fieldset>}
  </div>;
}
