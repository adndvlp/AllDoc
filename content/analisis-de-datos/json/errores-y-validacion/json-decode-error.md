---
titulo: JSONDecodeError
orden: 20
busqueda:
  - JSON inválido
  - try except
  - error de sintaxis
plantilla: curso
---

## Explicación

`json.JSONDecodeError` indica que el decodificador no pudo interpretar el documento. Es una subclase de `ValueError`.

## Ejemplo [1] · Detectar una coma final

```python probar
try:
    json.loads('{"id": 101,}')
except json.JSONDecodeError as e:
    print(type(e).__name__)
```

La coma final no es válida.

### Resultado

`JSONDecodeError`.

## Para recordar

Captura la excepción específica cuando quieras manejar JSON inválido.
