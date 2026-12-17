---
titulo: Tamaño del efecto
orden: 90
busqueda:
  - cohen
  - d
  - diferencia
  - medias
  - efecto
plantilla: curso
---

## Explicación

Mide la magnitud de una diferencia; puede expresarse en unidades originales o en desviaciones estándar.

## Ejemplo [1] · Calcular diferencia y Cohen d agrupado

```python probar
a, b = canal_a, canal_b
sd = np.sqrt(((len(a)-1)*a.var(ddof=1)+(len(b)-1)*b.var(ddof=1))/(len(a)+len(b)-2))
print(round(b.mean()-a.mean(), 2), round((b.mean()-a.mean())/sd, 3))
```

Cohen d usa la desviación agrupada de los grupos independientes.

### Resultado

```text
15.12 1.065
```

## Para recordar

Significancia no equivale a magnitud relevante.

## Nota

Si las varianzas difieren mucho, considera otra medida de efecto.
