---
titulo: Condicionales
orden: 10
busqueda:
  - condicionales
  - qué es condicionales
  - cómo usar condicionales en pandas
plantilla: curso
---

## Explicación

Las máscaras y funciones condicionales crean valores según reglas de negocio.

## Ejemplo [1] · Clasificar pedidos altos y bajos

```python probar
pedidos.assign(segmento=np.where(pedidos['monto']>=200,'alto','bajo'))[['pedido_id','segmento']]
```

Es NumPy; devuelve un arreglo por posición.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id segmento
0        101     bajo
1        102     alto
2        103     bajo
3        104     alto
4        105     bajo
5        106     alto
6        107     bajo
```

## Para recordar

Define condiciones y qué ocurre cuando ninguna se cumple.
