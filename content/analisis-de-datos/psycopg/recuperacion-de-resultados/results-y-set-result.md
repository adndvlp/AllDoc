---
titulo: results y set_result
orden: 100
busqueda:
  - results()
  - set_result()
  - varios SELECT
  - múltiples resultados
  - recuperar todos los RETURNING
plantilla: curso
---

## Explicación

`results()` recorre los conjuntos de resultados de una ejecución múltiple; `set_result(index)` selecciona uno mediante su posición, que empieza en cero.

## Ejemplo [1] · Recorrer todos los conjuntos

```python
cur.execute("SELECT 1; SELECT 2")
print([c.fetchone()[0] for c in cur.results()])
```

Cada iteración selecciona el siguiente conjunto.

### Resultado

`[1, 2]`.

## Ejemplo [2] · Elegir el segundo conjunto directamente

```python
cur.execute("SELECT 1; SELECT 2")
print(cur.set_result(1).fetchone())
```

El índice 1 selecciona el segundo resultado.

### Resultado

`(2,)`.

## Para recordar

Una consulta puede tener varios conjuntos, no solo varias filas.

## Nota

Ambas operaciones están disponibles desde Psycopg 3.3. En versiones anteriores, usar `nextset()`.
