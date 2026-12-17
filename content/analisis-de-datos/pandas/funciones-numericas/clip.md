---
titulo: clip
orden: 50
busqueda:
  - clip
  - limitar montos para un escenario
  - pandas funciones numéricas
plantilla: curso
---

## Explicación

Limita valores a un mínimo o máximo elegido.

## Ejemplo [1] · Limitar montos para un escenario

```python probar
pedidos['monto'].clip(lower=100,upper=200)
```

No borra filas; modifica extremos en el resultado.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    100
1    200
2    150
3    200
4    100
5    200
6    150
```

## Para recordar

No borra filas; modifica extremos en el resultado.
