---
titulo: Afinidad de tipos
orden: 20
busqueda:
  - type affinity
  - INTEGER TEXT REAL NUMERIC BLOB
plantilla: curso
---

## Explicación

El tipo declarado orienta conversiones pero no impone siempre una clase de almacenamiento.

## Ejemplo [1] · Observar la afinidad INTEGER

```python probar
con.execute("CREATE TABLE prueba(valor INTEGER)")
con.executemany("INSERT INTO prueba VALUES (?)", [("123",), ("abc",)])
print(con.execute("SELECT valor, typeof(valor) FROM prueba ORDER BY rowid").fetchall())
```

El texto numérico se convierte; el otro permanece.

### Resultado

`[(123, 'integer'), ('abc', 'text')]`.

## Para recordar

El tipo real puede diferir del declarado.
