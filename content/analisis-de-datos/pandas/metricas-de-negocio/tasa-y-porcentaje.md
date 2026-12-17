---
titulo: Tasa y porcentaje
orden: 20
busqueda:
  - tasa y porcentaje
  - calcular porcentaje completado
  - pandas métricas de negocio
plantilla: curso
---

## Explicación

Divide casos que cumplen una condición entre la población correspondiente.

## Ejemplo [1] · Calcular porcentaje completado

```python probar
round(pedidos['estado'].eq('completado').mean()*100,2)
```

La media de booleanos representa una proporción si no hay ausentes.

### Resultado · Ver resultado en pandas 2.2.3

```text
71.43
```

## Para recordar

La media de booleanos representa una proporción si no hay ausentes.
