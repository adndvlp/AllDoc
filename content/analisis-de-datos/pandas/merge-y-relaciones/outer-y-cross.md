---
titulo: outer y cross
orden: 40
busqueda:
  - outer y cross
  - combinar todos los canales y países
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

outer conserva claves de ambos lados; cross genera todas las combinaciones sin clave.

## Ejemplo [1] · Combinar todos los canales y países

```python probar
pd.DataFrame({'canal':['web','tienda']}).merge(pd.DataFrame({'pais':['MX','ES']}),how='cross')
```

Un producto cartesiano multiplica el número de filas.

### Resultado · Ver resultado en pandas 2.2.3

```text
    canal pais
0     web   MX
1     web   ES
2  tienda   MX
3  tienda   ES
```

## Para recordar

Un producto cartesiano multiplica el número de filas.
