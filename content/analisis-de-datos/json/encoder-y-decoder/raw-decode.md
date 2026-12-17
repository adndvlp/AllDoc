---
titulo: raw_decode()
orden: 50
busqueda:
  - raw_decode
  - Extra data
  - parse parcial
plantilla: curso
---

## Explicación

`JSONDecoder.raw_decode(s)` devuelve el valor inicial y el índice donde termina ese valor. Puede dejar texto posterior sin consumir.

## Ejemplo [1] · Leer un objeto al inicio de un texto

```python probar
v, fin = json.JSONDecoder().raw_decode('{"id":1} resto')
print(v, fin)
```

El sufijo no se interpreta.

### Resultado

`{'id': 1} 8`.

## Para recordar

Empieza en el índice de un valor; no omite automáticamente espacios iniciales.
