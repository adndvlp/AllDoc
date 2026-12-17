---
titulo: Tuplas y claves numéricas
orden: 20
busqueda:
  - tuple
  - int keys
  - round-trip
plantilla: curso
---

## Explicación

Las tuplas se convierten en arreglos y las claves numéricas se convierten en cadenas; el round-trip puede cambiar el objeto.

## Ejemplo [1] · Comprobar cambios de tipos

```python probar
v = {101: ("Ana", 80)}
print(json.loads(json.dumps(v)))
```

La clave se convierte en texto y el valor en lista.

### Resultado

`{'101': ['Ana', 80]}`.

## Para recordar

Usa claves `str` cuando quieras conservarlas tal cual.
