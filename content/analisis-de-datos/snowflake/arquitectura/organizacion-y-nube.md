---
titulo: Organización y nube
orden: 40
busqueda:
  - Organización y nube
  - consultar ubicación lógica
plantilla: curso
---

## Explicación

Una organización agrupa cuentas; cada cuenta pertenece a una región y plataforma cloud (AWS, Azure o Google Cloud).

## Ejemplo [1] · Consultar ubicación lógica

```sql
SELECT CURRENT_ORGANIZATION_NAME(), CURRENT_ACCOUNT_NAME(), CURRENT_REGION();
```

### Resultado

Nombre de organización, cuenta y región reales.

## Para recordar

Cuenta, región y edición condicionan servicios, conectividad y replicación.
