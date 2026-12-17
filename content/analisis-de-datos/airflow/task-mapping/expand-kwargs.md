---
titulo: expand_kwargs
orden: 40
busqueda:
  - expand_kwargs
  - Dynamic Task Mapping
  - Configurar dos lotes distintos
plantilla: curso
---

## Explicación

Expande una lista de diccionarios; cada diccionario aporta un conjunto de argumentos para una instancia.

## Ejemplo [1] · Configurar dos lotes distintos

```python
@task
def cargar(pais, dia):
    print(pais, dia)
cargar.expand_kwargs([{"pais":"MX", "dia":"2026-09-01"}, {"pais":"ES", "dia":"2026-09-02"}])
```

Evita combinaciones cartesianas accidentales de dos listas independientes.

### Resultado

Dos instancias, una por diccionario.

## Para recordar

Las claves deben coincidir con los nombres de parámetros.
