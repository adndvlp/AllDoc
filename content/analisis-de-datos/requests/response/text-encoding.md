---
titulo: text y encoding
orden: 40
busqueda:
  - texto
  - Unicode
  - charset
plantilla: curso
---

## Explicación

text decodifica el cuerpo como str usando encoding, inferido de encabezados o estimado. apparent_encoding ofrece una estimación.

## Ejemplo [1] · Leer caracteres acentuados

```python probar
r = requests.get(BASE + "/text", timeout=5)
r.encoding = "utf-8"
print(r.text, r.encoding)
```

Ajusta encoding si conoces la codificación real.

### Resultado

México utf-8.

## Para recordar

Ajusta encoding si conoces la codificación real.
