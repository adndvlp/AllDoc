---
titulo: None y NULL
orden: 40
busqueda:
  - None
  - "NULL"
  - valor ausente
plantilla: curso
---

## Explicación

None se vincula como NULL; para buscar valores ausentes usa IS NULL.

## Ejemplo [1] · Buscar país ausente

```python probar
print(con.execute("SELECT nombre FROM clientes WHERE pais IS NULL").fetchall())
print(con.execute("SELECT nombre FROM clientes WHERE pais = ?", (None,)).fetchall())
```

La igualdad con NULL no devuelve verdadero.

### Resultado

`[('Diego',)]` y `[]`.

## Para recordar

NULL no se compara con =.
