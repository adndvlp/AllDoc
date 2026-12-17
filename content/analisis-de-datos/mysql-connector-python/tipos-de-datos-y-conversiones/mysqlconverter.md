---
titulo: MySQLConverter
orden: 70
busqueda:
  - MySQLConverter
  - converter_class
plantilla: curso
---

## Explicación

converter_class permite personalizar la adaptación de valores mediante una subclase del conversor.

## Ejemplo [1] · Configurar el conversor en Python puro

```python
from mysql.connector.conversion import MySQLConverter
class MiConversor(MySQLConverter):
    pass
with abrir(use_pure=True, converter_class=MiConversor) as cnx:
    with cnx.cursor() as cur:
        cur.execute("SELECT 1")
        print(cur.fetchall())
```

### Resultado

[(1,)]; la subclase conserva el comportamiento original.

## Para recordar

Personaliza solo conversiones necesarias; prueba ambos sentidos.
