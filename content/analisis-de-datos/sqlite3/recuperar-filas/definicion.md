---
titulo: Recuperar filas
orden: 10
busqueda:
  - fetch
  - leer SELECT
  - resultados
plantilla: curso
---

## Explicación

Un cursor conserva la posición de lectura de su resultado; los métodos fetch consumen filas.

## Ejemplo [1] · Leer una consulta

```python probar
cur = con.execute("SELECT id, nombre FROM clientes ORDER BY id")
print(cur.fetchall())
```

Cada tupla representa una fila.

### Resultado

`[(1, 'Ana'), (2, 'Luis'), (3, 'Marta'), (4, 'Diego')]`.

## Para recordar

Ejecutar no es lo mismo que recuperar filas.
