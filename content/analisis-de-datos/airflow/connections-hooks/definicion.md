---
titulo: Hooks, Connections y secretos
orden: 10
busqueda:
  - Definición
  - Hooks, Connections y secretos
  - Consultar una conexión sin revelar contraseña
plantilla: curso
---

## Explicación

Una Connection describe cómo acceder a un servicio; un Hook proporciona métodos para interactuar con él.

## Ejemplo [1] · Consultar una conexión sin revelar contraseña

```python
@task
def verificar():
    conn = Connection.get("ventas_pg")
    print(conn.conn_type)
verificar()
```

Crea ventas_pg con el tipo Postgres antes de ejecutar. No imprimas el objeto completo.

### Resultado

Imprime postgres si existe la conexión de ejemplo.

## Para recordar

El DAG usa conn_id y el hook obtiene las credenciales durante la ejecución.
