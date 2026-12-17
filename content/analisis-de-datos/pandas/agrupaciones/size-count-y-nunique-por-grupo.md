---
titulo: size, count y nunique por grupo
orden: 40
busqueda:
  - size
  - count y nunique por grupo
  - contar canales por estado
  - pandas agrupaciones
plantilla: curso
---

## Explicación

size cuenta filas, count no nulos y nunique valores distintos.

## Ejemplo [1] · Contar canales por estado

```python probar
pedidos.groupby('estado').agg(filas=('canal','size'),canales_presentes=('canal','count'),canales_distintos=('canal','nunique'))
```

Elige el denominador correcto para la métrica.

### Resultado · Ver resultado en pandas 2.2.3

```text
            filas  canales_presentes  canales_distintos
estado                                                 
cancelado       2                  2                  2
completado      5                  4                  2
```

## Para recordar

Elige el denominador correcto para la métrica.
