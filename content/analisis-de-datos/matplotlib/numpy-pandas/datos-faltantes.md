---
titulo: NaN y datos enmascarados
orden: 60
busqueda:
  - NaN
  - masked array
  - valores faltantes
plantilla: curso
---

## Explicación

`NaN` y los valores enmascarados interrumpen líneas o excluyen marcadores en funciones compatibles.

## Ejemplo [1] · Mostrar una ausencia de información

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3,4],[120,np.nan,150,180],marker='o')
```

El segundo dato no se dibuja ni se conecta a través de la ausencia.

### Resultado

Un punto aislado en x=1 y un tramo entre x=3 y x=4.

## Ejemplo [2] · Ocultar observaciones por condición

```python probar
fig, ax = plt.subplots()
serie = np.ma.masked_where(ventas<150,ventas)
ax.plot(meses,serie,marker='o')
```

La máscara excluye los valores menores a 150.

### Resultado

Cuatro puntos visibles; la línea se interrumpe donde faltan datos.

## Para recordar

No reemplaces automáticamente un faltante por cero: significan cosas diferentes.
