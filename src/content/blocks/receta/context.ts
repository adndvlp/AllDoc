import {createContext, type ComponentType} from 'react';
import type {validate} from './validate';

/** Lo aporta CourseRecipes, en la página de una capa didáctica (src/components/CourseRecipe). */
export const RecipeContext = createContext<ComponentType<{datos: ReturnType<typeof validate>}> | undefined>(undefined);
