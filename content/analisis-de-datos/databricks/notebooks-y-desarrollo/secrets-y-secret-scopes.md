---
titulo: Secrets y secret scopes
orden: 70
busqueda:
  - secrets
  - secret scopes
  - API key
plantilla: curso
---

## Explicación

Un secret scope agrupa secretos accesibles con permisos. Los notebooks recuperan valores en ejecución sin escribirlos en el código fuente.

## Ejemplo [1] · Recuperar una credencial autorizada

```python
token = dbutils.secrets.get(scope='lab-secrets', key='api-token')
```

### Resultado

`token` contiene la credencial sin mostrarla.

## Para recordar

No imprimas el resultado de secrets.get.

## Nota

El administrador debe crear el scope, la clave y conceder acceso; los nombres son ilustrativos.
