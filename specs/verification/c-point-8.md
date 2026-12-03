# C · Punto 8. Tipos agregados, memoria, archivos y biblioteca estándar

El bloque añade 51 fichas con 51 recetas C17 para ejecutar en el entorno propio. El temario queda en 179 fichas y 181 recetas. [Apuntes y datos compartidos](../c.md) · [SDD](../c-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo | Fichas | Ejemplo comprobado |
| --- | ---: | --- |
| Tipos agregados | 13 | Inventario con 35 unidades y 34000 centavos. |
| Memoria dinámica | 11 | El fallo provocado de `realloc` conserva el dato original y permite liberarlo. |
| Archivos | 13 | La copia binaria conserva los cuatro bytes. La receta rechaza un archivo corto o largo antes de abrir el destino. |
| Biblioteca estándar | 14 | `qsort` ordena por unidades y desempata por ID. `bsearch` distingue una clave presente de una ausente. |

Las fichas de archivo enlazan los datos descargables y muestran el contenido esperado de los archivos escritos. El generador conserva LF en los textos y los bytes exactos de `medidas.bin`. Cada prueba nativa usa un directorio temporal por ejecución.

## Verificación

- Rojo. Faltaban los cuatro grupos y el contrato todavía no producía un archivo binario descargable. Fallaron las pruebas de catálogo, del temario y de archivos.
- Verde. Pasaron 28 pruebas dirigidas. GCC 15.2.0 y Apple Clang 21.0.0 comprobaron las 181 recetas con C17 estricto. Se verificaron también archivos ausentes, vacíos y truncados, destinos ocupados y una colección vacía al ordenar.
- Apple Clang 21.0.0 ejecutó seis recetas con ASan y UBSan, incluidas las variantes de fallo. En macOS se desactivó el detector de fugas. El SDK local carece de `<uchar.h>`. La receta de texto usa la ruta de caracteres anchos y el verificador prueba además `char16_t` cuando el compilador ofrece esa cabecera.
- El generador coincide con los apuntes publicados. GitHub Actions aprobó la descarga binaria y el catálogo de Lenguajes en los siete tamaños, con 14 pruebas aprobadas. Las capturas candidatas están en el artefacto `capturas-lenguajes-c`. [Corrida y artefacto](https://github.com/adndvlp/AllDoc/actions/runs/47195040715)

```sh
npm run prepare:c -- --check
CC=gcc-15 node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-concurrency=1 tests/c-foundation.test.mjs tests/c-navigation.test.ts tests/catalog.test.ts tests/c-practice.test.ts tests/c-browser-probe.test.mjs
npm run typecheck
npm run typecheck:tests
```
