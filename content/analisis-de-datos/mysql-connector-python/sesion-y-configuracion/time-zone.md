---
titulo: time_zone
orden: 40
busqueda:
  - time_zone
  - timestamp
  - UTC
plantilla: curso
---

## Explicación

Configura la zona horaria de sesión para funciones y tipos temporales que dependen de ella.

## Ejemplo [1] · Usar UTC en la sesión

```python
with abrir(time_zone="+00:00") as cnx, cnx.cursor() as cur:
    cur.execute("SELECT @@session.time_zone")
    print(cur.fetchall())
```

### Resultado

[('+00:00',)].

## Para recordar

Usa una zona coherente en extracción y carga.
