---
titulo: Texto vacío y espacios
orden: 20
busqueda:
  - blank
  - empty string
  - espacios
  - nulos
plantilla: curso
---

## Explicación

`""` es una cadena de longitud cero; un texto con espacios no es vacío hasta limpiarlo.

## Ejemplo [1] · Contar leads sin correo útil

```powerquery
Table.RowCount(Table.SelectRows(Leads, each [correo] = null or Text.Trim([correo]) = ""))
```

Se detecta ausencia o texto vacío después de limpiar.

### Resultado

2, ids 5 y 6.

## Para recordar

Normaliza espacios antes de decidir qué falta.
