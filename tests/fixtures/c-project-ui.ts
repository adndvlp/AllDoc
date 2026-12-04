import {expect, type Page} from '@playwright/test';
import {openPracticeRegion, practiceResults} from '../ui/practice-helpers';

export async function checkCProjectPanel(page: Page) {
  const opener = page.getByRole('button', {name: 'Practicar C', exact: true});
  const hydrated = () => expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.goto('/apuntes/lenguajes/c/compilacion-proyectos/compilacion-separada', {waitUntil: 'domcontentloaded'});
  await hydrated();
  await opener.click();
  const panel = page.getByRole('dialog', {name: 'Práctica C', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  const files = panel.getByRole('group', {name: 'Archivos del proyecto', exact: true});
  const header = files.getByRole('button', {name: 'subtotal.h', exact: true});
  const implementation = files.getByRole('button', {name: 'subtotal.c', exact: true});
  const editor = (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C', exact: true});
  await expect(files.getByRole('button', {name: 'main.c', exact: true})).toHaveAttribute('aria-pressed', 'true');
  await header.press('Enter');
  await expect(editor).toContainText('#define SUBTOTAL_H');
  await expect(run).toBeEnabled({timeout: 65_000});
  await run.click();
  const result = practiceResults(page);
  const stdout = result.getByRole('group', {name: 'stdout'}).locator('pre');
  await expect(stdout).toHaveText('Subtotal: 24');

  await implementation.press('Enter');
  await expect(editor).toContainText('cantidad * precio');
  await expect(result).not.toContainText('versión anterior');
  await editor.fill('#include "subtotal.h"\nint subtotal(int cantidad, int precio) { return cantidad * (precio + 2); }');
  await expect(result).toContainText('versión anterior');
  await header.press('Enter');
  await expect(editor).toContainText('#define SUBTOTAL_H');
  await run.click();
  await expect(stdout).toHaveText('Subtotal: 30');

  await implementation.press('Enter');
  await expect(editor).toContainText('precio + 2');
  await editor.fill('#include "subtotal.h"\nint subtotal(int cantidad, int precio) { return ausente; }');
  await header.press('Enter');
  await expect(editor).toContainText('#define SUBTOTAL_H');
  await run.click();
  const diagnostic = result.getByRole('alert').filter({hasText: /\bausente\b/});
  await diagnostic.getByRole('button', {name: 'Ir a subtotal.c, línea 2', exact: true}).press('Enter');
  await expect(implementation).toHaveAttribute('aria-pressed', 'true');
  await expect(editor).toBeFocused();
  await expect(editor).toContainText('ausente');
  await expect(panel.getByText('Guardado local', {exact: true})).toBeVisible();
  await page.reload({waitUntil: 'domcontentloaded'});
  await hydrated();
  await opener.click();
  await expect(implementation).toHaveAttribute('aria-pressed', 'true');
  await expect(editor).toContainText('ausente');
}
