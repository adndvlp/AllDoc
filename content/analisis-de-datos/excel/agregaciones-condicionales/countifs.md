---
titulo: COUNTIFS
orden: 50
busqueda:
  - CONTAR.SI.CONJUNTO
  - contar filtros
plantilla: curso
---

## Explicación

Cuenta filas que cumplen varios criterios.

## Ejemplo [1] · Contar completados Online

```excel probar
=COUNTIFS(tSales[status],"completed",tSales[channel],"Online")
```

Los criterios se combinan con AND.

### Resultado

4\.

## Para recordar

Los criterios se combinan con AND.
