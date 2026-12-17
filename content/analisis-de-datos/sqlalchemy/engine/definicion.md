---
titulo: Engine y configuración
orden: 10
busqueda:
  - Definición
  - Crear y probar un motor local
plantilla: curso
---

## Explicación

Engine es la entrada reutilizable a una base: administra dialecto y pool de conexiones. create_engine() normalmente no conecta hasta el primer uso.

## Ejemplo [1] · Crear y probar un motor local

```python probar
e = create_engine("sqlite+pysqlite:///:memory:")
with e.connect() as conn:
    print(conn.execute(text("SELECT 1")).scalar_one())
e.dispose()
```

Crea un Engine por configuración, no uno por fila.

### Resultado · Ver resultado

1

## Para recordar

Crea un Engine por configuración, no uno por fila.
