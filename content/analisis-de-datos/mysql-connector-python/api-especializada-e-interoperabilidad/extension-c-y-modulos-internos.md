---
titulo: Extensión C y módulos internos
orden: 60
busqueda:
  - C extension
  - _mysql_connector
  - plugins
  - abstracts
plantilla: curso
---

## Explicación

connection_cext y _mysql_connector implementan la variante C; abstracts, authentication y plugins contienen infraestructura del controlador.

## Ejemplo [1] · Detectar disponibilidad de la extensión

```python
print(mysql.connector.HAVE_CEXT)
```

### Resultado

True si la extensión C está instalada; False si no.

## Para recordar

No dependas de interfaces internas para una aplicación analítica normal.
