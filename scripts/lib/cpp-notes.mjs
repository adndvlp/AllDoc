import {parseCompiledSource, prepareCompiledSource} from './c-notes.mjs';

const format = {tool: 'cpp', label: 'C++', profiles: new Set(['cpp20-hosted'])};

export const parseCppSource = markdown => parseCompiledSource(markdown, format);
export const prepareCppSource = markdown => prepareCompiledSource(markdown, format);
