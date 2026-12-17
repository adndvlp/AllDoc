---
titulo: Fecha actual y zona horaria
orden: 70
busqueda:
  - hoy
  - ahora
  - UTC
  - actualización
plantilla: curso
---

## Explicación

`DateTime.LocalNow` depende del entorno; `DateTimeZone.FixedUtcNow` devuelve un instante UTC fijo durante la evaluación.

## Ejemplo [1] · Crear una fecha de referencia UTC

```powerquery
Date.From(DateTimeZone.FixedUtcNow())
```

Devuelve la fecha UTC del instante, no una fecha fija del dataset.

### Resultado

Fecha UTC del momento de evaluación.

## Para recordar

En servicios en línea la hora local puede ser UTC; define la zona requerida.

## Nota

Para pruebas reproducibles utiliza una fecha literal o parámetro.
