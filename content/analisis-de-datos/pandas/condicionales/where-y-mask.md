---
titulo: where y mask
orden: 40
busqueda:
  - where y mask
  - poner a cero los importes cancelados
  - pandas condicionales
plantilla: curso
---

## Explicación

where conserva valores donde la condición es verdadera; mask los reemplaza donde es verdadera.

## Ejemplo [1] · Poner a cero los importes cancelados

```python probar
pedidos['monto'].where(pedidos['estado']=='completado',0)
```

where y mask son operaciones inversas para una misma condición.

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

where y mask son operaciones inversas para una misma condición.
