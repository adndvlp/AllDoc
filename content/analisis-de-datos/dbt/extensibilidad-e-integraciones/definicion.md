---
titulo: Extensibilidad e integraciones
orden: 10
busqueda:
  - Extensibilidad e integraciones
  - Integrar una tienda
plantilla: curso
---

## Explicación

dbt se integra con herramientas de ingestión, orquestación, calidad y consumo mediante modelos, artefactos, APIs y adaptadores.

## Ejemplo [1] · Integrar una tienda

```text
Fivetran/Airbyte → raw → dbt → marts → Power BI/Tableau/Looker/Metabase
```

dbt se integra con herramientas de ingestión, orquestación, calidad y consumo mediante modelos, artefactos, APIs y adaptadores.

### Resultado

Los dashboards consultan relaciones publicadas; dbt no realiza la extracción de APIs por defecto.

## Para recordar

Separar responsabilidades: carga, transformación, validación y consumo.
