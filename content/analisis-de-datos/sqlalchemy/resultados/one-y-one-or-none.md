---
titulo: one() y one_or_none()
orden: 50
busqueda:
  - one() y one_or_none()
  - Validar una búsqueda única
plantilla: curso
---

## Explicación

one() exige exactamente una fila; one_or_none() permite cero o una. Más de una provoca MultipleResultsFound.

## Ejemplo [1] · Validar una búsqueda única

```python probar
with engine.connect() as conn:
    print(conn.execute(select(clientes.c.nombre).where(clientes.c.id==1)).one())
    print(conn.execute(select(clientes.c.nombre).where(clientes.c.id==99)).one_or_none())
```

Usa one() cuando la unicidad sea un requisito.

### Resultado · Ver resultado

```text
('Ana',)
None
```

## Para recordar

Usa one() cuando la unicidad sea un requisito.
