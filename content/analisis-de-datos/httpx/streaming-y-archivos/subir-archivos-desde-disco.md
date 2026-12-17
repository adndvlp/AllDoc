---
titulo: Subir archivos desde disco
orden: 80
busqueda:
  - upload
  - open rb
  - files
plantilla: curso
---

## Explicación

Abre el archivo en modo binario y mantenlo abierto durante la petición multipart.

## Ejemplo [1] · Subir un CSV temporal

```python probar
with TemporaryDirectory() as tmp:
    p = Path(tmp) / "ventas.csv"
    p.write_text("id,importe\n1,800\n")
    with demo() as c, p.open("rb") as f:
        r = c.post("/echo", files={"file": (p.name, f, "text/csv")})
        print(p.name in r.json()["body"])
```

El contexto cierra el archivo incluso si la petición falla.

### Resultado

`True`.

## Para recordar

El contexto cierra el archivo incluso si la petición falla.
