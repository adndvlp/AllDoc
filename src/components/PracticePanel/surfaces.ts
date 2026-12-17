import {lazy} from 'react';
import type {ProviderUI} from '@site/src/practice/providers/types';

const surfaces = {
  code:()=>import(/* webpackChunkName: "practice-editor" */ '../PracticeEditor'),
  sheet:()=>import(/* webpackChunkName: "practice-excel" */ '../ExcelWorkbook'),
} satisfies Record<ProviderUI['surface'],()=>Promise<unknown>>;

let editor: ReturnType<typeof surfaces.code> | undefined;
export const loadEditor = () => editor ??= surfaces.code().catch(error=>{editor=undefined;throw error;});
export const SheetSurface = lazy(surfaces.sheet);
