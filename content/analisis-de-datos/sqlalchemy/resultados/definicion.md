---
titulo: Result, Row y recuperación
orden: 10
busqueda:
  - Definición
  - Leer una fila
plantilla: curso
---

## Explicación

execute() devuelve un Result que permite leer filas, columnas o valores escalares. Consume los datos mientras la conexión esté disponible.

## Ejemplo [1] · Leer una fila

```python probar
with engine.connect() as conn:
    row = conn.execute(select(clientes.c.id, clientes.c.nombre).order_by(clientes.c.id)).first()
    print(tuple(row))
```

Result es el cursor de resultados; Row representa una fila.

### Resultado · Ver resultado

(1, 'Ana')

## Para recordar

Result es el cursor de resultados; Row representa una fila.
