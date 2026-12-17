---
titulo: Response y contenido
orden: 10
busqueda:
  - response
  - respuesta
  - r
plantilla: curso
---

## Explicación

Response contiene código, encabezados y cuerpo devueltos por el servidor. No es directamente un diccionario.

## Ejemplo [1] · Leer estado y JSON

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
r.raise_for_status()
print(r.json()["amount"])
```

Inspecciona el estado antes de usar los datos.

### Resultado

800\.

## Para recordar

Inspecciona el estado antes de usar los datos.
