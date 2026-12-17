---
titulo: Retry-After
orden: 20
busqueda:
  - "429"
  - "503"
  - Retry-After
  - fecha HTTP
plantilla: curso
---

## Explicación

El servidor puede indicar una espera en segundos o una fecha HTTP. Interpreta el formato y respeta el límite antes de volver a consultar.

## Ejemplo [1] · Interpretar una espera en segundos

```python probar
with demo() as c:
    r = c.get("/status/429")
    espera = int(r.headers["Retry-After"])
    print(espera)
```

No conviertas ciegamente todo Retry-After a entero.

### Resultado

`2`; solo calcula la espera, no realiza otro intento.

## Para recordar

No conviertas ciegamente todo Retry-After a entero.
