---
titulo: REST y recursos
orden: 30
busqueda:
  - REST
  - recurso
  - colección
plantilla: curso
---

## Explicación

REST organiza recursos y operaciones mediante una interfaz uniforme. JSON es frecuente, pero no es requisito de REST.

## Ejemplo [1] · Consultar una colección y un recurso

```python probar
a = requests.get(BASE + "/orders", timeout=5)
b = requests.get(BASE + "/orders/101", timeout=5)
print(a.json()["total"], b.json()["id"])
```

Colección y recurso individual pueden tener rutas distintas.

### Resultado

4 101.

## Para recordar

Colección y recurso individual pueden tener rutas distintas.
