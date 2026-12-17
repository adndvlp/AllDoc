---
titulo: raw y close
orden: 50
busqueda:
  - response.raw
  - response.close
plantilla: curso
---

## Explicación

raw expone el objeto de transporte subyacente; para leer bytes originales usa stream=True y evita la decodificación automática.

## Ejemplo [1] · Leer cabecera gzip original

```python probar
with requests.get(BASE + "/gzip", stream=True, timeout=5) as r:
    r.raise_for_status()
    print(r.raw.read(2).hex())
```

No mezcles lecturas del mismo flujo sin comprender su posición.

### Resultado

1f8b, firma gzip.

## Para recordar

No mezcles lecturas del mismo flujo sin comprender su posición.
