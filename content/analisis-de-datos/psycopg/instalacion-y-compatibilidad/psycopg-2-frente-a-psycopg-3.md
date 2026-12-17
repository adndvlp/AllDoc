---
titulo: Psycopg 2 frente a Psycopg 3
orden: 60
busqueda:
  - Psycopg 2 frente a Psycopg 3
  - Importar el adaptador nuevo
  - Instalación y compatibilidad
plantilla: curso
---

## Explicación

Psycopg 3 usa el paquete `psycopg`, no `psycopg2`; incorpora APIs distintas para COPY, async y adaptación.

## Ejemplo [1] · Importar el adaptador nuevo

```python
import psycopg
print(psycopg.__version__.split(".")[0])
```

No reemplazar solamente el import sin revisar el comportamiento.

### Resultado

`3`.

## Para recordar

No reemplazar solamente el import sin revisar el comportamiento.

## Nota

En Psycopg 3 el contexto de conexión también la cierra; la vinculación de parámetros suele ocurrir en el servidor. Véase el grupo Migración.
