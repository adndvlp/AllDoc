---
titulo: Formatear fechas
orden: 60
busqueda:
  - DATE_FORMAT
  - YYYY-MM
  - nombre del mes
plantilla: curso
---

## Explicación

`Date.ToText` devuelve texto; se puede indicar formato y cultura.

## Ejemplo [1] · Crear etiqueta año-mes

```powerquery
Date.ToText(#date(2026,2,3), [Format="yyyy-MM", Culture="es-MX"])
```

El resultado es texto, adecuado para una etiqueta.

### Resultado

"2026-02".

## Para recordar

Formatear no equivale a conservar una fecha como tipo date.
