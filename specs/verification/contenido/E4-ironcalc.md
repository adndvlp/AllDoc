# E4 · Excel y Google Sheets

[Proveedores](E4.md) · Motor `ironcalc` · Node 26.13.1 · Base `327e95d`

Excel y Google Sheets tenían que preservar las ediciones aunque se abriera un segundo ejemplo. `builtin.ts` combina las ediciones de la hoja activa y `sheet-start.ts` prepara el libro cuando se pide practicar. La cuadrícula de la explicación solo necesita las celdas indicadas en el Markdown.

Los identificadores de perfil comprobados son `excel-ironcalc`, `google-sheets-ironcalc`.

## Pruebas

Celdas, referencias entre hojas, matrices, recálculo, persistencia y la lectura de QUERY sin cargar el motor.

```sh
node --experimental-strip-types --test tests/excel-engine.test.ts tests/google-sheets.test.ts
npx playwright test tests/ui/excel.spec.ts tests/ui/google-sheets.spec.ts --project=celular --project=laptop
```

En Chromium pasaron la edición, el recálculo y la recuperación del libro en Excel y Sheets. La ejecución de las fórmulas locales cubrió 126 ejemplos de Excel y 159 de Sheets.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Restituir el inicio del libro y la aplicación de ediciones juntos. Conservar las versiones de ambos libros.
