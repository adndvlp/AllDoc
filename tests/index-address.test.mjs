import test from 'node:test';
import assert from 'node:assert/strict';
import {indexAddress} from '../src/lib/index-address.ts';

const group = '/apuntes/analisis-de-datos/excel/busquedas-clasicas';

test('la ficha INDEX recupera su dirección cuando el servidor le quita «/index»', () => {
  const canonical = 'https://alldoc.example' + group + '/index';
  assert.equal(indexAddress(canonical, group), group + '/index');
  assert.equal(indexAddress(canonical, group + '/'), group + '/index');
  // Desde un enlace del sitio la dirección ya está completa.
  assert.equal(indexAddress(canonical, group + '/index'), undefined);
});

test('las demás páginas conservan la dirección con la que se abrieron', () => {
  assert.equal(indexAddress('https://alldoc.example' + group + '/match', group + '/match'), undefined);
  assert.equal(indexAddress('https://alldoc.example' + group + '/index', '/apuntes/otra'), undefined);
  // Una segunda ubicación apunta a la canónica y no debe cambiar de sitio.
  assert.equal(indexAddress('https://alldoc.example/apuntes/analisis-de-datos/sql/select', '/apuntes/lenguajes/sql/select'), undefined);
  assert.equal(indexAddress(undefined, group), undefined);
});
