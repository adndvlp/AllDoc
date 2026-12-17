---
titulo: Avisos y notificaciones
orden: 10
busqueda:
  - Definición
  - Recibir un aviso de la sesión
  - Avisos y notificaciones
plantilla: curso
---

## Explicación

PostgreSQL puede enviar avisos (mensajes diagnósticos) y notificaciones entre sesiones. Psycopg ofrece handlers y generadores para recibirlos.

## Ejemplo [1] · Recibir un aviso de la sesión

```python
def aviso(diag):
    print(diag.message_primary)
conn.add_notice_handler(aviso)
try:
    cur.execute("DO $$ BEGIN RAISE NOTICE 'Carga lista'; END $$")
finally:
    conn.remove_notice_handler(aviso)
```

NOTIFY no es una cola persistente ni una tabla.

### Resultado

`Carga lista`.

## Para recordar

NOTIFY no es una cola persistente ni una tabla.
