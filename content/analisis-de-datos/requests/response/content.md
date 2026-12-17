---
titulo: content
orden: 50
busqueda:
  - bytes
  - binario
  - response.content
plantilla: curso
---

## Explicación

content devuelve el cuerpo como bytes, apropiado para archivos y datos binarios.

## Ejemplo [1] · Inspeccionar bytes de CSV

```python probar
r = requests.get(BASE + "/csv", timeout=5)
print(r.content[:9])
```

No decodifiques un Excel o una imagen como texto.

### Resultado

b'id,amount'.

## Para recordar

No decodifiques un Excel o una imagen como texto.
