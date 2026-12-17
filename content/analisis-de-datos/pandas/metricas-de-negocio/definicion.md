---
titulo: Métricas de negocio
orden: 10
busqueda:
  - métricas de negocio
  - qué es métricas de negocio
  - cómo usar métricas de negocio en pandas
plantilla: curso
---

## Explicación

Combina filtros, agregaciones y relaciones para convertir preguntas de negocio en resultados verificables.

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

Define población, periodo, unidad de análisis y denominador.
