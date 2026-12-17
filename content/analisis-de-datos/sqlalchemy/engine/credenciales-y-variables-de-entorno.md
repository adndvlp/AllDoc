---
titulo: Credenciales y variables de entorno
orden: 50
busqueda:
  - Credenciales y variables de entorno
  - Leer una configuración de ejemplo
plantilla: curso
---

## Explicación

Lee secretos fuera del código y pásalos a URL.create().

## Ejemplo [1] · Leer una configuración de ejemplo

```python probar
import os
os.environ["DEMO_DB_USER"] = "analista"
u = sa.URL.create("postgresql+psycopg", username=os.environ["DEMO_DB_USER"], host="localhost", database="ventas")
print(u.username)
```

No uses f-strings para incrustar claves en URLs.

### Resultado · Ver resultado

analista

## Para recordar

No uses f-strings para incrustar claves en URLs.

## Nota

En producción configura las variables desde el entorno o un gestor de secretos; no las fijes en el código.
