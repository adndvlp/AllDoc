---
titulo: HEAD
orden: 70
busqueda:
  - head
  - tamaño archivo
plantilla: curso
---

## Explicación

Solicita los encabezados que corresponderían a GET sin recibir el cuerpo.

## Ejemplo [1] · Consultar metadatos de un CSV

```python probar
r = requests.head(BASE + "/csv", timeout=5)
print(r.status_code, len(r.content))
```

HEAD no descarga el body.

### Resultado

200 0.

## Para recordar

HEAD no descarga el body.
