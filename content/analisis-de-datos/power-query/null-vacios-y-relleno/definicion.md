---
titulo: NULL, vacíos y relleno
orden: 10
busqueda:
  - "null"
  - faltantes
  - IS NULL
  - blanco
plantilla: curso
---

## Explicación

`null` indica ausencia de valor. A diferencia de SQL, M permite comprobarlo mediante `= null` y `<> null`.

## Ejemplo [1] · Encontrar clientes sin país

```powerquery
Table.SelectRows(Clientes, each [pais] = null)
```

Se compara con el literal null, sin comillas.

### Resultado

Una fila: Diego, cliente 4.

## Para recordar

null, texto vacío y cero son valores diferentes.
