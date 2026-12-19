import {useContext} from 'react';
import {RecipeContext} from './context';
import type {validate} from './validate';

/** La receta se dibuja con los componentes del curso, que aporta la página de la capa didáctica. */
export default function RecipeView({datos}: {datos: ReturnType<typeof validate>}) {
  const Recipe = useContext(RecipeContext);
  // content:generate envuelve cada página de capa con CourseRecipes; sin ella la receta no tendría con qué dibujarse.
  if (!Recipe) throw Error('La receta ' + datos.clave + ' necesita CourseRecipes en su página.');
  return <Recipe datos={datos} />;
}
