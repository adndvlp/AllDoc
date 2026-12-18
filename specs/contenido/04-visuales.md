# D · Enseñar con una hoja y una gráfica

[Índice](../contenido-sdd.md) · Depende de C4 · [Sintaxis de los dos bloques](formato-v1.md#partes-opcionales-que-puedes-copiar-dentro-de-un-ejemplo). Primero implementar cada vista con datos de prueba. Después publicar los tres ejemplos sin esperar a migrar miles de fichas.

## D1 · Una selección de celdas que se pueda leer sin editor

**Prueba inicial.** Procesar `Sales!I2:I9` en la ventana `H1:I9`. Exigir 8 celdas seleccionadas, encabezados H e I, filas 1 a 9 y la fila 1 sin selección. Un resultado de 7 detecta la exclusión de un extremo.

**Cambio.** Registrar `hoja` en los contratos de B2 y C3. En generación tomar `excel-ventas@1` de la misma fuente que [excelSheets](../../src/practice/adapters/excel/workbook.ts). Resolver la pestaña y recortar únicamente las celdas visibles. El bloque serializado incluye coordenadas, valores, selección y descripción. La vista recibe datos independientes de `usePractice`. No carga [ExcelWorkbook](../../src/components/ExcelWorkbook/index.tsx), el Worker, los borradores ni el libro completo.

- La hoja del piloto requiere `datos`, `pestana`, `mostrar`, `seleccionar` y `descripcion`. Usar referencias rectangulares A1 en mayúsculas. Comprobar los dos extremos dentro de la hoja y la selección contenida en la ventana. Rechazar fila cero, rango invertido, hoja ausente y fuente desconocida.
- Dibujar tabla semántica con encabezados de fila y columna, pestaña y campo de referencia rotulado «Cuadro de nombres». Indicar que es una vista de ejemplo. El contorno, el texto del rango y la descripción accesible acompañan el color. En móvil desplazar solo el contenedor de la hoja cuando haga falta.
- Los importes en orden de filas son `200, 300, 600, 300, 100, 200, 300, 100`. El cambio de selección en una muestra debe actualizar el recuento. El valor de I1 es `amount`.

**Cierre.** `node --experimental-strip-types --test tests/content-sheet.test.mjs tests/excel-curriculum.test.ts` y la prueba visual de la muestra en C4. Comprobar que leer la página funciona con el origen de práctica bloqueado.

## D2 · Un bloque de barras para varias herramientas

**Prueba inicial.** Renderizar el mismo conjunto de pares en dos tecnologías de prueba. Cambiar los valores sin cambiar los nombres. Comprobar que varían las longitudes, las etiquetas y la alternativa textual. Incluir el caso de todos los valores en cero.

**Cambio.** Registrar `grafica` con `tipo: barras`, `titulo` no vacío y `valores` como lista ordenada de pares `[etiqueta, numero]`. Admitir aquí números finitos no negativos y etiquetas únicas. Rechazar listas vacías, unidades no numéricas y tipos aún no registrados. Dibujar barras horizontales desde cero, con la misma escala y rótulos visibles. Si el máximo es cero todas miden cero. Conservar el orden de entrada. Usar HTML/CSS o SVG accesible y ofrecer una tabla equivalente sin lectura duplicada. No cargar un motor de BI.

**Cierre.** `node --experimental-strip-types --test tests/content-chart.test.mjs` y comprobación en navegador de dimensiones relativas, etiquetas largas y lectura sin color. Verificar que la vista desconoce el nombre de la herramienta.

## D3 · Publicar «Rangos y selección» en el flujo actual

**Prueba inicial.** Añadir a una copia del ejemplo de [Excel](../../content/analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion.md) la cerca `hoja` de la plantilla. La salida debe incluir el bloque estructurado. Conservar el ID del ejemplo, su condición externa y el texto de resultado. Un ejemplo sin bloque debe generar los mismos bytes que antes.

**Cambio.** Añadir un puente opcional en [course-notes.mjs](../../scripts/lib/course-notes.mjs). Antes de delegar en `parseExample`, extraer las cercas especiales de fin de ejemplo situadas justo antes del resultado. Usar el lector de B2 y quitar solo esos nodos de la entrada del analizador histórico. Preservar las cercas normales de código, pasos y fórmulas. Para validar errores conservar su línea de origen. Aplicar el puente únicamente en los generadores que lo habiliten.

El registro de datos de Excel recibe el libro que ya preparó el generador en esa ejecución. Evitar leer la salida desactualizada de una compilación anterior. Pasar los bloques opcionales a [ConceptNote](../../src/components/ConceptNote/index.tsx) y dibujarlos con el lector de C3 antes del resultado plegado. Retirar la frase genérica añadida automáticamente a este ejemplo cuando ya incluye instrucciones completas.

Tras la migración, editar [la ficha de Excel](../../content/analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion.md) y regenerar con `npm run content:generate`. El texto debe situar la pestaña Sales, explicar qué indican letra y número, identificar el cuadro de nombres y mostrar por qué la selección abarca ocho importes. Conservar la descarga y «Practicar Excel» sin lanzar el motor al leer.

**Cierre.** Ejecutar D1, `node scripts/prepare-excel-notes.mjs --check` y la prueba del piloto en navegador. Verificar que una fórmula ejecutable de otra ficha todavía abre el libro correcto.

## D4 · Publicar dos ejemplos con la misma vista

**Prueba inicial.** [parseExternalExample](../../scripts/lib/course-notes.mjs) puede interpretar una cerca sin extraer como código. Cubrir tanto pasos numerados de Power BI como prosa de Tableau. Fallar si se pierde una instrucción o se ofrece una ejecución inexistente.

**Cambio.** Aplicar el puente de D3 y editar un ejemplo por vez. Explicar qué campo identifica cada barra, qué campo mide su longitud y cómo leer la comparación. Conservar preparación, fórmulas, descargas y límites de ejecución de ambos laboratorios.

| Ficha y comando | Cálculo independiente usando los CSV de la fuente | Barras esperadas |
| --- | --- | --- |
| [Power BI · Visuales básicos](../../content/analisis-de-datos/powerbi/visuales-basicos/definicion.md) · `npm run prepare:powerbi` | Relacionar Productos y Pedidos por ProductoID. Para `Estado = completed` agrupar por Categoria y sumar Cantidad × Precio. Excluir la venta cancelada de 50. | Tecnologia 650, Muebles 450 |
| [Tableau · Gráficos básicos](../../content/analisis-de-datos/tableau/graficos-basicos/definicion.md) · `npm run prepare:tableau` | Sumar Ventas de las ocho líneas de `ventas.csv` por Region sin filtro. Incluir la línea cancelada. | Norte 700, Sur 1050 |

**Cierre.** La prueba compara cada bloque con el cálculo independiente, evitando copiar los valores del propio bloque como expectativa. Verificar que los ZIP no cambian y que ambos cursos usan la misma vista.

```sh
node --experimental-strip-types --test tests/content-chart.test.mjs tests/content-sheet.test.mjs tests/excel-curriculum.test.ts tests/powerbi-curriculum.test.ts tests/tableau-curriculum.test.ts
npx playwright test tests/ui/content-visuals.spec.ts --project=celular-pequeno --project=ipad --project=laptop
```

En los tres pilotos comprobar zoom de texto al 200 %, acentos, foco, desplazamiento local, navegación anterior y siguiente, y lectura sin descargas de motores. Las capturas complementan las aserciones.

## Revisión didáctica separada

Pedir a un lector principiante que explique qué incluye I2:I9, qué significa la barra más larga de cada gráfico y qué pasaría si se incluye la venta cancelada en Power BI. Anotar las dificultades sin atribuirlas automáticamente al componente. Si solo hubo pruebas técnicas, registrar la revisión con lectores como pendiente. La extensión de estos apoyos al resto del catálogo se rige por [G · Fichas para aprender desde cero](07-didactica.md).
