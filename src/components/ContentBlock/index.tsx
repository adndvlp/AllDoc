import type {ComponentType} from 'react';
import {blockViews} from '@site/src/content/generated/block-views';
import type {Block} from '@site/src/content/authoring/contracts';

export function ContentBlock({block}: {block:Block}) {
  // El generador verifica la correspondencia entre cada validador y su vista.
  const View = blockViews[block.tipo as keyof typeof blockViews] as ComponentType<{datos:unknown}>;
  if (!View) throw Error('Bloque sin vista: ' + block.tipo);
  return <View datos={block.datos} />;
}

export function Blocks({items}: {items?:readonly Block[]}) {
  return items?.map((block,i) => <ContentBlock key={i} block={block} />) ?? null;
}
