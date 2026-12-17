---
titulo: Migración y compatibilidad especializada
orden: 10
busqueda:
  - Definición
  - Comprobar la versión principal
  - Migración y compatibilidad especializada
plantilla: curso
---

## Explicación

Psycopg 3 y Psycopg 2 comparten la idea de conexión y cursor, pero tienen diferencias relevantes de ciclo de vida, adaptación y protocolo.

## Ejemplo [1] · Comprobar la versión principal

```python
print(psycopg.__version__.split('.')[0])
```

Migrar por comportamiento, no solo por nombres de métodos.

### Resultado

`3`.

## Para recordar

Migrar por comportamiento, no solo por nombres de métodos.
