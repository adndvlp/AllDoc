---
titulo: Columnas ausentes
orden: 60
busqueda:
  - MissingField
  - esquema
  - columna faltante
plantilla: curso
---

## Explicación

Las opciones `MissingField.UseNull` e `Ignore` permiten manejar campos que no existen en una tabla.

## Ejemplo [1] · Seleccionar un campo opcional

```powerquery
Table.SelectColumns(Pedidos, {"id", "cupon"}, MissingField.UseNull)
```

Se crea cupon con null porque no existe.

### Resultado

7 filas, id y cupon; todos los cupones son null.

## Para recordar

No ignores columnas obligatorias sin validar el origen.
