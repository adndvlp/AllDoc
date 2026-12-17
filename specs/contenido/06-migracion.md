# F · Cambiar de fuente sin perder cursos

[Índice](../contenido-sdd.md) · Primera tecnología propuesta, Excel, después de D4 y E4 de IronCalc. El mismo procedimiento se repite por tecnología. La mejora pedagógica extensa se realiza en cambios separados de la conversión mecánica.

## F1 · Ensayar un grupo sin activarlo

**Prueba inicial.** Convertir `libro-hojas-y-celdas` de [Excel](../../content/analisis-de-datos/excel/libro-hojas-y-celdas) en una carpeta temporal. Volver a leerla con B. Cambiar un ID de ejemplo, perder una fórmula o quitar el apoyo visual de D3 debe producir tres diferencias localizadas por ficha.

**Cambio.** Añadir `scripts/content/migrate.mjs`. Interfaz propuesta para el ensayo desde la raíz.

```sh
node --experimental-strip-types scripts/content/migrate.mjs --tool excel --group libro-hojas-y-celdas --dry-run
```

- Tomar como entradas el Markdown original, el analizador histórico y las asociaciones de rutas y práctica. Generar los archivos de autor en `tmp/content-migration/excel/`. Leer la salida con el lector normal, nunca con el conversor que la escribió.
- Comparar dos representaciones normalizadas. Incluir IDs, títulos, grupos, orden, palabras de búsqueda, descripciones, enlaces, bloques, código exacto, pasos, resultados, recordatorios, notas, descargas y acciones. Normalizar únicamente diferencias de representación conocidas, como CRLF en texto. Mantener espacios significativos en código y salida.
- Guardar excepciones de identidad histórica en un adaptador de compatibilidad con mapa por ID. Preservar los identificadores de ejemplos, aunque la regla de derivación v1 produzca otros. No exigir estos campos a un autor nuevo.
- Si una variante, recurso o acción aún carece de representación, emitir archivo, ficha y propiedad pendiente. Conservar el curso actual y añadir primero una extensión reutilizable con prueba propia. Prohibir que el conversor descarte información para conseguir paridad.

**Cierre.** `node --experimental-strip-types --test tests/content-migration.test.mjs`. El ensayo informa de diferencias por campo y deja intactos `docs/`, `src/` y `static/`. El modelo recibe un resumen y el primer caso pendiente.

## F2 · Preparar el curso completo y comprobar sus dependencias

**Prueba inicial.** Retirar una hoja del libro o asociar dos fuentes a la misma tecnología de prueba. La validación debe rechazar ambas situaciones antes de publicar.

**Cambio.** Repetir F1 para todos los grupos de una tecnología con `--tool excel --dry-run`, resolviendo una familia de diferencias por vez. Separar también sus datos compartidos, preparación y fuentes. Conservarlos como recursos locales versionados de la tecnología y resolverlos mediante claves. El autor de una ficha corriente solo referencia una clave. Para Excel conservar el libro de seis hojas, los datos descargables, las fórmulas admitidas, los casos externos, la identidad de IronCalc y todos los accesos desde el menú.

Antes del cambio comparar sobre la misma revisión y con las mismas opciones de práctica los siguientes elementos.

| Superficie | Condición de paridad |
| --- | --- |
| Catálogo | Mismos IDs, ubicaciones, títulos, orden relativo, contenedores y vecinos. Un resultado de búsqueda por concepto |
| Documentos | Mismos slugs, alias, canónicas y `docId`. Conservar accesos directos por grupo existentes |
| Lectura | Mismos ejemplos, lenguajes, datos, resultados de referencia, notas, bloques y enlaces de preparación |
| Práctica | Mismo perfil, dataset y versión, clave de borrador, selección de ejemplo y restricciones por plataforma |
| Archivos | Comparar contenido y rutas de descargas. En ZIP comprobar nombres y bytes de cada entrada, evitando diferencias de fechas del contenedor |

**Cierre.** Ninguna pérdida ni diferencia sin explicar. Verificar una segunda generación idéntica. Registrar el inventario anterior a la activación además de las identidades protegidas de A1.

## F3 · Activar una tecnología y ensayar la vuelta atrás

