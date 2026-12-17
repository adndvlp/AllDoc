---
titulo: Guardar bytes en disco
orden: 20
busqueda:
  - descargar CSV Excel PDF
  - wb
plantilla: curso
---

## Explicación

content contiene bytes que pueden guardarse con write_bytes o open en modo wb.

## Ejemplo [1] · Guardar un CSV en una carpeta temporal

```python probar
from pathlib import Path
from tempfile import TemporaryDirectory
r = requests.get(BASE + "/csv", timeout=5)
r.raise_for_status()
with TemporaryDirectory() as folder:
    path = Path(folder) / "orders.csv"
    path.write_bytes(r.content)
    print(path.read_text().splitlines()[0])
```

Comprueba el estado antes de escribir; el nombre local lo eliges tú.

### Resultado

id,amount; el archivo temporal se elimina al salir.

## Para recordar

Comprueba el estado antes de escribir; el nombre local lo eliges tú.
