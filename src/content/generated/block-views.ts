// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {ComponentType} from 'react';
import View0 from '../blocks/codigo/View';
import type {validate as validate0} from '../blocks/codigo/validate';
import View1 from '../blocks/datos/View';
import type {validate as validate1} from '../blocks/datos/validate';
import View2 from '../blocks/diagrama/View';
import type {validate as validate2} from '../blocks/diagrama/validate';
import View3 from '../blocks/grafica/View';
import type {validate as validate3} from '../blocks/grafica/validate';
import View4 from '../blocks/hoja/View';
import type {validate as validate4} from '../blocks/hoja/validate';
import View5 from '../blocks/interfaz/View';
import type {validate as validate5} from '../blocks/interfaz/validate';
import View6 from '../blocks/lista/View';
import type {validate as validate6} from '../blocks/lista/validate';
import View7 from '../blocks/memoria/View';
import type {validate as validate7} from '../blocks/memoria/validate';
import View8 from '../blocks/receta/View';
import type {validate as validate8} from '../blocks/receta/validate';
import View9 from '../blocks/tabla/View';
import type {validate as validate9} from '../blocks/tabla/validate';
import View10 from '../blocks/terminal/View';
import type {validate as validate10} from '../blocks/terminal/validate';
import View11 from '../blocks/texto/View';
import type {validate as validate11} from '../blocks/texto/validate';

export const blockViews = {
  'codigo': View0 satisfies ComponentType<{datos: ReturnType<typeof validate0>}>,
  'datos': View1 satisfies ComponentType<{datos: ReturnType<typeof validate1>}>,
  'diagrama': View2 satisfies ComponentType<{datos: ReturnType<typeof validate2>}>,
  'grafica': View3 satisfies ComponentType<{datos: ReturnType<typeof validate3>}>,
  'hoja': View4 satisfies ComponentType<{datos: ReturnType<typeof validate4>}>,
  'interfaz': View5 satisfies ComponentType<{datos: ReturnType<typeof validate5>}>,
  'lista': View6 satisfies ComponentType<{datos: ReturnType<typeof validate6>}>,
  'memoria': View7 satisfies ComponentType<{datos: ReturnType<typeof validate7>}>,
  'receta': View8 satisfies ComponentType<{datos: ReturnType<typeof validate8>}>,
  'tabla': View9 satisfies ComponentType<{datos: ReturnType<typeof validate9>}>,
  'terminal': View10 satisfies ComponentType<{datos: ReturnType<typeof validate10>}>,
  'texto': View11 satisfies ComponentType<{datos: ReturnType<typeof validate11>}>,
};
