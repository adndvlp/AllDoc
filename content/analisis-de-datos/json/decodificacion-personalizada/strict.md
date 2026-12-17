---
titulo: strict
orden: 70
busqueda:
  - strict False
  - control characters
plantilla: curso
---

## Explicación

`strict=False` permite caracteres de control sin escapar dentro de cadenas JSON. No habilita comas finales ni comentarios.

## Ejemplo [1] · Leer un salto de línea literal

```python probar
s = '"A\nB"'
try:
    json.loads(s)
except json.JSONDecodeError:
    print("Rechazado")
print(repr(json.loads(s, strict=False)))
```

La cadena contiene un salto real sin escape JSON.

### Resultado

`Rechazado` y luego `'A\nB'`.

## Para recordar

Mantén el valor predeterminado `True` salvo necesidad específica.
