---
titulo: despine
orden: 50
busqueda:
  - despine
  - Simplificar un gráfico
plantilla: curso
---

## Explicación

Quita bordes de los ejes, por defecto superior y derecho.

## Ejemplo [1] · Simplificar un gráfico

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", errorbar=None, color="steelblue")
sns.despine()
```

Se reducen elementos decorativos.

### Resultado

Barras sin bordes superior y derecho.

## Para recordar

No elimina los datos ni modifica las escalas.
