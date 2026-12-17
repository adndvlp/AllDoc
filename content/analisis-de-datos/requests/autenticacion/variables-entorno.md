---
titulo: Variables de entorno
orden: 70
busqueda:
  - os.environ
  - secretos
plantilla: curso
---

## Explicación

Las variables de entorno permiten mantener claves fuera del código fuente.

## Ejemplo [1] · Leer una clave configurada

```python probar
import os
from unittest.mock import patch
with patch.dict(os.environ, {"ORDERS_API_KEY": "demo-key"}):
    key = os.environ["ORDERS_API_KEY"]
    r = requests.get(BASE + "/private", headers={"X-API-Key": key}, timeout=5)
    print(r.status_code)
```

No imprimas los secretos ni los guardes en Git.

### Resultado

200\. El valor ficticio se configura solo dentro del bloque.

## Para recordar

No imprimas los secretos ni los guardes en Git.
