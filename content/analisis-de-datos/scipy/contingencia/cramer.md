---
titulo: V de Cramér
orden: 60
busqueda:
  - association
  - cramer
  - v
plantilla: curso
---

## Explicación

Mide intensidad de asociación entre categorías a partir del chi-cuadrado normalizado.

## Ejemplo [1] · Medir asociación grupo-conversión

```python probar
print(round(stats.contingency.association(conversiones, method='cramer'), 4))
```

Se calcula sin interpretar causalidad.

### Resultado

```text
0.1155
```

## Para recordar

Va de 0 a 1; no indica dirección.
