# E4 · C

[Proveedores](E4.md) · Motor `c-browsercc` · Node 26.13.1 · Base `327e95d`

La identidad puede depender del ejemplo, sus datos o un proyecto con varios archivos. `compiled.ts` decide estos casos y los límites de entrada antes de ejecutar. `compiled-start.ts` prepara el ejemplo. Las configuraciones experimentales de otros compiladores siguen separadas.

Los identificadores de perfil comprobados son `c-browsercc`.

## Pruebas

Archivo completo, errores de enlace, entrada estándar y recuperación del editor después de detener una ejecución.

```sh
node --experimental-strip-types --test tests/c-practice.test.ts tests/c-browser-probe.test.mjs
npx playwright test tests/ui/c.spec.ts tests/ui/c-practice.spec.ts --project=celular --project=laptop
```

Las pruebas de Chromium cubrieron los proyectos celular y laptop. En las herramientas nativas de C quedaron fuera dos casos que requieren `threads.h` y uno que necesita `wasm-ld`. Los casos específicos de Win32 y Winsock requieren MSVC en Windows.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Restaurar resolución, arranque y preparación de proyectos en conjunto. Conservar los identificadores de ejemplo y los conjuntos de archivos.
