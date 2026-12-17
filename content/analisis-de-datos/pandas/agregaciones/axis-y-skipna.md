---
titulo: axis y skipna
orden: 70
busqueda:
  - axis y skipna
  - sumar ingresos de dos canales por día
  - pandas agregaciones
plantilla: curso
---

## Explicación

axis=0 calcula por columna; axis=1 por fila; skipna controla omisión de faltantes.

## Ejemplo [1] · Sumar ingresos de dos canales por día

```python probar
t = pd.DataFrame({'web':[100,200],'tienda':[50,np.nan]})
t.sum(axis=1).tolist()
```

El eje especifica qué dimensión se reduce.

### Resultado · Ver resultado en pandas 2.2.3

```text
[150.0, 200.0]
```

## Para recordar

El eje especifica qué dimensión se reduce.
