---
titulo: Reconciliación
orden: 60
busqueda:
  - Reconciliación
  - detectar pedido con cliente inexistente
plantilla: curso
---

## Explicación

Compara claves y totales entre tablas para encontrar diferencias.

## Ejemplo [1] · Detectar pedido con cliente inexistente

```excel probar
=ISNA(MATCH(99,Clientes!A2:A6,0))
```

### Resultado

TRUE.

## Para recordar

No reemplaces ausencia por cero antes de diagnosticar.
