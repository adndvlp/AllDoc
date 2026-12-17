---
titulo: Parámetros categóricos
orden: 10
busqueda:
  - Parámetros categóricos
  - Separar canales por región
plantilla: curso
---

## Explicación

Las funciones categóricas permiten controlar el orden, la separación y la representación de los grupos.

## Ejemplo [1] · Separar canales por región

```python probar
sns.boxplot(data=ventas, x="region", y="ingresos", hue="canal", dodge=True)
```

Los grupos de hue se colocan lado a lado.

### Resultado

Dos cajas por región.

## Para recordar

Los parámetros disponibles dependen de la función concreta.
