---
titulo: Gobernanza y Mesh
orden: 10
busqueda:
  - Gobernanza y Mesh
  - Asignar propietario de un dominio (models/groups.yml)
plantilla: curso
---

## Explicación

La gobernanza establece responsables, interfaces y permisos para que modelos compartidos se usen con confianza.

## Ejemplo [1] · Asignar propietario de un dominio (models/groups.yml)

```yaml
groups:
  - name: finance
    owner:
      name: Finance Analytics
      email: finance@example.com
```

Access de dbt controla referencias en proyectos, no sustituye GRANT del warehouse.

### Resultado

El grupo finance queda disponible para asignar modelos; datos de contacto ficticios.

## Para recordar

Access de dbt controla referencias en proyectos, no sustituye GRANT del warehouse.
