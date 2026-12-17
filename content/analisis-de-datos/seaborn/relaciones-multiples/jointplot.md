---
titulo: jointplot
orden: 20
busqueda:
  - jointplot
  - Mostrar densidad conjunta
plantilla: curso
---

## Explicación

Combina un gráfico bivariado con gráficos marginales.

## Ejemplo [1] · Mostrar densidad conjunta

```python probar
sns.jointplot(data=ventas, x="inversion", y="ingresos", kind="kde", fill=True)
```

Se estima dónde se concentran ambos valores.

### Resultado

Contornos de densidad y curvas marginales.

## Para recordar

`kind` cambia el gráfico central y sus marginales según la opción.
