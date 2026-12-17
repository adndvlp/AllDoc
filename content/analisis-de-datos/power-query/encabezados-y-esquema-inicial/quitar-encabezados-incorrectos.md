---
titulo: Quitar encabezados incorrectos
orden: 20
busqueda:
  - Demote Headers
  - Table.DemoteHeaders
plantilla: curso
---

## Explicación

La degradación vuelve a colocar los nombres de columnas como primera fila de datos.

## Ejemplo [1] · Recuperar la fila de títulos

```powerquery
Table.DemoteHeaders(#table({"id","importe"}, {{1,100}}))
```

La tabla recibe nombres genéricos.

### Resultado

Column1 y Column2, filas (id,importe) y (1,100).

## Para recordar

Úsalo si la primera promoción fue incorrecta o necesitas reorganizar el encabezado.
