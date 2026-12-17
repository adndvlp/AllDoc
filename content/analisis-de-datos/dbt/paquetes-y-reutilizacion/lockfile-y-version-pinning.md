---
titulo: Lockfile y version pinning
orden: 30
busqueda:
  - Lockfile y version pinning
  - Actualizar versiones permitidas
plantilla: curso
---

## Explicación

package-lock.yml registra versiones resueltas; fijar dependencias evita cambios no intencionales.

## Ejemplo [1] · Actualizar versiones permitidas

```bash
dbt deps --upgrade
```

Versionar el lockfile y actualizarlo deliberadamente.

### Resultado

Se vuelven a resolver las versiones; con pin exacto se conserva la versión fijada salvo otros cambios.

## Para recordar

Versionar el lockfile y actualizarlo deliberadamente.
