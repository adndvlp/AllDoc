---
titulo: crosstab
orden: 40
busqueda:
  - crosstab
  - contar pedidos por cliente y estado
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Construye una tabla de frecuencias entre variables.

## Ejemplo [1] · Contar pedidos por cliente y estado

```python probar
pd.crosstab(pedidos['cliente_id'],pedidos['estado'])
```

normalize permite convertir conteos en proporciones.

### Resultado · Ver resultado en pandas 2.2.3

```text
estado      cancelado  completado
cliente_id                       
1                   1           2
2                   1           1
3                   0           2
```

## Para recordar

normalize permite convertir conteos en proporciones.
