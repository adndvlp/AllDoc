---
titulo: Campos obligatorios y tipos
orden: 70
busqueda:
  - isinstance
  - validar registros
  - campos requeridos
plantilla: curso
---

## Explicación

`isinstance` y pruebas de pertenencia permiten comprobar campos, tipos y reglas antes de analizar.

## Ejemplo [1] · Separar registros válidos

```python probar
datos = [{"id": 1, "monto": 50}, {"id": 2}, {"id": 3, "monto": "90"}]
validos = [p for p in datos if isinstance(p, dict)
           and "id" in p and type(p.get("monto")) in (int, float)]
print([p["id"] for p in validos])
```

La prueba de tipo exacto evita aceptar booleanos como enteros.

### Resultado

`[1]`.

## Para recordar

Comprueba que el registro sea un diccionario antes de acceder a sus claves.
