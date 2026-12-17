---
titulo: SSL y TLS
orden: 20
busqueda:
  - SSL y TLS
  - Construir una conexión con verificación completa
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

libpq permite elegir una política TLS mediante `sslmode` y rutas de certificados. `verify-full` verifica la confianza y el nombre del servidor.

## Ejemplo [1] · Construir una conexión con verificación completa

```python
from psycopg.conninfo import make_conninfo, conninfo_to_dict
seguro = make_conninfo(DSN, sslmode="verify-full", sslrootcert="/ruta/ca.pem")
print(conninfo_to_dict(seguro)["sslmode"])
```

Para datos sensibles en una red no confiable, configurar verificación de identidad además de cifrado.

### Resultado

`verify-full`.

## Para recordar

Para datos sensibles en una red no confiable, configurar verificación de identidad además de cifrado.

## Nota

No ejecuta la conexión; sustituir la ruta por una CA válida y configurar `sslcert` y `sslkey` si se exige autenticación mutua. No imprimir la cadena completa.
