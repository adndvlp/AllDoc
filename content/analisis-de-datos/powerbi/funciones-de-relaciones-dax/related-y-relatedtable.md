---
titulo: RELATED y RELATEDTABLE
orden: 20
busqueda:
  - related
  - relatedtable
  - lookup
plantilla: curso
---

## Explicación

RELATED recupera un valor del lado uno en contexto de fila; RELATEDTABLE devuelve las filas relacionadas de otra tabla.

## Ejemplo [1] · Contar pedidos de cada cliente

```dax
Número pedidos columna = COUNTROWS(RELATEDTABLE(Pedidos))
```

### Resultado

Ana 3, Luis 2, Marta 3, Diego BLANK.

## Para recordar

Una dimensión puede relacionarse con muchos hechos.

## Nota

Nueva columna de Clientes.
