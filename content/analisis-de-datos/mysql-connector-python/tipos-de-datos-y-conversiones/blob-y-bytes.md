---
titulo: BLOB y bytes
orden: 50
busqueda:
  - blob
  - bytes
  - bytearray
plantilla: curso
---

## Explicación

Los tipos binarios se recuperan como datos binarios, no necesariamente texto.

## Ejemplo [1] · Comprobar contenido binario

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_blob (v BLOB)")
    cur.execute("INSERT INTO lab_blob VALUES (%s)", (b"ABC",))
    cur.execute("SELECT v FROM lab_blob")
    print(bytes(cur.fetchone()[0]))
```

### Resultado

b'ABC'.

## Para recordar

No decodifiques bytes sin conocer su formato.
