---
titulo: Parámetros de sesión y encoding
orden: 60
busqueda:
  - Parámetros de sesión y encoding
  - Consultar codificación y zona horaria
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

La conexión permite leer parámetros enviados por libpq; los ajustes de servidor se pueden consultar o cambiar con SQL cuando está permitido.

## Ejemplo [1] · Consultar codificación y zona horaria

```python
print(conn.info.encoding)
print(cur.execute("SHOW TimeZone").fetchone())
```

La codificación del cliente condiciona la transferencia de texto.

### Resultado

Codificación Python, por ejemplo `utf-8`, y la zona horaria configurada.

## Para recordar

La codificación del cliente condiciona la transferencia de texto.
