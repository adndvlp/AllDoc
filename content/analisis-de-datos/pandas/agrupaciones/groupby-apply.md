---
titulo: groupby.apply
orden: 100
busqueda:
  - groupby.apply
  - calcular amplitud de montos por cliente
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Ejecuta una función sobre cada grupo cuando agg o transform no expresan fácilmente el cálculo.

## Ejemplo [1] · Calcular amplitud de montos por cliente

```python probar
pedidos.groupby('cliente_id')['monto'].apply(lambda s: s.max()-s.min())
```

La salida puede cambiar de forma según la función.

### Resultado · Ver resultado en pandas 2.2.3

```text
cliente_id
1     50
2    150
3    100
```

## Para recordar

La salida puede cambiar de forma según la función.

## Nota

En pandas 2.2 se desaconseja incluir las columnas de agrupación dentro de DataFrameGroupBy.apply; selecciona las columnas necesarias o usa include_groups=False donde corresponda.
