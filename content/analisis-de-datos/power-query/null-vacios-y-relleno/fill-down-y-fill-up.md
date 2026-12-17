---
titulo: Fill Down y Fill Up
orden: 50
busqueda:
  - rellenar hacia abajo arriba
  - fill
plantilla: curso
---

## Explicación

`Table.FillDown` y `Table.FillUp` rellenan null con el valor no nulo anterior o siguiente.

## Ejemplo [1] · Completar etiquetas de región

```powerquery
Table.FillDown(#table({"region","importe"}, {{"Norte",100},{null,200},{"Sur",50},{null,80}}), {"region"})
```

Se propaga la región hacia las filas inferiores.

### Resultado

Norte,Norte,Sur,Sur con importes 100,200,50,80.

## Para recordar

Dependen del orden actual y rellenan null, no cualquier vacío.
