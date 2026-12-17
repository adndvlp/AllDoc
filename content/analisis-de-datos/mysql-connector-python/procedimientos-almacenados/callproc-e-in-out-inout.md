---
titulo: callproc() e IN OUT INOUT
orden: 20
busqueda:
  - callproc
  - IN
  - OUT
  - INOUT
plantilla: curso
---

## Explicación

callproc devuelve los argumentos con los valores OUT e INOUT actualizados.

## Ejemplo [1] · Obtener un parámetro de salida

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    resultado = cur.callproc("lab_double", (7, 0))
    print(resultado[1])
```

### Resultado

14\.

## Para recordar

IN entra, OUT sale e INOUT entra y puede cambiar.

## Nota

Requiere lab_double de la ficha Definición.
