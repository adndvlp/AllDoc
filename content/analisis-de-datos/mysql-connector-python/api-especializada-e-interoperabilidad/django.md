---
titulo: Django
orden: 80
busqueda:
  - django
  - mysql.connector.django
  - ORM
plantilla: curso
---

## Explicación

El conector incluye un backend para Django, distinto del uso directo de cursores en scripts.

## Ejemplo [1] · Configurar el backend en settings.py

```python
DATABASES = {"default": {"ENGINE":"mysql.connector.django", "NAME":CONFIG["database"], "USER":CONFIG["user"], "PASSWORD":CONFIG["password"], "HOST":CONFIG["host"], "PORT":CONFIG["port"]}}
```

### Resultado

Django usa Connector/Python como backend cuando el proyecto carga esta configuración.

## Para recordar

Verifica la compatibilidad de las versiones de Django y del conector.

## Nota

Requiere Django y un proyecto configurado; no ejecuta migraciones ni consultas por sí solo.
