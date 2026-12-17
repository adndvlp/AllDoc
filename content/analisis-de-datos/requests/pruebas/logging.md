---
titulo: Logging
orden: 30
busqueda:
  - logging
  - observabilidad
plantilla: curso
---

## Explicación

logging registra eventos operativos como estado, duración y errores sin necesidad de imprimir datos completos.

## Ejemplo [1] · Registrar un estado HTTP

```python probar
import logging
logging.basicConfig(level=logging.INFO)
r = requests.get(BASE + "/orders/101", timeout=5)
logging.getLogger("extract").info("HTTP %s", r.status_code)
```

No registres tokens, cookies ni URLs con secretos.

### Resultado

Un mensaje de nivel INFO con HTTP 200, si el nivel está habilitado.

## Para recordar

No registres tokens, cookies ni URLs con secretos.
