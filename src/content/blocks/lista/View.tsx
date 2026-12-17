import {Blocks} from '@site/src/components/ContentBlock';
import type {validate} from './validate';

export default function ListView({datos}: {datos:ReturnType<typeof validate>}) {
  const items = datos.items.map((children,i) => <li key={i}><Blocks items={children} /></li>);
  return datos.start === null ? <ul>{items}</ul> : <ol start={datos.start}>{items}</ol>;
}
