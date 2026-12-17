---
titulo: Hechos, dimensiones y esquema estrella
orden: 30
busqueda:
  - Hechos
  - dimensiones y esquema estrella
  - enriquecer hechos con dimensión
  - etl y modelado
plantilla: curso
---

## Explicación

La tabla de hechos guarda eventos a una granularidad; las dimensiones añaden atributos descriptivos. SCD tipo 1 reemplaza atributos; tipo 2 conserva versiones con vigencia.

## Ejemplo [1] · Enriquecer hechos con dimensión

```python
orders.join(customers,"customer_id").select("order_id","country","amount").orderBy("order_id").show(2)
```

### Resultado

(101,MX,500),(102,MX,200).

## Para recordar

Declara qué representa cada fila antes de calcular métricas.