**Prueba inicial.** En una copia temporal, generar una página histórica y una nueva con el mismo destino. La colisión debe fallar por defecto. Una transición declarada de esa tecnología puede transferir solo los archivos que coincidan con el inventario y las huellas comprobadas en F2.

**Secuencia.** Cada cambio de fuente debe quedar en una revisión aislada y reversible.

1. Abrir la versión anterior en navegador, guardar un favorito, un reciente y, si hay práctica, un borrador. Conservar el perfil del navegador y la URL de origen para la prueba posterior.
2. Incorporar las fuentes preparadas bajo `content/<area>/<tecnologia>/`. En el adaptador histórico designar esa tecnología como migrada, retirar su entrada antigua de la composición y mantener el lugar que ocupaba, incluidos los grupos contenedores. El registro de transición solo concierne a tecnologías históricas.
3. Transferir las salidas verificadas al generador nuevo en la misma operación. Redirigir el antiguo comando de preparación y su `--check` al nuevo flujo o sustituir sus invocaciones en pruebas y automatizaciones. La antigua fuente queda archivada para la reversión, fuera del descubrimiento activo. No mantener dos archivos editables para una misma ficha.
4. Ejecutar `content:validate`, `content:generate`, `content:check`, la comparación de F2, pruebas del curso y pruebas comunes. Compilar y volver a abrir la misma URL con el perfil de prueba. Comprobar favorito, reciente, código recuperado, apertura del ejemplo y navegación.
5. En la copia de ensayo volver a construir desde la revisión anterior. Repetir la comparación y la lectura del borrador en el mismo origen. Conservar el informe y los pasos de regreso. Ante pérdida, mantener en uso la versión anterior y corregir únicamente el conversor o adaptador afectado.

**Cierre.** Registrar en `F3-excel.md` la revisión anterior, diferencias aceptadas de presentación, comandos y resultado del recorrido de ida y vuelta. No mezclar en esa revisión una reescritura de las explicaciones ni una actualización de motor.

## F4 · Repetir por familias y retirar código redundante

| Orden sugerido tras Excel | Comprobación adicional antes de cambiar de fuente |
| --- | --- |
| Power BI y Tableau, uno por vez | Gráficas de D4, pasos, DAX, M, preparados y CSV descargables. Mantener el carácter externo de la práctica |
| Google Sheets y herramientas de lectura | Libro propio, ayudas y paquetes de datos de cada herramienta |
| pandas, bibliotecas Python y R | Respetar `pandas/dataframe`, paquetes, tablas, figuras y el acceso secundario de R |
| Lenguajes compilados | Archivos múltiples, diagnósticos, entrada, salidas, recetas y decisiones de disponibilidad por ejemplo. Probar cada lenguaje por separado |
| SQL como caso especial | [Contrato SQL](../sql-sdd.md), seis dialectos, ubicaciones, consultas, resultados SQLite generados sobre la misma semilla y borrador compartido |

Convertir SQL solo cuando haya módulos capaces de preservar esas particularidades y añadir una ficha desde Markdown. Mantener su adaptador mientras tanto. El resto del catálogo puede avanzar independientemente. Antes de retirar un script comprobar con el grafo sus consumidores y revisar los nombres de comando en `package.json` y los flujos de integración.

**Cierre por familia.** Ejecutar `npm test`, `npm run typecheck`, `npm run typecheck:tests`, `npm run content:check` y `npm run build` en un entorno con los recursos necesarios. Aplicar las pruebas de navegador del curso según [la configuración de publicación](../../.github/workflows/deploy.yml), sin desplegar. Medir que la portada sigue sin descargar cuerpos, libros o motores y que se carga solo el grupo necesario. Comparar con la revisión anterior en iguales condiciones. Revisar las comprobaciones de [rendimiento](../../benchmarks/README.md) si cambia el empaquetado.

**Cierre global.** Repetir la prueba final del [SDD](../contenido-sdd.md#4-prueba-final-de-la-arquitectura) desde una instalación limpia. Actualizar la guía de autoría y dejar visible qué cursos conservan adaptadores. Marcar pendientes las familias sin paridad o sin evidencia. Cada explicación que todavía resulte difícil pasa a revisión editorial independiente.
