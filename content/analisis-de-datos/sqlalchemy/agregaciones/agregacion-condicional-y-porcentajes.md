---
titulo: Agregación condicional y porcentajes
orden: 60
busqueda:
  - Agregación condicional y porcentajes
  - Calcular porcentaje de completados
plantilla: curso
---

## Explicación

case() dentro de sum() permite contar condiciones; filter() agrega FILTER WHERE donde el motor lo admite.

## Ejemplo [1] · Calcular porcentaje de completados

```python probar
n=func.sum(case((pedidos.c.estado=="completed",1),else_=0))
valor(select(func.round(100.0*n/func.nullif(func.count(),0),2)).select_from(pedidos))
```

Mantén el denominador completo y evita dividir por cero.

### Resultado · Ver resultado

71.43

## Para recordar

Mantén el denominador completo y evita dividir por cero.
