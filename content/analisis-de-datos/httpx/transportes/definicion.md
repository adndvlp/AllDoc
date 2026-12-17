---
titulo: Transportes
orden: 10
busqueda:
  - transport
  - HTTPTransport
  - MockTransport
plantilla: curso
---

## Explicación

Un transporte ejecuta la petición a bajo nivel y devuelve una respuesta. HTTPX permite sustituirlo para pruebas o configuraciones especiales.

## Ejemplo [1] · Crear un transporte simulado

```python probar
with httpx.Client(transport=httpx.MockTransport(handler)) as c:
    print(c.get(BASE + "/pedidos/1").status_code)
```

El cliente define la interfaz de alto nivel; el transporte ejecuta la comunicación.

### Resultado

`200`.

## Para recordar

El cliente define la interfaz de alto nivel; el transporte ejecuta la comunicación.
