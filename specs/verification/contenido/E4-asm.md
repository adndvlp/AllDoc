# E4 · Ensamblador x86 y x64

[Proveedores](E4.md) · Motor `asm-blink-x64` · Node 26.13.1 · Base `327e95d`

`compiled.ts` resuelve la receta que corresponde a cada ejemplo, sus límites y la clave del espacio de trabajo. `compiled-start.ts` inicializa NASM. La práctica ARM mantiene su configuración experimental independiente.

Los identificadores de perfil comprobados son `asm-blink-x64`.

## Pruebas

Variantes de los apuntes, selección del ejemplo y compatibilidad con la configuración publicada. La presencia de fichas ARM no habilita su motor en producción.

```sh
node --experimental-strip-types --test tests/asm-practice.test.ts tests/asm-foundation.test.mjs tests/asm-arm-preview.test.ts
npx playwright test tests/ui/asm.spec.ts tests/ui/asm-arm.spec.ts --project=celular --project=laptop
```

Las 40 pruebas de navegación y práctica de ASM y ARM pasaron en Chromium. Las comprobaciones de nombres de archivos ahora distinguen el título del bloque y las menciones al mismo archivo en el código.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Restituir la resolución de recetas y el arranque anteriores. Mantener separadas las identidades de ASM y ARM.
