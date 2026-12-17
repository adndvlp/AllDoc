---
titulo: JSON y texto
orden: 30
busqueda:
  - JSON y texto
  - leer eventos json
  - lectura de datos
plantilla: curso
---

## Explicación

`json()` interpreta JSON por línea por defecto; `text()` devuelve una columna value por línea.

## Ejemplo [1] · Leer eventos JSON

```python
spark.read.json(str(base / "sample.json")).select("id", "amount").show()
```

### Resultado

(1,100), (2,200).

## Para recordar

Para JSON multilínea, activa multiLine cuando corresponda.
