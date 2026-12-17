---
titulo: Diccionarios, listas y JSON anidado
orden: 20
busqueda:
  - JSON data
  - nested
  - listas
plantilla: curso
---

## Explicación

json() devuelve listas, diccionarios u otros tipos JSON convertidos a Python. Accede a los campos siguiendo la estructura.

## Ejemplo [1] · Extraer ID y país

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
r.raise_for_status()
row = r.json()
print(row["id"], row["customer"]["country"])
```

Un objeto con data no es la lista de registros directamente.

### Resultado

101 MX.

## Para recordar

Un objeto con data no es la lista de registros directamente.
