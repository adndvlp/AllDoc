---
titulo: Resultados binarios
orden: 90
busqueda:
  - Resultados binarios
  - Recuperar un entero binario
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

`binary=True` en el cursor o execute solicita resultados en formato binario. La conversión final depende de los loaders disponibles.

## Ejemplo [1] · Recuperar un entero binario

```python
with conn.cursor(binary=True) as c:
    print(c.execute("SELECT 42::int").fetchone())
```

El formato del resultado es independiente del marcador %b.

### Resultado

`(42,)`; se convierte a int gracias al loader.

## Para recordar

El formato del resultado es independiente del marcador %b.
