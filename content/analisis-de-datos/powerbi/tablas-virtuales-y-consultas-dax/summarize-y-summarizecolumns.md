---
titulo: SUMMARIZE y SUMMARIZECOLUMNS
orden: 20
busqueda:
  - summarize
  - summarizecolumns
  - group by DAX
plantilla: curso
---

## Explicación

Agrupan filas por columnas; SUMMARIZECOLUMNS se usa a menudo para consultas y resúmenes con medidas.

## Ejemplo [1] · Resumir ventas por país

```dax
EVALUATE
SUMMARIZECOLUMNS(Clientes[Pais], "Ventas", [Ventas])
ORDER BY [Ventas] DESC
```

### Resultado

Mexico 820; Espana 280; se omite grupo con todas las expresiones en blanco.

## Para recordar

Comprueba el grano y contexto de filtros.
