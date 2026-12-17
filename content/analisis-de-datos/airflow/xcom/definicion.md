---
titulo: XCom y almacenamiento de resultados
orden: 10
busqueda:
  - Definición
  - XCom y almacenamiento de resultados
  - Pasar la cantidad de pedidos
plantilla: curso
---

## Explicación

XCom intercambia valores pequeños y metadatos entre tareas de un run.

## Ejemplo [1] · Pasar la cantidad de pedidos

```python
@task
def contar():
    return 5
@task
def reportar(n):
    print(f"Pedidos: {n}")
reportar(contar())
```

TaskFlow publica y recupera automáticamente el retorno.

### Resultado

El log imprime Pedidos: 5.

## Para recordar

No uses XCom para mover DataFrames grandes ni archivos completos.
