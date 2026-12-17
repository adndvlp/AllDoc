---
titulo: parse_constant
orden: 40
busqueda:
  - rechazar NaN
  - Infinity
  - strict JSON
plantilla: curso
---

## Explicación

`parse_constant` se invoca para los tokens no estándar `NaN`, `Infinity` y `-Infinity` aceptados por el decodificador de Python.

## Ejemplo [1] · Rechazar constantes especiales

```python probar
def rechazar(valor):
    raise ValueError(valor)
try:
    json.loads('{"monto": NaN}', parse_constant=rechazar)
except ValueError as e:
    print(e)
```

La función impide que el token se convierta a float.

### Resultado

`NaN`.

## Para recordar

`allow_nan=False` controla escritura; `parse_constant` permite controlar lectura.
