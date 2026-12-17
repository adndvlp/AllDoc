---
titulo: Connection y SQL textual
orden: 10
busqueda:
  - Definición
  - Ejecutar una consulta textual
plantilla: curso
---

## Explicación

Connection es una conexión prestada por el Engine que permite ejecutar sentencias y controlar transacciones.

## Ejemplo [1] · Ejecutar una consulta textual

```python probar
with engine.connect() as conn:
    print(conn.execute(text("SELECT COUNT(*) FROM clientes")).scalar_one())
```

Usa with para devolver la conexión al pool.

### Resultado · Ver resultado

5

## Para recordar

Usa with para devolver la conexión al pool.
