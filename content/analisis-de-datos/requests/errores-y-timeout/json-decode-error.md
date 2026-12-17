---
titulo: JSONDecodeError
orden: 60
busqueda:
  - JSON inválido
  - respuesta vacía
plantilla: curso
---

## Explicación

Se produce cuando el cuerpo no se puede interpretar como JSON.

## Ejemplo [1] · Capturar un formato incorrecto

```python probar
r = requests.get(BASE + "/text", timeout=5)
try:
    r.json()
except requests.exceptions.JSONDecodeError:
    print("No es JSON")
```

Un 200 también puede traer texto o HTML.

### Resultado

No es JSON.

## Para recordar

Un 200 también puede traer texto o HTML.
