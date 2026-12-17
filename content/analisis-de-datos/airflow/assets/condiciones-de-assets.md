---
titulo: Condiciones de assets
orden: 30
busqueda:
  - Condiciones de assets
  - Assets y dependencias entre DAGs
  - Esperar dos fuentes
plantilla: curso
---

## Explicación

Un calendario puede exigir actualizaciones de varios assets mediante AND o aceptar cualquiera mediante OR.

## Ejemplo [1] · Esperar dos fuentes

```python
# Nivel superior, antes del with:
# a = Asset("alldoc://ventas/mx")
# b = Asset("alldoc://ventas/es")
# schedule=(a & b) en el consumidor
EmptyOperator(task_id="combinar")
```

Crea productores independientes con outlets para cada asset. Con a | b basta cualquiera.

### Resultado

El consumidor queda elegible cuando ambas fuentes tienen eventos requeridos.

## Para recordar

Un evento de asset no garantiza por sí mismo la calidad del dato.
