> Las fichas se editan en [content/analisis-de-datos/power-query](../content/analisis-de-datos/power-query). Este archivo conserva los datos y las fuentes de la versión 1.

# Power Query

**Clave** `power-query`

**Área** Análisis de datos

**Resumen** Conecta, limpia, combina y transforma datos con operaciones reproducibles en Excel, Power BI y Power Query Online.

**Alcance** Preparación de datos para Data Analyst / Business Analyst Jr: editor visual, lenguaje M, conexiones, limpieza, transformación, integración, validación, automatización, rendimiento, actualización y publicación; incluye fundamentos de M avanzado e integración con APIs. No es un inventario de todas las funciones de la biblioteca M ni un temario de DAX.

**Entorno** Power BI Desktop en Windows como referencia visual; también Power Query de Excel para Windows y Microsoft 365 para Mac donde exista la función. Los conectores, algunos comandos y los destinos varían por producto, plataforma, licencia y versión. M se ejecuta en un motor Power Query, no en SQL Workbench ni en el editor SQLite de AllDoc. Las funciones M conservan sus nombres en inglés y distinguen mayúsculas de minúsculas. Los resultados de esta guía son esperados, no ejecutados en el motor M.

## Datos compartidos

**Preparación**

En Power BI Desktop: Inicio > Transformar datos > Nueva fuente > Consulta en blanco. En Excel, usa Datos > Obtener datos > Consulta en blanco cuando esté disponible. Abre el Editor avanzado, pega el bloque completo de cada consulta y renómbrala exactamente como se indica. Las consultas de ejemplo son independientes: no modifiques las bases. Crea una consulta en blanco por ejemplo, o duplica una base para practicar visualmente. Los fragmentos que son expresiones M completas se pueden pegar directamente en el Editor avanzado; si usas la barra de fórmulas, antepón `=`. Las consultas de archivos o servicios indican los requisitos aparte.

**Pedidos**

```powerquery
#table(
    type table [id=Int64.Type, cliente=Int64.Type, fecha=date, estado=text, importe=number, canal=nullable text],
    {
        {101, 1, #date(2026,1,5), "completado", 100, "Web"},
        {102, 1, #date(2026,1,20), "completado", 200, "Tienda"},
        {103, 2, #date(2026,1,20), "cancelado", 80, "Web"},
        {104, 2, #date(2026,2,3), "completado", 150, "Web"},
        {105, 3, #date(2026,2,3), "completado", 150, null},
        {106, 3, #date(2026,2,10), "pendiente", 50, "Tienda"},
        {107, 1, #date(2026,2,18), "completado", 300, "Web"}
    }
)
```

**Clientes**

```powerquery
#table(
    type table [cliente=Int64.Type, nombre=text, pais=nullable text, alta=date],
    {
        {1, "Ana", "México", #date(2025,12,20)},
        {2, "Luis", "México", #date(2026,1,1)},
        {3, "Marta", "España", #date(2026,1,15)},
        {4, "Diego", null, #date(2026,2,1)}
    }
)
```

**Leads**

```powerquery
#table(
    type table [id=Int64.Type, correo=nullable text, origen=text, fecha=date],
    {
        {1, " ANA@ejemplo.com ", "Ads", #date(2026,1,2)},
        {2, "ana@ejemplo.com", "Web", #date(2026,1,4)},
        {3, "luis@ejemplo.com", "Ads", #date(2026,1,5)},
        {4, "luis@ejemplo.com", "Web", #date(2026,1,6)},
        {5, null, "Web", #date(2026,1,7)},
        {6, "", "Ads", #date(2026,1,8)}
    }
)
```

**Presupuesto**

```powerquery
#table(type table [categoria=text, Ene=number, Feb=number],
    {{"Electrónica", 400, 500}, {"Hogar", 200, 300}})
```

**Importacion**

```powerquery
#table(type table [id=text, importe=text, fecha=text],
    {{"1", "1.234,50", "31/01/2026"}, {"2", "N/D", "01/02/2026"}, {"3", "25,00", "02/02/2026"}})
```

**Referencias de los datos**

- `Pedidos[cliente]` se relaciona con `Clientes[cliente]`: varios pedidos por cliente; Diego no tiene pedidos. `id` identifica cada pedido. `importe` es el valor individual, no necesariamente ingreso reconocido.
- Pedidos: 7 filas, 6 columnas; suma de importes 1030; 5 completados, suma 900; enero 380 y febrero 650 (todos los estados). Los importes completados por mes son 300 y 600. Los resultados con `Table.Group` o `Table.Distinct` se presentan como conjuntos de filas, sin prometer su orden; ordena explícitamente si lo necesitas.
- Clientes: 4 filas, 4 columnas; 3 registros con país no nulo (2 países distintos). Leads: 6 filas, con espacios, diferencias de caso, duplicados, `null` y texto vacío. Presupuesto: 2 filas, formato ancho. Importacion: 3 filas de texto con cultura `es-ES`, una conversión de importe inválida.
- Los ejemplos literales (`#table`, listas, registros, JSON de texto) no necesitan archivos externos. No se presume que este dataset ya exista en AllDoc.

