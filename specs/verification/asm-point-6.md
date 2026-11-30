# ASM x86/x64 · Punto 6. Arreglos, estructuras y cadenas

Se añadieron nueve fichas de Arreglos y estructuras y diez de Cadenas y bloques de memoria, con 26 ejemplos. ASM suma 123 fichas. [SDD](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm.md)

| Caso | Resultado esperado |
| --- | --- |
| Reducción | El vector base da suma 19, mínimo −7 y máximo 12. El caso vacío da suma 0 y marca los extremos como ausentes. La suma de `2147483647` y `1` se conserva en 64 bits. |
| Índices y estructuras | La matriz devuelve 6 en `[1][2]`, a 20 bytes de la base. El ejemplo de padding comprueba los offsets 0 y 4 y el paso de 8 bytes. Los índices 6 y −1 se rechazan antes de leer. |
| Ordenación | La inserción ordena con signo y conserva los dos valores 12 del vector. |
| Cadenas | AllDoc tiene seis bytes de texto. `é` tiene dos bytes UTF-8 y un punto de código. Con una cuenta de cero, `REP STOSB` no altera el destino. |
| Copia | El bloque `ABCDE` queda como `AABCD` al copiar hacia atrás y `BCDEE` al copiar hacia adelante. Una copia de cero bytes conserva `ABCDE`. Cada salida deja `DF = 0`. |

Los ejemplos de registros y memoria usan el perfil NASM, GNU ld y Linux x86-64. [Intel SDM](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) · [Tipos de estructura en NASM](https://www.nasm.us/doc/nasm06.html#section-6.14) · [ABI System V AMD64](https://gitlab.com/x86-psABIs/x86-64-ABI)

## Evidencia TDD

- Rojo. Las dos pruebas nuevas fallaron por ausencia de los grupos y del ejemplo del vector.
- Verde. Pasaron las 12 pruebas de `tests/asm-foundation.test.mjs`, incluidas las del orden, las rutas, la búsqueda, la comprobación de límites y los resultados esperados.
- `npm run prepare:asm -- --check` cotejó las 123 fichas. Pasaron los chequeos de tipos de la aplicación y las pruebas.
- Las 541 pruebas de código pasaron con `node --experimental-strip-types --test --test-concurrency=2 tests/*.test.ts tests/*.test.mjs`.
- Apple Clang 21.0.0 ensambló equivalentes de 24 ejemplos a objetos ELF x86-64. `llvm-objdump` verificó los datos de la matriz, el bloque fuente y la secuencia `STD`, `REP MOVSB`, `CLD`. Los dos ejemplos de estructuras usan macros de NASM.
- `npm run test:asm` se omitió en macOS arm64. Las pruebas de ejecución, incluidas las dos variantes adicionales de reducción, quedan disponibles en [Verificar ASM nativo](../../.github/workflows/asm-native.yml) para Linux x86-64.
- `npm run build:ui` compiló cliente y servidor. La comprobación de archivos confirmó las 123 fichas de ASM renderizadas y sus entradas entre las 5367 rutas del sitemap.
- El arranque local de `docusaurus serve` agotó la memoria. Se reutilizó el build con el servidor estático del repositorio desde la terminal del usuario, porque la sandbox devolvió `EPERM` al abrir el puerto.
- Playwright aprobó los 49 casos de ASM y del catálogo de Lenguajes en los siete tamaños, en 111 s. Pasaron el recorrido de matrices y copia con solapamiento y las comparaciones visuales. Las referencias ya coincidían con las capturas de la prueba.
