---
titulo: Instalación y DB-API
orden: 10
busqueda:
  - mysql connector python
  - driver
  - DB-API
plantilla: curso
---

## Explicación

El controlador comunica Python con MySQL mediante la API de bases de datos DB-API 2.0. SQL se ejecuta en el servidor, no en Python.

## Ejemplo [1] · Comprobar que está instalado

```python
import mysql.connector
print(mysql.connector.__version__)
```

### Resultado

La versión instalada del conector.

## Para recordar

El paquete se instala con guiones y se importa con puntos.
