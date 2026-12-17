---
titulo: Múltiples criterios
orden: 50
busqueda:
  - XLOOKUP multiple criteria
plantilla: curso
---

## Explicación

Una matriz de condiciones permite exigir varias coincidencias simultáneas.

## Ejemplo [1] · Encontrar pedido C2 de P3

```excel
=XLOOKUP(1,(tSales[customer_id]="C2")*(tSales[product_id]="P3"),tSales[order_id],"No existe")
```

Multiplicar condiciones booleanas representa AND. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

105\.

## Para recordar

Multiplicar condiciones booleanas representa AND.
