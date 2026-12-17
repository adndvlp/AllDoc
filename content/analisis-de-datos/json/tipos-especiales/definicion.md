---
titulo: Tipos especiales y compatibilidad
orden: 10
busqueda:
  - tipo no serializable
  - compatibilidad
plantilla: curso
---

## Explicación

Algunos tipos Python no tienen equivalente JSON directo; otros cambian de representación. Decide cómo conservar significado antes de serializar.

## Ejemplo [1] · Convertir una tupla

```python probar
v = (101, 120.5)
print(type(json.loads(json.dumps(v))).__name__)
```

La tupla se escribe como arreglo.

### Resultado

`list`.

## Para recordar

JSON no conserva automáticamente clases ni tipos específicos de Python.
