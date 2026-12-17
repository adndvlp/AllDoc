---
titulo: DISTINCTCOUNT y COUNTROWS
orden: 50
busqueda:
  - clientes únicos
  - count rows
plantilla: curso
---

## Explicación

DISTINCTCOUNT cuenta valores diferentes; COUNTROWS cuenta filas de una tabla.

## Ejemplo [1] · Contar pedidos y clientes

```dax
Pedidos := COUNTROWS(tSales)
Clientes := DISTINCTCOUNT(tSales[customer_id])
```

DISTINCTCOUNT incluye BLANK si existe; exclúyelo si la definición lo exige. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

8 pedidos y 4 clientes sin filtros. Crea cada medida por separado.

## Para recordar

DISTINCTCOUNT incluye BLANK si existe; exclúyelo si la definición lo exige.
