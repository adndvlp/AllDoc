---
titulo: Metadata Database
orden: 50
busqueda:
  - Metadata Database
  - Arquitectura y componentes
  - Comprobar conectividad de metadatos
plantilla: curso
---

## Explicación

Conserva DAG Runs, estados de tareas, configuración y otros metadatos de orquestación.

## Ejemplo [1] · Comprobar conectividad de metadatos

```bash
airflow db check
```

No consulta los pedidos de negocio.

### Resultado

Comprobación correcta si la base está accesible.

## Para recordar

No es tu data warehouse.
