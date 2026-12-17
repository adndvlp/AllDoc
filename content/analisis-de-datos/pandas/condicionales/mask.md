---
titulo: mask
orden: 50
busqueda:
  - mask
  - sustituir montos cancelados por cero
  - pandas condicionales
plantilla: curso
---

## Explicación

Reemplaza valores donde la condición es verdadera.

## Ejemplo [1] · Sustituir montos cancelados por cero

```python probar
pedidos['monto'].mask(pedidos['estado']=='cancelado',0)
```

Es la inversa de where para una máscara booleana sin nulos.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    100
1    200
2      0
3    200
4      0
5    300
6    150
```

## Para recordar

Es la inversa de where para una máscara booleana sin nulos.
