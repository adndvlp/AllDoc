---
titulo: NOT, OR y precedencia
orden: 50
busqueda:
  - NOT
  - OR y precedencia
  - seleccionar cancelados o pedidos menores a 200
  - filtros
plantilla: curso
---

## Explicación

`~` niega una expresión, `|` combina alternativas y `&` exige ambas; los paréntesis hacen explícita la precedencia.

## Ejemplo [1] · Seleccionar cancelados o pedidos menores a 200

```python
orders.where((F.col("status")=="cancelled") | (F.col("amount")<200)).select("order_id").orderBy("order_id").show()
```

### Resultado

104 y 105.

## Para recordar

Los nulos siguen la lógica de tres valores; negar una comparación no recupera automáticamente los nulos.
