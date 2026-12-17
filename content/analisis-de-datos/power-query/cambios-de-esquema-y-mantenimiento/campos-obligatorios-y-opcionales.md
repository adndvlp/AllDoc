---
titulo: Campos obligatorios y opcionales
orden: 20
busqueda:
  - columnas faltantes
  - MissingField
  - validación esquema
plantilla: curso
---

## Explicación

`Table.HasColumns` comprueba requisitos y `MissingField.UseNull` permite construir columnas opcionales ausentes.

## Ejemplo [1] · Validar antes de seleccionar

```powerquery
let T = #table({"id"},{{1}}) in if Table.HasColumns(T,{"id","importe"}) then T else error "Falta importe"
```

El importe es obligatorio en esta consulta.

### Resultado

Error con mensaje Falta importe.

## Para recordar

Falla explícitamente si falta una clave o medida imprescindible.
