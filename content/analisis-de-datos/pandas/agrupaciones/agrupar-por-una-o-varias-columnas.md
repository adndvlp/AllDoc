---
titulo: Agrupar por una o varias columnas
orden: 20
busqueda:
  - agrupar por una o varias columnas
  - sumar montos por cliente y estado
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Una clave o lista de claves define los grupos de filas.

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

Cada combinación de claves forma un grupo.
