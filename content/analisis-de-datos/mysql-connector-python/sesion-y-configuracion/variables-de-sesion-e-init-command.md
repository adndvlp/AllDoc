---
titulo: Variables de sesión e init_command
orden: 60
busqueda:
  - init_command
  - variables sesión
plantilla: curso
---

## Explicación

init_command ejecuta SQL al conectar; las variables @nombre pertenecen a esa sesión.

## Ejemplo [1] · Inicializar una variable de sesión

```python
with abrir(init_command="SET @canal = 'web'") as cnx, cnx.cursor() as cur:
    cur.execute("SELECT @canal")
    print(cur.fetchall())
```

### Resultado

[('web',)].

## Para recordar

No pongas datos sensibles en comandos de inicialización.
