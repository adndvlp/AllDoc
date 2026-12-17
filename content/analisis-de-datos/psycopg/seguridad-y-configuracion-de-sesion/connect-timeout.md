---
titulo: connect_timeout
orden: 30
busqueda:
  - connect_timeout
  - Conectar con límite de espera
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

Limita la espera al establecer conexión, por host según libpq. No limita la duración de SELECT.

## Ejemplo [1] · Conectar con límite de espera

```python
with psycopg.connect(DSN, connect_timeout=5) as c:
    print(c.execute("SELECT 1").fetchone())
```

Configurar tiempos de conexión y de consulta por separado.

### Resultado

`(1,)` si conecta; una excepción OperationalError si falla.

## Para recordar

Configurar tiempos de conexión y de consulta por separado.
