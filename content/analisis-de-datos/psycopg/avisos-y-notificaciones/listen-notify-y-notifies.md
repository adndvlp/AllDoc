---
titulo: LISTEN, NOTIFY y notifies
orden: 30
busqueda:
  - LISTEN, NOTIFY y notifies
  - Enviar y recibir un evento
  - Avisos y notificaciones
plantilla: curso
---

## Explicación

LISTEN suscribe una sesión a un canal; NOTIFY publica una notificación al confirmar. `notifies()` permite consumir los objetos Notify recibidos.

## Ejemplo [1] · Enviar y recibir un evento

```python
with psycopg.connect(DSN, autocommit=True) as receptor, psycopg.connect(DSN, autocommit=True) as emisor:
    receptor.execute("LISTEN ventas_demo")
    emisor.execute("SELECT pg_notify(%s,%s)", ("ventas_demo","nuevo"))
    for evento in receptor.notifies(timeout=3, stop_after=1):
        print(evento.channel, evento.payload)
    receptor.execute("UNLISTEN ventas_demo")
```

Usar una conexión dedicada en autocommit para escuchar sin demoras de commit.

### Resultado

`ventas_demo nuevo` si la notificación llega dentro del límite.

## Para recordar

Usar una conexión dedicada en autocommit para escuchar sin demoras de commit.

## Nota

`evento.pid` identifica el backend emisor. Los canales son sensibles a las reglas de identificadores PostgreSQL; usa uno de prueba sin tráfico ajeno.
