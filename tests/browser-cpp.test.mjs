import assert from 'node:assert/strict';
import test from 'node:test';
import {isCProject} from '../scripts/lib/c-browser-project.mjs';

test('C++20 acepta una revisión de main.cpp sin ampliar el contrato de C17', () => {
  const source = '#include <iostream>\nint main() { std::cout << 5 << "\\n"; }';
  const cpp = [{path: 'main.cpp', content: source}];
  const c = [{path: 'main.c', content: 'int main(void) { return 0; }'}];
  assert.equal(isCProject(cpp, 'c++20'), true);
  assert.equal(isCProject(cpp), false);
  assert.equal(isCProject(c), true);
  assert.equal(isCProject(c, 'c++20'), false);
  assert.equal(isCProject([...cpp, {path: 'extra.cpp', content: ''}], 'c++20'), false);
  assert.equal(isCProject([{path: '../main.cpp', content: source}], 'c++20'), false);
});
