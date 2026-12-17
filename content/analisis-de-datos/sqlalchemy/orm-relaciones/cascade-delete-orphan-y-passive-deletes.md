---
titulo: cascade, delete-orphan y passive_deletes
orden: 70
busqueda:
  - cascade, delete-orphan y passive_deletes
  - Inspeccionar cascada actual
plantilla: curso
---

## Explicación

cascade decide qué operaciones ORM se propagan; delete-orphan elimina entidades dependientes retiradas de la relación apropiada. passive_deletes delega parte del trabajo en la base.

## Ejemplo [1] · Inspeccionar cascada actual

```python probar
rel=inspect(Cliente).relationships.pedidos
print(sorted(rel.cascade),rel.passive_deletes)
```

Configura las cascadas según el ciclo de vida real de las entidades.

### Resultado · Ver resultado

['merge', 'save-update'] False

## Para recordar

Configura las cascadas según el ciclo de vida real de las entidades.

## Nota

Requiere la preparación ORM de Datos compartidos. El dataset no configura borrado en cascada. Para usarlo, coordina ondelete de la FK con cascade y passive_deletes.
