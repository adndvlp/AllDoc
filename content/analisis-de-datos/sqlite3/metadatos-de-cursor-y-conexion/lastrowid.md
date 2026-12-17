---
titulo: lastrowid
orden: 40
busqueda:
  - lastrowid
  - id generado
plantilla: curso
---

## Explicación

Retiene el ROWID de la última inserción exitosa mediante execute con INSERT o REPLACE.

## Ejemplo [1] · Recuperar el id automático

```python probar
cur = con.execute("INSERT INTO clientes(nombre) VALUES (?)", ("Elena",))
print(cur.lastrowid)
```

No se actualiza mediante executemany, executescript ni inserciones en tablas WITHOUT ROWID.

### Resultado

`5`.

## Para recordar

No es el número de filas insertadas.
