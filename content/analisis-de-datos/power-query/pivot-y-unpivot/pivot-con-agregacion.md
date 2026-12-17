---
titulo: Pivot con agregación
orden: 30
busqueda:
  - Pivot Column
  - dinamizar con suma
plantilla: curso
---

## Explicación

`Table.Pivot` crea columnas a partir de atributos; una función de agregación resuelve varias filas para la misma celda.

## Ejemplo [1] · Mostrar presupuesto por categoría y mes

```powerquery
let L = Table.Unpivot(Presupuesto,{"Ene","Feb"},"mes","presupuesto") in Table.Pivot(L,{"Ene","Feb"},"mes","presupuesto",List.Sum)
```

La suma define qué hacer si hay más de un importe por celda.

### Resultado

Columnas categoria,Ene,Feb; Electrónica 400/500 y Hogar 200/300.

## Para recordar

Si hay valores repetidos por combinación, decide cómo agregarlos.
