---
titulo: OAuth, PAT y service principals
orden: 20
busqueda:
  - OAuth
  - PAT
  - M2M
  - service principal
  - SSO
plantilla: curso
---

## Explicación

OAuth permite obtener tokens de acceso; PAT es un token personal cuando está habilitado. Las identidades de servicio soportan automatización con métodos autorizados.

## Ejemplo [1] · Autenticar la CLI de forma interactiva

```bash
databricks auth login --host "https://<workspace-host>"
databricks current-user me
```

### Resultado

Tras autenticarte, se muestra la identidad de sesión.

## Para recordar

Prefiere OAuth y credenciales administradas frente a tokens personales incrustados.

## Nota

Sustituye el hostname y usa el flujo soportado por tu cuenta.
