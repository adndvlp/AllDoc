---
titulo: Instalación y compatibilidad
orden: 10
busqueda:
  - Definición
  - Consultar la versión instalada
  - Instalación y compatibilidad
plantilla: curso
---

## Explicación

Psycopg es un adaptador que permite enviar SQL a PostgreSQL y recibir datos como objetos Python. Implementa DB-API 2.0.

## Ejemplo [1] · Consultar la versión instalada

```python
import psycopg
print(psycopg.__version__)
```

Python ejecuta el controlador; PostgreSQL ejecuta el SQL.

### Resultado

Una versión 3.3.x si se instaló el rango indicado.

## Para recordar

Python ejecuta el controlador; PostgreSQL ejecuta el SQL.

## Nota

El servidor PostgreSQL se instala o contrata por separado.
