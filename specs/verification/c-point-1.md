# C · Punto 1. Inventario y contrato editorial

El [temario del SDD](../c-sdd.md#2-temario-y-dependencias) fija 23 grupos y 261 fichas previstas. La prueba verifica que cada grupo empieza por **Definición**, que sus claves son únicas y que sus prerrequisitos aparecen antes en el árbol. Las dos fichas de muestra son **Punteros → Definición** y **Punteros → Indirección `*`**. [Fuente de las fichas](../c.md)

## Inventario de partida

| Material inventariado en el SDD | Destino editorial |
| --- | --- |
| Marzal y Gracia, UJI | Fundamentos, funciones, memoria dinámica y archivos. |
| Urrutia | Introducción, tipos, operadores, control, punteros y arrays. |
| García de Jalón y otros | Contraste histórico con C90 en los grupos de sintaxis, agregados y preprocesador. |
| Cabanes | Ficheros, depuración, módulos y herramientas locales. |
| Toro Bonilla | Algoritmos y estructuras de datos. |
| Programación en C de Wikilibros | Contraste de cobertura para proyectos, matrices dinámicas y temas externos. |

La identificación de los libros y el índice de Wikilibros provienen del SDD. La revisión de la muestra usó el borrador público de WG14 para dirección, indirección y paso de argumentos, y la documentación de GCC para el modo de compilación. [Inventario original](../c-sdd.md#inventario-de-las-fuentes-y-transformación-editorial) · [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) · [Dialectos de GCC](https://gcc.gnu.org/onlinedocs/gcc/C-Dialect-Options.html)

## Contrato comprobado

- Se siguió la convención Markdown y de generación de Rust y ASM. Los campos se escriben como `**Clave**` y `**Definición**`. El prefijo del área se incorpora a la identidad de ficha. La ficha de indirección usa `lenguajes/c/punteros/indireccion`, su ruta prevista es `/apuntes/lenguajes/c/punteros/indireccion` y su ejemplo tiene la clave estable `c/punteros/indireccion/modificar-entero`. [Patrón de lenguajes](../guia-sdd-lenguajes.md) · [Reglas de C](../../scripts/lib/c-notes.mjs)
- SQL comparte los datos entre fichas del mismo perfil. Los dos ejemplos de C tienen datos dentro de `main.c` y se preparan como recetas locales. Cada uno declara perfil C17, archivo, requisitos, comando y resultado estructurado con `stdout`, `stderr` y `status`. [SDD de SQL](../sql-sdd.md) · [SDD de Rust](../rust-sdd.md)
- El generador común produjo los dos MDX, los cuerpos, el árbol parcial y los términos de búsqueda en un directorio temporal. El cotejo verificó la referencia entre las dos fichas y la conservación de `*` en los términos de búsqueda. La incorporación al catálogo, el buscador y la navegación corresponde al punto 2. [Pruebas de C](../../tests/c-foundation.test.mjs)

## Evidencia TDD

- Rojo. Con la muestra disponible, el parser genérico asignó `c/punteros/indireccion/1`; la aserción exigía la clave estable `c/punteros/indireccion/modificar-entero`.
- Verde. El parser de C conservó la clave y el generador reprodujo ambos MDX en modo de cotejo. La suite rechaza una clave de Definición incorrecta, un enlace sin destino, una receta duplicada, un archivo fuera de ruta y un estado de salida del tipo incorrecto.
- En macOS arm64, Apple Clang 21.0.0 compiló en C17 estricto las dos recetas. La lectura produjo `4`, la modificación original produjo `7` y la edición produjo `9`. Las tres salidas llevaron un salto de línea, con stderr vacío y estado 0.

```sh
node --test --test-concurrency=1 tests/c-foundation.test.mjs tests/asm-foundation.test.mjs tests/rust-foundation.test.mjs
```

Pasaron las 49 pruebas de esa selección.
