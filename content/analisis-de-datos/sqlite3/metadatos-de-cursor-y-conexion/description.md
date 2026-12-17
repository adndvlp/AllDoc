---
titulo: description
orden: 20
busqueda:
  - cursor.description
  - nombres de columnas
plantilla: curso
---

## Explicación

Es una secuencia de tuplas de siete elementos por columna; sqlite3 rellena el nombre y deja los otros campos en None.

## Ejemplo [1] · Construir un encabezado

```python probar
cur = con.execute("SELECT monto AS centavos FROM pedidos")
print(cur.description[0])
```

Respeta el alias devuelto por SQL.

### Resultado

`('centavos', None, None, None, None, None, None)`.

## Para recordar

El nombre está en la posición 0.
