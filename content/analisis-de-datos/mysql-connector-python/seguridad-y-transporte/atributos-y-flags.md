---
titulo: Atributos y flags
orden: 60
busqueda:
  - conn_attrs
  - ClientFlag
  - client_flags
plantilla: curso
---

## Explicación

conn_attrs agrega metadatos de conexión; client_flags configura capacidades del protocolo.

## Ejemplo [1] · Etiquetar una conexión

```python
from mysql.connector.constants import ClientFlag
with abrir(conn_attrs={"application":"alldoc"}, client_flags=[ClientFlag.FOUND_ROWS]) as cnx:
    print(cnx.connected)
```

### Resultado

True si la conexión se establece. FOUND_ROWS cambia el significado de filas afectadas de UPDATE.

## Para recordar

No uses atributos para enviar secretos.
