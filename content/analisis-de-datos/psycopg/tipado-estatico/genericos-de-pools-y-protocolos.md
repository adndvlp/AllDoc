---
titulo: Genéricos de pools y protocolos
orden: 40
busqueda:
  - Genéricos de pools y protocolos
  - Usar Query como anotación de una consulta
  - Tipado estático
plantilla: curso
---

## Explicación

Las clases genéricas de conexión y pool permiten conservar información de tipos. `psycopg.abc` contiene protocolos e interfaces para extensiones y composición.

## Ejemplo [1] · Usar Query como anotación de una consulta

```python
from psycopg.abc import Query
from psycopg import sql
def leer(q: Query):
    return conn.execute(q).fetchall()
print(leer(sql.SQL("SELECT 1")))
```

Importar tipos de la API pública y no depender de atributos privados.

### Resultado

`[(1,)]`.

## Para recordar

Importar tipos de la API pública y no depender de atributos privados.

## Nota

Los protocolos como AdaptContext y los tipos de fila son relevantes al desarrollar extensiones; no se necesitan para una consulta ordinaria.
