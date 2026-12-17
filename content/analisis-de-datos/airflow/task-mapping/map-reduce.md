---
titulo: Map-reduce
orden: 60
busqueda:
  - Map-reduce
  - Dynamic Task Mapping
  - Sumar importes procesados
plantilla: curso
---

## Explicación

Una tarea posterior puede reunir los resultados de todas las instancias mapeadas.

## Ejemplo [1] · Sumar importes procesados

```python
@task
def doble(n):
    return n * 2
@task
def sumar(valores):
    return sum(valores)
sumar(doble.expand(n=[2,3,4]))
```

La tarea reductora depende del conjunto de instancias.

### Resultado

El retorno final es 18.

## Para recordar

Los resultados pueden llegar como secuencia lazy; evita materializar grandes volúmenes.
