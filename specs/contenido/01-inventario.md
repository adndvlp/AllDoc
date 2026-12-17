# A · Proteger lo publicado

[Índice y regla de entrega](../contenido-sdd.md#2-cómo-implementar-una-sola-entrega-con-poco-contexto) · Solo lectura del catálogo. Sin cambios de interfaz ni migraciones.

## A1 · Saber qué se perdería antes de tocar el catálogo

**Entrada.** [catalog y getTopics](../../src/content/catalog.ts), [concepts](../../src/content/concepts.ts), [entries](../../src/content/search-index.ts), [ubicaciones SQL](../../src/content/sql/placements.ts) y [resolvePracticeEditorContext](../../src/practice/context.ts). La misma herramienta puede aparecer en dos áreas.

**Primera prueba.** En `tests/content-inventory.test.mjs` tomar una muestra con un concepto SQL en dos ubicaciones. Quitar una ruta y añadir otra distinta conservando el recuento. El comparador debe señalar la URL perdida. Repetir cambiando solo la clave del borrador y después agregando una ficha legítima. Verificar un diagnóstico para cada pérdida y ningún error por la adición.

**Implementación.** Crear `scripts/content/inventory.mjs` con funciones puras para extraer y comparar. Al ejecutarlo desde la raíz, imprimir un resumen y comparar con la referencia protegida. Con `--id <id>` imprimir solo esa ficha, incluso antes de la primera captura. Ejecutarlo sin compilar Docusaurus.

1. Recorrer conceptos canónicos una vez. Guardar por ID el área y tecnología de origen, grupo si existe, ruta canónica, ubicaciones con `docId` y ruta, perfil de práctica y `workspaceKey` o `null`. Resolver cada ubicación con las funciones actuales. Comprobar también la unicidad en búsqueda, los enlaces de menú y la existencia de cada MDX.
2. Ordenar por ID y ubicación, con comparación determinista. Excluir horas, rutas locales y banderas de vista previa. Capturar la referencia en configuración normal. Si hay vistas experimentales activas, impedir la captura y explicar cuáles desactivar.
3. Guardar una vez la referencia de identidades en `tests/fixtures/content/protegidos.json` mediante `--capture` explícito. Rechazar sobrescritura. El comparador comprueba que cada entrada protegida subsiste y permite nuevas entradas. Ni las pruebas ni la generación de contenido reescriben esa referencia. Para contenido añadido después, comparar también con el inventario anterior a cada migración.

**Datos para comprobar el extractor.** En `327e95d` había 4 áreas, 34 tecnologías canónicas, 6,848 fichas, 6,848 resultados de búsqueda, 7,001 rutas de fichas y 19 perfiles activos con la configuración normal. Son observaciones de partida. El catálogo puede crecer.

| Caso | Qué debe conservar |
| --- | --- |
| `analisis-de-datos/sql/select` | Dos rutas, un favorito y una clave compartida de práctica |
| `analisis-de-datos/sql/between` | El documento canónico termina en `between/definicion` y la URL termina en `between` |
| R desde Lenguajes | Enlace a la ficha de Análisis de datos, sin inventar una segunda página |
| pandas | `dataframe` usa `productos-basico@1` y `importar-datos/read-csv` usa `pandas-comercio@1`, con borradores diferentes |
| Excel, Power BI y Tableau | `rangos-y-seleccion` resuelve `excel-ironcalc`. Los dos ejemplos de barras carecen de sesión |

**Comprobación propuesta** desde la raíz, usando Node 22.18 o posterior. El comando `--capture` se ejecuta solo al crear la referencia de A1.

```sh
node --experimental-strip-types scripts/content/inventory.mjs --id analisis-de-datos/sql/between
node --experimental-strip-types scripts/content/inventory.mjs --capture
node --experimental-strip-types scripts/content/inventory.mjs
node --experimental-strip-types --test tests/content-inventory.test.mjs tests/catalog.test.ts tests/practice-context.test.ts
```

**Cierre.** Repetir el resumen deja el árbol intacto. La comparación detecta las mutaciones de la prueba e informa del campo, el valor anterior y el actual. En el registro de A1 incluir solo los totales y las diferencias relevantes. No publicar ni regenerar cursos.

## A2 · Permitir altas sin perder garantías

**Entrada.** A1 y [tests/catalog.test.ts](../../tests/catalog.test.ts). Localizar las expectativas de inventario en las pruebas de los cursos que se van a tocar, empezando por [Excel](../../tests/excel-curriculum.test.ts). Repetir por familia al incorporarla.

**Primera prueba.** Añadir en memoria una ficha válida y un área a la muestra. Deben aparecer en menú, búsqueda y paginación una sola vez. Retirar un ID protegido, duplicarlo o hacer que apunte a un grupo inexistente debe fallar.

**Cambio.** Separar recuentos históricos del contrato de extensión. Comparar IDs, orden y presencia de cada elemento con su fuente independiente. Mantener el orden relativo de los elementos históricos cuando se insertan nuevos. Preservar las comprobaciones de resultados concretos, fórmulas, descargas, alias, accesibilidad y calidad de búsqueda. Un recuento esperado calculado del mismo arreglo observado no aporta cobertura. Conservar recuentos de conjuntos cerrados como las filas de una semilla.

**Cierre.** Ejecutar las pruebas de A1, `tests/personal-library.test.ts` y los `*-curriculum.test.ts` afectados. Demostrar que el comparador detecta una sustitución aunque el total coincida. Dejar las pruebas específicas de otros lenguajes intactas hasta su entrega.
