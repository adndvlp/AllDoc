---
titulo: engine.begin() y excepciones
orden: 40
busqueda:
  - engine.begin() y excepciones
  - Cancelar una carga fallida
plantilla: curso
---

## Explicación

El contexto confirma si termina normalmente y revierte si se propaga una excepción.

## Ejemplo [1] · Cancelar una carga fallida

```python probar
try:
    with engine.begin() as conn:
        conn.execute(update(pedidos).where(pedidos.c.id==101).values(monto=999))
        raise ValueError("validación fallida")
except ValueError:
    pass
valor(select(pedidos.c.monto).where(pedidos.c.id==101))
```

Captura excepciones fuera del bloque si quieres que se revierta automáticamente.

### Resultado · Ver resultado

100

## Para recordar

Captura excepciones fuera del bloque si quieres que se revierta automáticamente.
