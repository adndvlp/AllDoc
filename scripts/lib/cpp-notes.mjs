import {parseCompiledSource, prepareCompiledSource} from './c-notes.mjs';

const standards = {
  'cpp20-hosted': ['c++20'], 'cpp23-hosted': ['c++23'],
  'cpp20-posix': ['c++20'], 'cpp20-win32': ['c++20'], 'cpp20-mixed': ['c17', 'c++20'],
};
const format = {tool: 'cpp', label: 'C++', profiles: new Set(Object.keys(standards)), standards,
  allowRelatedOnly: group => group === 'ejercicios'};

export const parseCppSource = markdown => parseCompiledSource(markdown, format);
export const prepareCppSource = markdown => prepareCompiledSource(markdown, format);
