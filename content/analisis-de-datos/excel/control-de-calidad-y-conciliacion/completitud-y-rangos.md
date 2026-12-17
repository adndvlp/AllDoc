---
titulo: Completitud y rangos
orden: 40
busqueda:
  - completeness
  - valid range
  - missing
plantilla: curso
---

## Explicación

Verifica campos obligatorios, límites numéricos y valores permitidos.

## Ejemplo [1] · Controlar países faltantes

```excel probar
=COUNTBLANK(tCustomers[country])
```

Distingue ausencia de valor de valor inválido.

### Resultado

1\.

## Para recordar

Distingue ausencia de valor de valor inválido.
