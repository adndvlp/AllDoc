---
titulo: files y multipart
orden: 80
busqueda:
  - upload
  - multipart
  - files
plantilla: curso
---

## Explicación

files construye un cuerpo multipart/form-data para enviar archivos y campos.

## Ejemplo [1] · Enviar un CSV y un campo

```python probar
r = requests.post(BASE + "/echo", files={"file": ("orders.csv", b"id,amount\n101,800\n", "text/csv")}, data={"source": "demo"}, timeout=5)
print(r.json()["content_type"].startswith("multipart/form-data"))
```

Deja que Requests genere Content-Type con su boundary.

### Resultado

True.

## Para recordar

Deja que Requests genere Content-Type con su boundary.
