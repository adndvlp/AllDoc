// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {ComponentType} from 'react';
import View0 from '../blocks/codigo/View';
import type {validate as validate0} from '../blocks/codigo/validate';
import View1 from '../blocks/grafica/View';
import type {validate as validate1} from '../blocks/grafica/validate';
import View2 from '../blocks/hoja/View';
import type {validate as validate2} from '../blocks/hoja/validate';
import View3 from '../blocks/lista/View';
import type {validate as validate3} from '../blocks/lista/validate';
import View4 from '../blocks/tabla/View';
import type {validate as validate4} from '../blocks/tabla/validate';
import View5 from '../blocks/texto/View';
import type {validate as validate5} from '../blocks/texto/validate';

export const blockViews = {
  'codigo': View0 satisfies ComponentType<{datos: ReturnType<typeof validate0>}>,
  'grafica': View1 satisfies ComponentType<{datos: ReturnType<typeof validate1>}>,
  'hoja': View2 satisfies ComponentType<{datos: ReturnType<typeof validate2>}>,
  'lista': View3 satisfies ComponentType<{datos: ReturnType<typeof validate3>}>,
  'tabla': View4 satisfies ComponentType<{datos: ReturnType<typeof validate4>}>,
  'texto': View5 satisfies ComponentType<{datos: ReturnType<typeof validate5>}>,
};
