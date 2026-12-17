---
titulo: Propiedades YAML
orden: 30
busqueda:
  - Propiedades YAML
  - Documentar y etiquetar
plantilla: curso
---

## Explicación

Se añaden bajo models y columns para declarar descripciones, tests y configuraciones del recurso.

## Ejemplo [1] · Documentar y etiquetar

```yaml
models:
  - name: fct_orders
    description: Pedidos completados
    config:
      tags: [finance]
```

name es el nombre lógico del modelo.

### Resultado

fct_orders tiene descripción y tag finance tras parse.

## Para recordar

name es el nombre lógico del modelo.
