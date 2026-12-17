---
titulo: Template strings (t-strings)
orden: 100
busqueda:
  - Template strings (t-strings)
  - Vincular un ID mediante plantilla
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

Desde Psycopg 3.3 y Python 3.14, un literal `t"..."` puede expresar consultas parametrizadas sin usar una tupla explícita.

## Ejemplo [1] · Vincular un ID mediante plantilla

```python
cliente_id = 1
cur.execute(t"SELECT nombre FROM clientes WHERE id = {cliente_id}")
print(cur.fetchone())
```

Una t-string no es una f-string: conserva las interpolaciones para el adaptador.

### Resultado

`('Ana',)`.

## Para recordar

Una t-string no es una f-string: conserva las interpolaciones para el adaptador.

## Nota

Requiere Python 3.14+; en versiones anteriores usar `%s`.
