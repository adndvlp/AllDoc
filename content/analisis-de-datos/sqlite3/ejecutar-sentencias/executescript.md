---
titulo: executescript()
orden: 40
busqueda:
  - executescript
  - script sql
  - varias sentencias
plantilla: curso
---

## Explicación

Ejecuta un texto que contiene varias sentencias SQL separadas por punto y coma.

## Ejemplo [1] · Crear una tabla y poblarla

```python probar
con.executescript("""
CREATE TABLE metas (monto INTEGER);
INSERT INTO metas VALUES (5000);
""")
print(con.execute("SELECT monto FROM metas").fetchone())
```

El script no garantiza atomicidad por sí solo; en modo legado puede confirmar antes una transacción pendiente.

### Resultado

`(5000,)`.

## Para recordar

No admite parámetros; usa solo SQL de confianza.
