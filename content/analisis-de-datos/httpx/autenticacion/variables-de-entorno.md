---
titulo: Variables de entorno
orden: 70
busqueda:
  - os.environ
  - secreto
  - API_TOKEN
plantilla: curso
---

## Explicación

Lee credenciales de configuración externa en lugar de incluirlas en el código fuente.

## Ejemplo [1] · Leer un token del entorno de prueba

```python probar
import os
from unittest.mock import patch
with patch.dict(os.environ, {"API_TOKEN": "demo"}):
    with demo(headers={"Authorization": f"Bearer {os.environ['API_TOKEN']}"}) as c:
        print(c.get("/private").status_code)
```

En producción usa un gestor de secretos o variables configuradas fuera del script.

### Resultado

`200`; el token ficticio se elimina del entorno al salir del contexto.

## Para recordar

En producción usa un gestor de secretos o variables configuradas fuera del script.
