---
titulo: relplot
orden: 60
busqueda:
  - relplot
  - Separar regiones
plantilla: curso
---

## Explicación

Interfaz figure-level para dispersión y líneas con facetas.

## Ejemplo [1] · Separar regiones

```python probar
sns.relplot(data=ventas, x="fecha", y="ingresos", hue="canal", col="region", kind="line", errorbar=None)
```

Cada región tiene su propio panel.

### Resultado

Dos paneles con dos series cada uno.

## Para recordar

`kind="scatter"` o `kind="line"` elige el tipo.
