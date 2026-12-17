---
titulo: str, bytes y bytearray
orden: 40
busqueda:
  - bytes
  - bytearray
  - decode
plantilla: curso
---

## Explicación

`loads` admite texto y datos binarios codificados en UTF-8, UTF-16 o UTF-32.

## Ejemplo [1] · Leer respuesta binaria

```python probar
s = '{"id": 101}'
for entrada in (s, s.encode("utf-8"), bytearray(s.encode("utf-8"))):
    print(json.loads(entrada)["id"])
```

Las tres entradas representan lo mismo.

### Resultado

Tres líneas con `101`.

## Para recordar

El texto ya decodificado no necesita `.decode()`.
