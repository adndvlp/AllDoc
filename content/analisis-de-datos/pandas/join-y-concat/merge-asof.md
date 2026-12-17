---
titulo: merge_asof
orden: 60
busqueda:
  - merge_asof
  - asignar el precio vigente a una venta
  - pandas join y concat
plantilla: curso
---

## Explicación

Une cada fila con la clave temporal más cercana según una dirección y tolerancia.

## Ejemplo [1] · Asignar el precio vigente a una venta

```python probar
a = pd.DataFrame({'dia':[2,4],'venta':[100,200]})
b = pd.DataFrame({'dia':[1,3],'tarifa':[10,12]})
pd.merge_asof(a,b,on='dia',direction='backward')
```

Las claves de unión deben estar ordenadas.

### Resultado · Ver resultado en pandas 2.2.3

```text
   dia  venta  tarifa
0    2    100      10
1    4    200      12
```

## Para recordar

Las claves de unión deben estar ordenadas.
