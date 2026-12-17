---
titulo: Corchetes dobles y dólar
orden: 40
busqueda:
  - "[["
  - $
  - acceder columna
  - lista
plantilla: curso
---

## Explicación

`[[ ]]` extrae un único componente; `$` accede por nombre; `[ ]` conserva una subestructura.

## Ejemplo [1] · Extraer una columna como vector

```r probar
pedidos[["monto"]]
```

`[[` extrae el contenido de la columna.

### Resultado

`c(100, 200, 300, 150, 50, 100)`.

## Para recordar

En una lista, `[1]` es lista y `[[1]]` es su contenido.
