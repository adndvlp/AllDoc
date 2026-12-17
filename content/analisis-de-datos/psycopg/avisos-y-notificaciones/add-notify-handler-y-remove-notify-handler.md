---
titulo: add_notify_handler y remove_notify_handler
orden: 40
busqueda:
  - add_notify_handler y remove_notify_handler
  - Procesar notificaciones en una conexión activa
  - Avisos y notificaciones
plantilla: curso
---

## Explicación

Un handler recibe las notificaciones cuando la conexión procesa mensajes del servidor durante sus operaciones. No funciona como listener en segundo plano por sí solo.

## Ejemplo [1] · Procesar notificaciones en una conexión activa

```python
with psycopg.connect(DSN, autocommit=True) as c:
    eventos = []
    def recibir(n):
        eventos.append(n.payload)
    c.add_notify_handler(recibir)
    c.execute("LISTEN ventas_demo_handler")
    c.execute("SELECT pg_notify('ventas_demo_handler','listo')")
    c.execute("SELECT 1")
    c.remove_notify_handler(recibir)
    print(eventos)
```

No mezclar handlers y generador notifies en la misma conexión sin revisar la versión.

### Resultado

Normalmente `['listo']` al procesarse los mensajes; la entrega es asíncrona.

## Para recordar

No mezclar handlers y generador notifies en la misma conexión sin revisar la versión.

## Nota

Para una escucha dedicada con espera explícita, usar notifies().
