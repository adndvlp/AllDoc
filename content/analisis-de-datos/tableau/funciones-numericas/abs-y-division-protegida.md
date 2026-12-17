---
titulo: ABS y división protegida
orden: 30
busqueda:
  - valor absoluto
  - división por cero
  - ratio
plantilla: curso
---

## Explicación

ABS elimina el signo; una división debe tratar explícitamente un denominador cero.

## Ejemplo [1] · Calcular margen seguro

Crea un campo calculado con esta expresión y muéstralo en Text (Marks):

```text
IF SUM([Ventas])<>0 THEN SUM([Ventas]-[Costo])/SUM([Ventas]) END
```

### Resultado

0.365714...; si el denominador fuera cero, NULL.

## Para recordar

Devuelve NULL si la tasa no está definida.