## Fuentes

Referencias oficiales para consultar las funciones, los requisitos por producto y las reglas descritas. Los datos de práctica y las explicaciones de esta guía son propios; no proceden de un dataset oficial de Microsoft.

- [Documentación de Power Query](https://learn.microsoft.com/en-us/power-query/) — conceptos, productos y transformaciones.
- [Qué es Power Query](https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query) — preparación de datos y diferencias de destinos según producto.
- [Conectores disponibles](https://learn.microsoft.com/en-us/power-query/connectors/) — disponibilidad de conectores por producto.
- [Orígenes de datos según versión de Excel](https://support.microsoft.com/en-us/excel/power-query-data-sources-in-excel-versions) y [Power Query en Excel para Mac](https://support.microsoft.com/en-us/excel/import-and-shape-data-in-excel-for-mac-power-query) — diferencias entre plataformas, importación y actualización.
- [Transformar datos con la interfaz](https://learn.microsoft.com/en-us/power-query/power-query-ui) — editor, pasos y operaciones visuales.
- [Referencia de M](https://learn.microsoft.com/en-us/powerquery-m/) y [especificación del lenguaje](https://learn.microsoft.com/en-us/powerquery-m/power-query-m-language-specification) — valores, operadores, tipos, expresiones, funciones y evaluación.
- [Funciones de tabla](https://learn.microsoft.com/en-us/powerquery-m/table-functions) y [funciones de lista](https://learn.microsoft.com/en-us/powerquery-m/list-functions) — firmas y comportamiento de Table.* y List.*.
- [Control de errores de M](https://learn.microsoft.com/en-us/powerquery-m/m-spec-error-handling) — error, try, otherwise y registros de error.
- [Table.Distinct](https://learn.microsoft.com/en-us/powerquery-m/table-distinct) — ausencia de garantía sobre qué duplicado conserva el motor.
- [Agrupar filas](https://learn.microsoft.com/en-us/power-query/group-by) — agregaciones, varias claves y tablas anidadas.
- [Merge Queries](https://learn.microsoft.com/en-us/power-query/merge-queries-overview) y [Append Queries](https://learn.microsoft.com/en-us/power-query/append-queries) — uniones, claves y alineación por nombres de columnas.
- [Pivot](https://learn.microsoft.com/en-us/power-query/pivot-columns) y [Unpivot](https://learn.microsoft.com/en-us/power-query/unpivot-column) — transformación de formato ancho y largo.
- [Panel de consultas](https://learn.microsoft.com/en-us/power-query/queries-pane) — organización y operaciones sobre consultas.
- [Parámetros](https://learn.microsoft.com/en-us/power-query/power-query-query-parameters) y [funciones personalizadas](https://learn.microsoft.com/en-us/power-query/custom-function) — configuración e invocación reutilizable.
- [Combinar archivos](https://learn.microsoft.com/en-us/power-query/combine-files-overview) — archivo de ejemplo, consultas auxiliares y estructura común.
- [Web.Contents](https://learn.microsoft.com/es-es/powerquery-m/web-contents) y [conector Web](https://learn.microsoft.com/en-us/power-query/connectors/web/web) — opciones de petición, autenticación y requisitos del conector.
- [List.Generate](https://learn.microsoft.com/en-us/powerquery-m/list-generate) — generación por condición y avance, base de la paginación simulada.
- [Actualización de datos en Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data) y [actualización programada](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh) — modelos, gateway y actualización en servicio.
- [Buenas prácticas](https://learn.microsoft.com/en-us/power-query/best-practices) — perfilado, organización, tipos y reducción temprana de datos.
- [Query Folding](https://learn.microsoft.com/en-us/power-query/power-query-folding) y [Table.Buffer](https://learn.microsoft.com/en-us/powerquery-m/table-buffer) — delegación, evaluación y almacenamiento temporal en memoria.
- [Niveles de privacidad](https://learn.microsoft.com/en-us/power-query/privacy-levels) y [Data Privacy Firewall](https://learn.microsoft.com/en-us/power-query/data-privacy-firewall) — combinación de orígenes y aislamiento.
- [Query Diagnostics](https://learn.microsoft.com/en-us/power-query/query-diagnostics) — diagnóstico, duración y operaciones del origen.
- [Conector de dataflows](https://learn.microsoft.com/en-us/connectors/dataflows/) — consumo de resultados preparados en servicios compatibles.
