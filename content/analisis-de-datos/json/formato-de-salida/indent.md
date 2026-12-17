---
titulo: indent
orden: 20
busqueda:
  - indentación
  - pretty print
plantilla: curso
---

## Explicación

`indent` agrega sangría y saltos de línea; puede ser un entero o una cadena. `None` mantiene salida sin sangría.

## Ejemplo [1] · Formatear un pedido

```python probar
print(json.dumps({"id": 101}, indent=2))
```

El par se presenta en su propia línea.

### Resultado

Tres líneas: `{`, dos espacios seguidos de `"id": 101`, y `}`.

## Para recordar

Usa `indent=2` para lectura humana.
