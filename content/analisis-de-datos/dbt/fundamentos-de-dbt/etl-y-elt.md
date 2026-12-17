---
titulo: ETL y ELT
orden: 20
busqueda:
  - ETL y ELT
  - Ubicar dbt en el flujo
plantilla: curso
---

## Explicación

ETL transforma antes de cargar; ELT carga primero y transforma dentro de la plataforma. dbt suele ocupar la T de ELT.

## Ejemplo [1] · Ubicar dbt en el flujo

```text
API → ingestor → raw.orders → dbt → fct_orders → BI
```

ETL transforma antes de cargar.

### Resultado

Los datos llegan a raw antes de que dbt ejecute SQL.

## Para recordar

La extracción y carga normalmente las realiza otra herramienta.
