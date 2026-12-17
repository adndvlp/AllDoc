---
titulo: map y concat
orden: 80
busqueda:
  - map y concat
  - Dynamic Task Mapping
  - Normalizar y combinar códigos de país
plantilla: curso
---

## Explicación

map transforma valores antes de expandir; concat permite combinar secuencias de XComArg.

## Ejemplo [1] · Normalizar y combinar códigos de país

```python
@task
def a():
    return ["mx"]
@task
def b():
    return ["es"]
def mayuscula(x):
    return x.upper()
@task
def ver(pais):
    print(pais)
ver.expand(pais=a().concat(b()).map(mayuscula))
```

El mapping usa las referencias a los resultados de a y b.

### Resultado

Dos instancias imprimen MX y ES.

## Para recordar

La función de map no es una tarea decorada.
