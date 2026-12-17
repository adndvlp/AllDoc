---
titulo: Sintaxis válida
orden: 40
busqueda:
  - comillas
  - trailing comma
  - comentarios
  - JSON válido
plantilla: curso
---

## Explicación

JSON exige comillas dobles en claves y cadenas, sin comentarios ni comas finales. Un documento puede tener un valor escalar en la raíz.

## Ejemplo [1] · Leer un escalar

```python probar
print(json.loads('42'))
print(json.loads('"MX"'))
```

No se requieren llaves en la raíz.

### Resultado

Dos líneas: `42` y `MX`.

## Para recordar

No confundas la sintaxis de un literal Python con JSON.
