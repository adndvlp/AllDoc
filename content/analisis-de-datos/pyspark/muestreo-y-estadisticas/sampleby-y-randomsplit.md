---
titulo: sampleBy y randomSplit
orden: 20
busqueda:
  - sampleBy y randomSplit
  - separar datos en dos partes
  - muestreo y estadisticas
plantilla: curso
---

## Explicación

sampleBy aplica fracciones por estrato; randomSplit divide aleatoriamente usando pesos normalizados.

## Ejemplo [1] · Separar datos en dos partes

```python
train,test = orders.randomSplit([0.8,0.2],seed=42)
print(train.count()+test.count())
```

### Resultado

6; los tamaños individuales no se garantizan.

## Para recordar

No uses un split aleatorio si introduce fuga temporal en un modelo.
