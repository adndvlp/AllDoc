---
titulo: URL de conexión
orden: 20
busqueda:
  - URL de conexión
  - Inspeccionar una URL local
plantilla: curso
---

## Explicación

La URL indica dialecto, driver y destino. SQLite puede usar un archivo o memoria.

## Ejemplo [1] · Inspeccionar una URL local

```python probar
print(sa.engine.make_url("sqlite+pysqlite:///ventas.db").database)
```

dialecto+driver://usuario:clave@host:puerto/base

### Resultado · Ver resultado

ventas.db

## Para recordar

dialecto+driver://usuario:clave@host:puerto/base
