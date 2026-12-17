---
titulo: Deprecación
orden: 60
busqueda:
  - Deprecación
  - Anunciar retiro de v1 (fragmento de versions)
plantilla: curso
---

## Explicación

deprecation_date señala cuándo una versión dejará de ser una interfaz soportada.

## Ejemplo [1] · Anunciar retiro de v1 (fragmento de versions)

```yaml
- v: 1
  deprecation_date: 2027-01-01 00:00:00.000000+00:00
```

Avisar a consumidores y migrarlos antes de retirarla; no elimina automáticamente la relación.

### Resultado

dbt registra fecha y puede emitir avisos según proximidad/versión; mantener v2 definida.

## Para recordar

Avisar a consumidores y migrarlos antes de retirarla; no elimina automáticamente la relación.
