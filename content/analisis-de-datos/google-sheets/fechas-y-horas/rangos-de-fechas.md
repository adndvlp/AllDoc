---
titulo: Rangos de fechas
orden: 120
busqueda:
  - Rangos de fechas
  - sumar septiembre completado
plantilla: curso
---

## Explicación

Usa inicio incluido y fin excluido para cubrir periodos completos, incluso horas.

## Ejemplo [1] · Sumar septiembre completado

```excel probar
=SUMIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!B2:B9,">="&DATE(2026,9,1),Ventas!B2:B9,"<"&DATE(2026,10,1))
```

### Resultado

900\.

## Para recordar

Evita comparar solo MONTH si hay varios años.
