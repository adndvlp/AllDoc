---
titulo: event.listen() y listens_for()
orden: 40
busqueda:
  - event.listen() y listens_for()
  - Medir cuántas sentencias se emiten
plantilla: curso
---

## Explicación

Registran callbacks para eventos de Engine, Pool, Session y otros objetos.

## Ejemplo [1] · Medir cuántas sentencias se emiten

```python probar
n=[]
def contar(*args):
    n.append(1)
sa.event.listen(engine,"before_cursor_execute",contar)
valor(select(func.count()).select_from(clientes))
sa.event.remove(engine,"before_cursor_execute",contar)
print(len(n))
```

Un evento de cursor recibe SQL y parámetros: no registres secretos.

### Resultado · Ver resultado

```text
5
1
```

## Para recordar

Un evento de cursor recibe SQL y parámetros: no registres secretos.
