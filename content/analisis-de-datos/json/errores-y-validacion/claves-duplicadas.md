---
titulo: Claves duplicadas
orden: 90
busqueda:
  - duplicados
  - repeated keys
  - pérdida de datos
plantilla: curso
---

## Explicación

El decodificador estándar conserva el último valor de una clave repetida en un mismo objeto. Esto puede ocultar datos.

## Ejemplo [1] · Observar el último valor

```python probar
print(json.loads('{"monto": 80, "monto": 90}'))
```

La primera aparición se pierde al formar el diccionario.

### Resultado

`{'monto': 90}`.

## Para recordar

Para detectar duplicados usa `object_pairs_hook` (grupo Decodificación personalizada).
