---
titulo: Ventanas
orden: 10
busqueda:
  - Ventanas
  - mostrar total global junto a cada pedido
  - ventanas
plantilla: curso
---

## Explicación

Una función de ventana calcula valores relacionados con otras filas sin reducirlas a una fila por grupo. `over()` recibe una especificación Window.

## Ejemplo [1] · Mostrar total global junto a cada pedido

```python
w = Window.partitionBy()
orders.select("order_id",F.sum("amount").over(w).alias("total")).orderBy("order_id").show(2)
```

### Resultado

(101,2600),(102,2600).

## Para recordar

groupBy reduce filas; Window las conserva.

## Nota

Una ventana global puede concentrar datos en una partición; evita en grandes volúmenes si no es necesaria.
