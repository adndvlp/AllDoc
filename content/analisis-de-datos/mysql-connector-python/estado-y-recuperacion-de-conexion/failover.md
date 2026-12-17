---
titulo: Failover
orden: 70
busqueda:
  - failover
  - alta disponibilidad
plantilla: curso
---

## Explicación

connect admite una lista de destinos alternativos para establecer la conexión.

## Ejemplo [1] · Conectar a uno de dos destinos de laboratorio

```python
destinos = [{"host": CONFIG["host"], "port": CONFIG["port"]}, {"host": "127.0.0.1", "port": 3307}]
base = {k:v for k,v in CONFIG.items() if k not in ("host","port")}
with mysql.connector.connect(**base, failover=destinos) as cnx:
    print(cnx.database)
```

### Resultado

alldoc_connector_lab si al menos un destino está disponible y contiene la base.

## Para recordar

No replica datos ni conserva transacciones; las alternativas deben estar preparadas por infraestructura.

## Nota

El segundo destino es ilustrativo; requiere otro servidor configurado.
