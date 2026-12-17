---
titulo: Eventos de pool y sesión
orden: 50
busqueda:
  - Eventos de pool y sesión
  - Registrar el préstamo y devolución
plantilla: curso
---

## Explicación

connect, checkout y checkin se refieren a conexiones; before_flush y otros eventos permiten observar el ciclo ORM.

## Ejemplo [1] · Registrar el préstamo y devolución

```python probar
n=[]
@sa.event.listens_for(engine,"checkout")
def prestamo(*args):
    n.append("checkout")
@sa.event.listens_for(engine,"checkin")
def devolucion(*args):
    n.append("checkin")
with engine.connect():
    pass
print(n)
```

No realices trabajo pesado dentro de cada callback.

### Resultado · Ver resultado

['checkout', 'checkin']

## Para recordar

No realices trabajo pesado dentro de cada callback.
