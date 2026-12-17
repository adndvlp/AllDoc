---
titulo: Variables, targets y configuración YAML
orden: 40
busqueda:
  - bundle targets
  - variables
  - YAML
  - environments
plantilla: curso
---

## Explicación

Los targets permiten variar configuración por entorno; variables parametrizan valores como catálogo y tamaño. YAML representa recursos y dependencias declarativas.

## Ejemplo [1] · Definir una variable por entorno

```yaml
bundle:
  name: alldoc_lab
variables:
  catalog:
    default: main
targets:
  dev:
    mode: development
    variables:
      catalog: lab_catalog
```

### Resultado

Configuración con variable catalog=lab_catalog al seleccionar dev.

## Para recordar

Separa nombres de entorno de lógica del pipeline.

## Nota

Fragmento de databricks.yml; reemplaza catálogos por los autorizados. Un bundle funcional añade resources y archivos.
