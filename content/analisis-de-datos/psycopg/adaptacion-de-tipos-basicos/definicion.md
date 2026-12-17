---
titulo: Adaptación de tipos básicos
orden: 10
busqueda:
  - Definición
  - Ver los tipos de una fila
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Adaptar consiste en convertir valores Python en parámetros PostgreSQL y convertir resultados SQL en objetos Python. El controlador elige adaptadores según el valor y el tipo del servidor.

## Ejemplo [1] · Ver los tipos de una fila

```python
cur.execute("SELECT id, importe, fecha, nota FROM pedidos WHERE id=101")
fila = cur.fetchone()
print([type(x).__name__ for x in fila])
```

El cast SQL puede indicar el tipo de destino cuando no es deducible.

### Resultado

`['int', 'Decimal', 'date', 'NoneType']`.

## Para recordar

El cast SQL puede indicar el tipo de destino cuando no es deducible.
