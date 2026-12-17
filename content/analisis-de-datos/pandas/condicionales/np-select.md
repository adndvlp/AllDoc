---
titulo: np.select
orden: 30
busqueda:
  - np.select
  - crear tres segmentos de importe
  - pandas condicionales
plantilla: curso
---

## Explicación

Evalúa varias condiciones en orden y utiliza la primera verdadera.

## Ejemplo [1] · Crear tres segmentos de importe

```python probar
condiciones = [pedidos['monto']>=200,pedidos['monto']>=100]
pedidos.assign(segmento=np.select(condiciones,['alto','medio'],default='bajo'))[['pedido_id','segmento']]
```

Coloca los umbrales más restrictivos primero.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id segmento
0        101    medio
1        102     alto
2        103    medio
3        104     alto
4        105     bajo
5        106     alto
6        107    medio
```

## Para recordar

Coloca los umbrales más restrictivos primero.
