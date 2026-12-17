---
titulo: weights
orden: 70
busqueda:
  - weights
  - Calcular satisfacción ponderada por pedidos
plantilla: curso
---

## Explicación

En funciones compatibles, `weights` pondera la media para que observaciones con distinto volumen tengan diferente influencia.

## Ejemplo [1] · Calcular satisfacción ponderada por pedidos

```python probar
sns.barplot(data=ventas, x="canal", y="satisfaccion", weights="pedidos", errorbar=None, color="steelblue")
```

Los registros con más pedidos tienen más peso.

### Resultado

Dos medias ponderadas, una por canal.

## Para recordar

En 0.13.2, la ponderación restringe el estimador a media y el intervalo a CI o None.
