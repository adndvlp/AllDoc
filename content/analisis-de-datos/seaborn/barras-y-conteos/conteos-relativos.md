---
titulo: Conteos relativos
orden: 40
busqueda:
  - Conteos relativos
  - Medir la participación de canales
plantilla: curso
---

## Explicación

`stat="percent"` en countplot muestra porcentajes respecto al total representado.

## Ejemplo [1] · Medir la participación de canales

```python probar
sns.countplot(data=ventas, x="canal", stat="percent", color="steelblue")
```

Se normaliza el conteo total.

### Resultado

Dos barras de 50 %.

## Para recordar

No supone automáticamente un porcentaje dentro de cada categoría de X.
