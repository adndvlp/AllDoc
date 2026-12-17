---
titulo: text_factory
orden: 60
busqueda:
  - text_factory
  - bytes
  - codificación
plantilla: curso
---

## Explicación

Define cómo convertir los valores TEXT; por defecto es str.

## Ejemplo [1] · Recuperar texto como bytes

```python probar
con.text_factory = bytes
print(con.execute("SELECT nombre FROM clientes WHERE id = 1").fetchone())
```

bytes evita la decodificación habitual a str.

### Resultado

`(b'Ana',)`.

## Para recordar

Afecta TEXT, no BLOB.
