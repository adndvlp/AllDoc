---
titulo: json()
orden: 30
busqueda:
  - response.json
  - parsear JSON
plantilla: curso
---

## Explicación

Convierte un cuerpo JSON a objetos Python. Puede producir una excepción aunque el código sea 200.

## Ejemplo [1] · Leer una propiedad anidada

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
print(r.json()["customer"]["country"])
```

Decodificar JSON no equivale a comprobar éxito HTTP.

### Resultado

MX.

## Para recordar

Decodificar JSON no equivale a comprobar éxito HTTP.
