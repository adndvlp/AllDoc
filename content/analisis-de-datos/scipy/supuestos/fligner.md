---
titulo: Fligner-Killeen
orden: 80
busqueda:
  - fligner
  - dispersion
plantilla: curso
---

## Explicación

Contrasta igualdad de varianzas mediante rangos y es robusta frente a no normalidad.

## Ejemplo [1] · Contrastar dispersión entre canales

```python probar
r = stats.fligner(canal_a, canal_b)
print(round(r.pvalue, 4))
```

Se utiliza una transformación basada en rangos.

### Resultado

```text
0.4289
```

## Para recordar

Alternativa robusta para igualdad de escala.
