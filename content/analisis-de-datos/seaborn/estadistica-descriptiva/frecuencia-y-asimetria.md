---
titulo: Frecuencia y asimetría
orden: 60
busqueda:
  - Frecuencia y asimetría
  - Explorar una distribución asimétrica
plantilla: curso
---

## Explicación

La frecuencia describe cuántas observaciones hay; la asimetría describe el desequilibrio entre las colas de la distribución.

## Ejemplo [1] · Explorar una distribución asimétrica

```python probar
sns.histplot(data=simulacion, x="ingresos", bins=20, kde=True, color="steelblue")
```

Se usa una muestra lognormal simulada.

### Resultado

Distribución con cola a la derecha.

## Para recordar

Un histograma puede ocultar o exagerar asimetrías según sus intervalos.
