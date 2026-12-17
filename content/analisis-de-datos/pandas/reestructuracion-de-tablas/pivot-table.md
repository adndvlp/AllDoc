---
titulo: pivot_table
orden: 30
busqueda:
  - pivot_table
  - calcular ventas por cliente y estado
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Construye una tabla dinámica agregando valores repetidos con aggfunc.

## Ejemplo [1] · Calcular ventas por cliente y estado

```python probar
pedidos.pivot_table(index='cliente_id',columns='estado',values='monto',aggfunc='sum',fill_value=0)
```

La agregación predeterminada es mean; especifica sum para ingresos.

### Resultado · Ver resultado en pandas 2.2.3

```text
estado      cancelado  completado
cliente_id                       
1                 150         250
2                  50         200
3                   0         500
```

## Para recordar

La agregación predeterminada es mean; especifica sum para ingresos.
