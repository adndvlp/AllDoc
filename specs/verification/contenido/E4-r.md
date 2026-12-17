# E4 · R

[Proveedores](E4.md) · Motor `webr` · Node 26.13.1 · Base `327e95d`

El selector de superficie delega la configuración a `builtin.ts`. `r-start.ts` conserva los ficheros de inicio, la versión de datos y el entorno del curso. La entrada de Lenguajes apunta a las fichas canónicas de análisis de datos.

Los identificadores de perfil comprobados son `r-webr`.

## Pruebas

Apertura y ejecución de R, acceso al curso y conservación del perfil tras la conversión.

```sh
node --experimental-strip-types --test tests/r-engine.test.ts tests/r-runtime-preparation.test.mjs tests/r-curriculum.test.ts
npx playwright test tests/ui/r.spec.ts --project=celular --project=laptop
```

La ficha de inicio de R mantiene el código al pasar a la plantilla común. Las pruebas en Chromium comprobaron el acceso al curso y el borrador. La ejecución de R también pasó en Firefox y WebKit de escritorio.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Reponer el arranque anterior junto con el enlace del registro. Mantener la clave de R al abrir el curso desde Lenguajes.
