---
titulo: REST API v2
orden: 50
busqueda:
  - REST API v2
  - Interfaz, CLI y REST API
  - Consultar DAGs mediante API
plantilla: curso
---

## Explicación

La API estable permite automatizar operaciones mediante HTTP con autenticación y permisos adecuados.

## Ejemplo [1] · Consultar DAGs mediante API

```bash
curl -fsS -H "Authorization: Bearer $AIRFLOW_TOKEN" http://localhost:8080/api/v2/dags
```

Obtén AIRFLOW_TOKEN mediante el auth manager de tu entorno; no lo incluyas en el documento ni en logs.

### Resultado

JSON con DAGs accesibles al usuario si el token es válido.

## Para recordar

En Airflow 3 las rutas públicas son /api/v2; no uses endpoints internos de la UI.

## Nota

Requiere API activa y autenticación configurada.
