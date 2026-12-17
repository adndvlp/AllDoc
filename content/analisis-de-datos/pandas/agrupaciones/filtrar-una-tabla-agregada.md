---
titulo: Filtrar una tabla agregada
orden: 110
busqueda:
  - filtrar una tabla agregada
  - mostrar clientes con gasto total superior a 400
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Tras agg puedes seleccionar los grupos que cumplen una condición, como HAVING en SQL.

## Ejemplo [1] · Mostrar clientes con gasto total superior a 400

```python probar
t = pedidos.groupby('cliente_id',as_index=False)['monto'].sum()
t.loc[t['monto']>400]
```

Primero calcula la métrica; después filtra el resumen.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id  monto
2           3    500
```

## Para recordar

Primero calcula la métrica; después filtra el resumen.
