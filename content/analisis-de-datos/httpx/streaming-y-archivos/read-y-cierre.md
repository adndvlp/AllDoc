---
titulo: read() y cierre
orden: 60
busqueda:
  - response.read
  - close
  - ResponseNotRead
plantilla: curso
---

## Explicación

`read()` consume y almacena el cuerpo; tras leerlo puedes consultar content o text. `close()` cierra una respuesta síncrona.

## Ejemplo [1] · Leer completamente un stream pequeño

```python probar
with demo() as c, c.stream("GET", "/csv") as r:
    r.read()
    print(r.text.splitlines()[0])
```

No uses read si quieres mantener bajo el uso de memoria.

### Resultado

`id,importe`.

## Para recordar

No uses read si quieres mantener bajo el uso de memoria.
