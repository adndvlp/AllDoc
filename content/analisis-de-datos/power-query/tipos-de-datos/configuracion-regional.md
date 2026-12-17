---
titulo: Configuración regional
orden: 60
busqueda:
  - Using Locale
  - es-ES
  - en-US
plantilla: curso
---

## Explicación

La cultura indica cómo interpretar separadores decimales, fechas y otros formatos regionales.

## Ejemplo [1] · Convertir importe y fecha españoles

```powerquery
Table.TransformColumnTypes(Importacion, {{"importe", type number}, {"fecha", type date}}, "es-ES")
```

En interfaz: Cambiar tipo > Usar configuración regional.

### Resultado

Importe 1234.5, Error, 25; fechas 31/01, 01/02 y 02/02 de 2026.

## Para recordar

No interpretes 1.234,50 como si usara formato estadounidense.

## Nota

El error N/D se trata en el grupo Errores.
