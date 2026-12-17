---
titulo: Funciones Table, Text, Number, Date
orden: 60
busqueda:
  - Table.SelectRows
  - Text.Trim
  - Number.Round
  - Date.Year
plantilla: curso
---

## Explicación

Las bibliotecas de M agrupan funciones según el tipo de valor.

## Ejemplo [1] · Obtener año y redondeo

```powerquery
[Nombre=Text.Trim(" Ana "), Anio=Date.Year(#date(2026,2,5)), Importe=Number.Round(12.344,2)]
```

### Resultado

Registro con Ana, 2026 y 12.34.

## Para recordar

Comprueba el tipo de entrada y de salida.
