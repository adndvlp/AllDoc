---
titulo: CALCULATE con varias condiciones
orden: 20
busqueda:
  - calculate
  - múltiples filtros
plantilla: curso
---

## Explicación

Los argumentos de filtro se combinan para restringir el cálculo; un filtro sobre la misma columna puede reemplazar el previo.

## Ejemplo [1] · Ventas completadas de México

```dax
Ventas México = CALCULATE([Ventas], Clientes[Pais] = "Mexico")
```

### Resultado

820 sin filtros adicionales.

## Para recordar

Comprueba qué filtro modifica cada argumento.
