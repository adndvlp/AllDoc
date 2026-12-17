---
titulo: FILTER con varias condiciones
orden: 50
busqueda:
  - filter and or
  - condiciones múltiples
plantilla: curso
---

## Explicación

Combina máscaras booleanas: multiplicación para AND, suma mayor que cero para OR.

## Ejemplo [1] · Completados de importe alto

```excel probar
=FILTER(tSales[order_id],(tSales[status]="completed")*(tSales[amount]>=300),"Sin pedidos")
```

Las condiciones deben estar entre paréntesis.

### Resultado

102 y 104.

## Para recordar

Las condiciones deben estar entre paréntesis.
