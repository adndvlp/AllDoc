---
titulo: add_notice_handler y remove_notice_handler
orden: 20
busqueda:
  - add_notice_handler y remove_notice_handler
  - Registrar la severidad de un aviso
  - Avisos y notificaciones
plantilla: curso
---

## Explicación

El callback recibe un objeto Diagnostic durante el aviso. Debe copiar los datos necesarios dentro de la llamada.

## Ejemplo [1] · Registrar la severidad de un aviso

```python
mensajes = []
def aviso(diag):
    mensajes.append((diag.severity_nonlocalized, diag.message_primary))
conn.add_notice_handler(aviso)
try:
    cur.execute("DO $$ BEGIN RAISE NOTICE 'OK'; END $$")
finally:
    conn.remove_notice_handler(aviso)
print(mensajes)
```

No conservar el objeto diagnóstico para usarlo después del callback.

### Resultado

`[('NOTICE', 'OK')]` con la configuración usual de mensajes del cliente.

## Para recordar

No conservar el objeto diagnóstico para usarlo después del callback.
