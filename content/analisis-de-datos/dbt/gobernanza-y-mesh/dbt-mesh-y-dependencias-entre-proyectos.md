---
titulo: dbt Mesh y dependencias entre proyectos
orden: 70
busqueda:
  - dbt Mesh y dependencias entre proyectos
  - Declarar proyecto productor (dependencies.yml del consumidor)
plantilla: curso
---

## Explicación

Mesh divide dominios en proyectos y permite consumir modelos públicos sin incorporar todo el código productor.

## Ejemplo [1] · Declarar proyecto productor (dependencies.yml del consumidor)

```yaml
projects:
  - name: finance_project
```

Requiere plataforma, permisos, metadatos y plan compatibles.

### Resultado

El consumidor puede resolver interfaces públicas del productor si ambos están configurados en Mesh.

## Para recordar

Requiere plataforma, permisos, metadatos y plan compatibles.
