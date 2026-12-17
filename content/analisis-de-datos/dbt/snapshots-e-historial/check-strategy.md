---
titulo: Check strategy
orden: 30
busqueda:
  - Check strategy
  - Capturar cambios de nombre o país (snapshot alternativo)
plantilla: curso
---

## Explicación

Compara los valores de columnas elegidas cuando no hay timestamp fiable.

## Ejemplo [1] · Capturar cambios de nombre o país (snapshot alternativo)

```yaml
snapshots:
  - name: customer_check_history
    relation: source('shop','customers')
    config:
      unique_key: customer_id
      strategy: check
      check_cols: [name, country]
```

Usar check_cols explícitas evita cambios de historial por campos irrelevantes.

### Resultado

Primera ejecución crea cuatro versiones; cambiar name o country crea otra versión en la siguiente captura.

## Para recordar

Usar check_cols explícitas evita cambios de historial por campos irrelevantes.
