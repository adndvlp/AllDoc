---
titulo: RDD, transformations y actions
orden: 20
busqueda:
  - RDD
  - lazy evaluation
  - action
  - transformation
plantilla: curso
---

## Explicación

Un RDD es una abstracción distribuida de bajo nivel; los DataFrames permiten optimización basada en expresiones. Las transformaciones construyen un plan perezoso y las acciones lo ejecutan.

## Ejemplo [1] · Contar pedidos completados

```python
completos = spark.table('orders').filter(F.col('status') == 'completed')
print(completos.count())
```

### Resultado

6\.

## Para recordar

filter no ejecuta por sí solo; count sí.

## Nota

Las APIs RDD no están soportadas en todos los entornos, como Spark Connect/serverless; usa DataFrames cuando sea posible.
