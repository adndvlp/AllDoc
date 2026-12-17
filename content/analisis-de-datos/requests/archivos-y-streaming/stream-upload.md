---
titulo: Streaming de subida
orden: 70
busqueda:
  - upload stream
  - chunked transfer
plantilla: curso
---

## Explicación

data acepta un archivo abierto para transmitirlo sin cargar todo su contenido. Un iterador sin longitud conocida puede usar transferencia chunked.

## Ejemplo [1] · Enviar un flujo de longitud conocida

```python probar
from tempfile import TemporaryFile
with TemporaryFile() as f:
    f.write(b"id,amount\n101,800\n")
    f.seek(0)
    r = requests.post(BASE + "/echo", data=f, headers={"Content-Type": "text/csv"}, timeout=5)
    print(r.json()["body"].splitlines()[0])
```

Abre archivos en modo binario; el servidor debe aceptar el formato.

### Resultado

id,amount.

## Para recordar

Abre archivos en modo binario; el servidor debe aceptar el formato.

## Nota

La demo admite Content-Length, no transferencias de subida chunked. Para multipart streaming suele usarse requests-toolbelt.
