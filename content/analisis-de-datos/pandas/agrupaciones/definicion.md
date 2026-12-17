---
titulo: Agrupaciones
orden: 10
busqueda:
  - agrupaciones
  - qué es agrupaciones
  - cómo usar agrupaciones en pandas
plantilla: curso
---

## Explicación

groupby divide filas por claves y permite calcular métricas para cada grupo.

## Ejemplo [1] · Sumar montos por cliente y estado

```python probar
pedidos.groupby(['cliente_id','estado'])['monto'].sum().reset_index(name='total')
```

Cada combinación de claves forma un grupo.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id      estado  total
0           1   cancelado    150
1           1  completado    250
2           2   cancelado     50
3           2  completado    200
4           3  completado    500
```

## Para recordar

Equivale conceptualmente a GROUP BY de SQL para agregaciones.
