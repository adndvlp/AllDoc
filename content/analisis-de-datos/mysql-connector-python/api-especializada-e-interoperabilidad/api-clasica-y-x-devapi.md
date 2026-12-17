---
titulo: API clásica y X DevAPI
orden: 90
busqueda:
  - mysqlx
  - X DevAPI
  - classic protocol
plantilla: curso
---

## Explicación

mysql.connector usa el protocolo clásico; X DevAPI es una interfaz diferente distribuida en mysqlx-connector-python desde 8.3.

## Ejemplo [1] · Comprobar el módulo clásico

```python
print(mysql.connector.__name__)
```

### Resultado

mysql.connector.

## Para recordar

No intercambies los imports ni los puertos de ambas interfaces.
