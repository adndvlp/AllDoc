---
titulo: files y multipart
orden: 50
busqueda:
  - upload
  - multipart
  - filename
plantilla: curso
---

## Explicación

`files` crea un cuerpo multipart para adjuntar archivos; puede combinarse con `data` para campos adicionales.

## Ejemplo [1] · Adjuntar un CSV pequeño

```python probar
with demo() as c:
    r = c.post("/echo", files={"file": ("ventas.csv", b"id,importe\n1,800", "text/csv")}, data={"tipo": "ventas"})
    print(r.json()["content_type"].startswith("multipart/form-data"))
    print("ventas.csv" in r.json()["body"])
```

Deja que HTTPX genere el boundary de multipart.

### Resultado

`True` y `True`.

## Para recordar

Deja que HTTPX genere el boundary de multipart.
