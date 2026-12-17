---
titulo: Filtros
orden: 10
busqueda:
  - filtros
  - qué es filtros
  - cómo usar filtros en pandas
plantilla: curso
---

## Explicación

Una máscara booleana selecciona filas que cumplen una condición.

## Ejemplo [1] · Seleccionar pedidos de más de 200

```python probar
pedidos.loc[pedidos['monto'] > 200, ['pedido_id','monto']]
```

En Python igualdad se escribe ==, no =.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
5        106    300
```

## Para recordar

La máscara tiene un True o False por fila.
