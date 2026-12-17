---
titulo: Writer y FileWriter
orden: 80
busqueda:
  - Writer y FileWriter
  - Generar datos COPY en un archivo en memoria
  - COPY e importación masiva
plantilla: curso
---

## Explicación

Los writers controlan el destino de bloques COPY FROM. `FileWriter` escribe la representación generada en un archivo binario, sin enviar esos bloques a PostgreSQL.

## Ejemplo [1] · Generar datos COPY en un archivo en memoria

```python
from io import BytesIO
from psycopg import Copy
from psycopg.copy import FileWriter
archivo = BytesIO()
with Copy(cur, writer=FileWriter(archivo)) as cp:
    cp.write_row((1,"Ana"))
print(archivo.getvalue())
```

Un writer personalizado debe implementar el contrato de escritura y finalización.

### Resultado

`b'1\tAna\n'`.

## Para recordar

Un writer personalizado debe implementar el contrato de escritura y finalización.

## Nota

`LibpqWriter` envía bloques al servidor; `QueuedLibpqWriter` usa una cola; los writers async tienen variantes asíncronas. La construcción directa de Copy es para casos especiales.
