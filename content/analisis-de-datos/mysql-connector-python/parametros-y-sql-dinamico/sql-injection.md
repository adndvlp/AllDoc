---
titulo: SQL injection
orden: 90
busqueda:
  - inyección SQL
  - seguridad
  - escape
plantilla: curso
---

## Explicación

Un texto de usuario puede alterar una consulta concatenada; parametrizar evita que se interprete como código.

## Ejemplo [1] · Tratar un texto con comillas como dato

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    texto = "Ana' OR 1=1 -- "
    cur.execute("SELECT name FROM customers WHERE name=%s", (texto,))
    print(cur.fetchall())
```

### Resultado

[]: no coincide ningún nombre.

## Para recordar

Nunca fabriques manualmente las comillas de los valores.
