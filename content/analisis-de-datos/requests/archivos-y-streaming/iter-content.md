---
titulo: iter_content y chunk_size
orden: 30
busqueda:
  - chunks
  - streaming
  - memoria
plantilla: curso
---

## Explicación

iter_content produce fragmentos de bytes; chunk_size indica el tamaño de lectura solicitado, no garantiza que cada fragmento tenga ese tamaño.

## Ejemplo [1] · Guardar por bloques

```python probar
from tempfile import TemporaryFile
with requests.get(BASE + "/csv", stream=True, timeout=5) as r, TemporaryFile() as f:
    r.raise_for_status()
    for chunk in r.iter_content(chunk_size=8):
        if chunk:
            f.write(chunk)
    print(f.tell())
```

Usa with y escribe cada fragmento no vacío.

### Resultado

26 bytes.

## Para recordar

Usa with y escribe cada fragmento no vacío.
