---
titulo: Python puro y extensión C
orden: 40
busqueda:
  - use_pure
  - HAVE_CEXT
plantilla: curso
---

## Explicación

use_pure elige la implementación Python o C cuando está disponible.

## Ejemplo [1] · Abrir usando Python puro

```python
with abrir(use_pure=True) as cnx:
    print(type(cnx).__name__)
```

### Resultado

MySQLConnection.

## Para recordar

El comportamiento público es similar; mide antes de elegir.
