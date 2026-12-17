---
titulo: URL encoding
orden: 40
busqueda:
  - encoding
  - espacios
  - acentos
plantilla: curso
---

## Explicación

Requests codifica los caracteres especiales al preparar parámetros.

## Ejemplo [1] · Enviar una búsqueda con espacios

```python probar
r = requests.get(BASE + "/echo", params={"q": "México & ventas"}, timeout=5)
print(r.json()["query"]["q"][0])
```

Pasa el texto original en params.

### Resultado

México & ventas.

## Para recordar

Pasa el texto original en params.
