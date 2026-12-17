---
titulo: Contrastar conversiones A/B
orden: 30
busqueda:
  - chi2
  - test
  - conversion
  - campañas
plantilla: curso
---

## Explicación

Una tabla 2x2 permite contrastar igualdad de proporciones de grupos independientes.

## Ejemplo [1] · Evaluar diferencia de conversiones

```python probar
r = stats.chi2_contingency(conversiones, correction=False)
print(round(r.pvalue, 4))
```

La prueba es bilateral; usa Fisher si los conteos son escasos.

### Resultado

```text
0.0209
```

## Para recordar

Cada participante debe pertenecer a una sola variante.
