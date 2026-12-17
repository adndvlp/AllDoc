---
titulo: None y NULL
orden: 40
busqueda:
  - None
  - "NULL"
  - IS NULL
  - <=>
plantilla: curso
---

## Explicación

None se transmite como SQL NULL; para buscar nulos se usa IS NULL o comparación null-safe.

## Ejemplo [1] · Buscar un país nulo

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers WHERE country <=> %s", (None,))
    print(cur.fetchone())
```

### Resultado

('Diego',).

## Para recordar

WHERE col = NULL no encuentra nulos.
