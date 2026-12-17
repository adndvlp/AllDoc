---
titulo: NetRCAuth
orden: 60
busqueda:
  - netrc
  - machine
  - login
  - password
plantilla: curso
---

## Explicación

Lee credenciales desde un archivo netrc, mediante la biblioteca estándar de Python.

## Ejemplo [1] · Usar un netrc temporal

```python probar
with TemporaryDirectory() as tmp:
    p = Path(tmp) / "netrc"
    p.write_text("machine ventas.example login demo password ficticia\n")
    p.chmod(0o600)
    with demo(auth=httpx.NetRCAuth(file=str(p))) as c:
        print(c.get("/echo").request.headers["Authorization"].split()[0])
```

Protege el archivo y no lo subas al repositorio.

### Resultado

`Basic`.

## Para recordar

Protege el archivo y no lo subas al repositorio.
