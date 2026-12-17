---
titulo: partial y expand
orden: 30
busqueda:
  - partial y expand
  - Dynamic Task Mapping
  - Usar el mismo umbral para cada país
plantilla: curso
---

## Explicación

partial fija argumentos que no cambian; expand asigna los que varían por instancia.

## Ejemplo [1] · Usar el mismo umbral para cada país

```python
@task
def validar(pais, minimo):
    print(pais, minimo)
validar.partial(minimo=2).expand(pais=["MX", "ES"])
```

Un argumento fijo no se convierte en otro eje de expansión.

### Resultado

Dos instancias imprimen su país y 2.

## Para recordar

Los argumentos del operator como task_id van en partial.
