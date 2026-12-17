---
titulo: Tipos de datos
orden: 10
busqueda:
  - tipos
  - ABC 123
  - type
  - cambio de tipo
plantilla: curso
---

## Explicación

Los tipos determinan qué operaciones y comparaciones se pueden aplicar. Power Query puede inferirlos, pero conviene revisarlos.

## Ejemplo [1] · Convertir identificadores de texto a enteros

```powerquery
Table.TransformColumnTypes(Importacion, {{"id", Int64.Type}})
```

En interfaz: icono de tipo en el encabezado > Número entero.

### Resultado

id=1,2,3 como enteros; importe y fecha siguen siendo texto.

## Para recordar

Asigna el tipo según el significado del dato, no solo su aspecto.
