---
titulo: Múltiples salidas
orden: 30
busqueda:
  - Múltiples salidas
  - TaskFlow API
  - Separar ventas y pedidos
plantilla: curso
---

## Explicación

multiple_outputs=True publica las entradas de un diccionario con claves separadas en XCom.

## Ejemplo [1] · Separar ventas y pedidos

```python
@task(multiple_outputs=True)
def resumen():
    return {"ventas": 3000, "pedidos": 4}
@task
def mostrar(n):
    print(n)
mostrar(resumen()["pedidos"])
```

La clave pedidos selecciona una salida.

### Resultado

mostrar imprime 4.

## Para recordar

Usa claves para consumir un resultado concreto.
