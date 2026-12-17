---
titulo: Upsert en MySQL
orden: 80
busqueda:
  - Upsert en MySQL
  - Compilar un upsert MySQL
plantilla: curso
---

## Explicación

El insert del dialecto MySQL ofrece on_duplicate_key_update() para actualizar ante conflicto con una clave única.

## Ejemplo [1] · Compilar un upsert MySQL

```python probar
from sqlalchemy.dialects import mysql
s=mysql.insert(productos).values(id=1,nombre="Mouse",precio=115)
s=s.on_duplicate_key_update(precio=s.inserted.precio)
print(s.compile(dialect=mysql.dialect()))
```

No es equivalente exacto a elegir un objetivo ON CONFLICT.

### Resultado · Ver resultado

INSERT INTO productos (id, nombre, precio) VALUES (%s, %s, %s) ON DUPLICATE KEY UPDATE precio = VALUES(precio)

## Para recordar

No es equivalente exacto a elegir un objetivo ON CONFLICT.

## Nota

Solo compilación; requiere un servidor MySQL y driver para ejecutar. La sintaxis SQL generada puede depender de la versión del motor.
