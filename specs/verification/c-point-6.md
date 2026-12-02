# C · Punto 6. Funciones, datos y entrada

El bloque B contiene 60 fichas en cinco grupos. Se añadieron 58 y se conservaron los IDs y las recetas de las dos fichas de Punteros que ya estaban publicadas. C queda con 128 fichas y 130 recetas. [Temario](../c-sdd.md#2-temario-y-dependencias) · [Fuente editorial](../c.md)

| Grupo | Fichas |
| --- | ---: |
| Funciones | 9 |
| Punteros | 12 |
| Arrays | 11 |
| Cadenas de caracteres | 16 |
| Entrada y validación | 12 |

Las fichas ofrecen **Ejecutar en tu entorno**. Los comandos incluyen las tuberías y los argumentos de cada ejemplo. El generador conserva esos datos y la prueba nativa los pasa directamente al proceso. La ficha histórica de `gets` explica su retirada en C11 y muestra una lectura acotada con `fgets`. [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)

## Verificación

- Rojo. Faltaban las fichas del bloque B y el generador descartaba la entrada y los argumentos de las recetas.
- Verde. Pasaron 56 pruebas dirigidas y ambos chequeos de tipos. Clang 21.0.0 y GCC 15.2.0 verificaron las 130 recetas en C17 estricto. Las variantes comprueban EOF, entrada inválida, desbordamiento, límites de rango, argumentos con espacios y la lectura posterior a una línea truncada.
- Cinco recetas de punteros, arrays y memoria se repitieron con `-O2`. Se comprobó la modificación indirecta, el contrato de `restrict`, la distancia entre posiciones del mismo array, la terminación de la copia y el movimiento con solapamiento.
- El generador coincide con las fichas publicadas. Docusaurus generó las 128 rutas de C en un build acotado a Lenguajes y las rutas de SQL.
- Pasaron 12 pruebas de Chromium en celular, iPad y laptop. El recorrido del bloque B abre `fgets` desde el catálogo y comprueba el comando con stdin y su salida. Se actualizaron cuatro capturas de Lenguajes y la comparación final pasó en los siete tamaños. [Pruebas del lector](../../tests/ui/c.spec.ts)

```sh
npm run prepare:c -- --check
CC=gcc-15 node --test --test-concurrency=1 tests/c-foundation.test.mjs tests/c-navigation.test.ts tests/c-practice.test.ts tests/catalog.test.ts tests/sql-navigation.test.ts tests/rust-foundation.test.mjs tests/search-store.test.ts
```
