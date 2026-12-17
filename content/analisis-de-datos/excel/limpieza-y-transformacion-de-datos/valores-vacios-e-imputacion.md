---
titulo: Valores vacíos e imputación
orden: 60
busqueda:
  - missing values
  - NA
  - rellenar
plantilla: curso
---

## Explicación

Los faltantes deben distinguirse de ceros y completarse solo con una regla justificada.

## Ejemplo [1] · Etiquetar país faltante

```excel probar
=IF(Customers!C5="","Unknown",Customers!C5)
```

No imputes un país desconocido como país real.

### Resultado

Unknown.

## Para recordar

No imputes un país desconocido como país real.
