---
titulo: Map, zip y concat
orden: 50
busqueda:
  - Map, zip y concat
  - Dynamic Task Mapping
  - Emparejar países y fechas
plantilla: curso
---

## Explicación

Los XComArg admiten transformaciones previas al mapping: map aplica una función, zip empareja y concat une secuencias.

## Ejemplo [1] · Emparejar países y fechas

```python
@task
def paises():
    return ["MX", "ES"]
@task
def fechas():
    return ["2026-09-01", "2026-09-02"]
@task
def ejecutar(par):
    print(par[0], par[1])
ejecutar.expand(par=paises().zip(fechas()))
```

Para map usa una función Python normal; concat conserva elementos de las secuencias en orden.

### Resultado

Se procesan los pares MX/01 y ES/02.

## Para recordar

zip sin valor de relleno termina en la secuencia más corta.
