---
titulo: freqItems y crosstab
orden: 40
busqueda:
  - freqItems y crosstab
  - contar cruces de cliente y estado
  - muestreo y estadisticas
plantilla: curso
---

## Explicación

freqItems busca elementos frecuentes y puede incluir falsos positivos; crosstab construye una tabla de contingencia de dos columnas.

## Ejemplo [1] · Contar cruces de cliente y estado

```python
orders.stat.crosstab("customer_id","status").orderBy("customer_id_status").show()
```

### Resultado

Columnas customer_id_status,cancelled,completed; filas (1,0,2),(2,1,1),(3,0,2).

## Para recordar

La cardinalidad de columnas puede hacer muy grande una tabla cruzada.
