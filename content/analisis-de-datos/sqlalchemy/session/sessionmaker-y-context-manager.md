---
titulo: sessionmaker() y context manager
orden: 20
busqueda:
  - sessionmaker() y context manager
  - Crear y cerrar una sesión
plantilla: curso
---

## Explicación

sessionmaker() crea una fábrica de sesiones configuradas. Su begin() abre sesión y transacción.

## Ejemplo [1] · Crear y cerrar una sesión

```python probar
with Sesion() as s:
    print(s.get(Cliente,2).nombre)
```

No confundas la fábrica con una sesión activa.

### Resultado · Ver resultado

Luis

## Para recordar

No confundas la fábrica con una sesión activa.

## Nota

Requiere la preparación ORM de Datos compartidos.
