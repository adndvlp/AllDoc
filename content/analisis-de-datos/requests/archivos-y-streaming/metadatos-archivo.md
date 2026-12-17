---
titulo: Content-Length y Content-Disposition
orden: 60
busqueda:
  - tamaño
  - filename
  - attachment
plantilla: curso
---

## Explicación

Content-Length indica longitud declarada del mensaje si existe; Content-Disposition puede sugerir un nombre de archivo.

## Ejemplo [1] · Consultar metadatos sin descargar

```python probar
r = requests.head(BASE + "/csv", timeout=5)
print(r.headers["Content-Disposition"], len(r.content))
```

No confíes en rutas o nombres proporcionados por un servidor.

### Resultado

attachment; filename="orders.csv" y 0 bytes de cuerpo.

## Para recordar

No confíes en rutas o nombres proporcionados por un servidor.
