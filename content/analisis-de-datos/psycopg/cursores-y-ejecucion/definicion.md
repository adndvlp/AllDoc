---
titulo: Cursores y ejecución
orden: 10
busqueda:
  - Definición
  - Consultar el identificador de un cliente
  - Cursores y ejecución
plantilla: curso
---

## Explicación

Un cursor envía una instrucción SQL y permite recorrer sus resultados. Una misma conexión puede crear varios cursores.

## Ejemplo [1] · Consultar el identificador de un cliente

```python
with conn.cursor() as c:
    c.execute("SELECT id FROM clientes WHERE id = 1")
    print(c.fetchone())
```

La conexión administra la sesión; el cursor administra el resultado.

### Resultado

`(1,)`.

## Para recordar

La conexión administra la sesión; el cursor administra el resultado.
