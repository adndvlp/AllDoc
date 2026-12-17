---
titulo: Binding y protocolo extended/simple
orden: 60
busqueda:
  - Binding y protocolo extended/simple
  - Ejecutar dos sentencias de forma separada
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

El binding del servidor transmite parámetros separados de la instrucción mediante protocolo extendido; ClientCursor compone SQL en el cliente.

## Ejemplo [1] · Ejecutar dos sentencias de forma separada

```python
cur.execute("SELECT %s::int", (1,))
print(cur.fetchone())
cur.execute("SELECT %s::int", (2,))
print(cur.fetchone())
```

No intentar enviar varias sentencias parametrizadas juntas con un Cursor normal.

### Resultado

`(1,)` y `(2,)`.

## Para recordar

No intentar enviar varias sentencias parametrizadas juntas con un Cursor normal.

## Nota

ClientCursor permite ciertos usos de SQL múltiple y DDL parametrizado que no acepta el binding del servidor.
