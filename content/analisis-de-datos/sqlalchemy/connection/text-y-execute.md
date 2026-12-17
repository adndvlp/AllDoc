---
titulo: text() y execute()
orden: 30
busqueda:
  - text() y execute()
  - Leer nombres con SQL escrito a mano
plantilla: curso
---

## Explicación

text() convierte una cadena SQL en una sentencia ejecutable de SQLAlchemy.

## Ejemplo [1] · Leer nombres con SQL escrito a mano

```python probar
ver(text("SELECT nombre FROM clientes ORDER BY id"))
```

execute() no recibe directamente una cadena SQL en 2.0.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Luis',), ('Marta',), ('Noa',), ('Eva',)]
```

## Para recordar

execute() no recibe directamente una cadena SQL en 2.0.
