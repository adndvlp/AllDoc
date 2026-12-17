---
titulo: CLI y validación
orden: 30
busqueda:
  - CLI y validación
  - validar un proyecto
  - pipelines declarativos
plantilla: curso
---

## Explicación

`spark-pipelines init`, `run` y `dry-run` inicializan, ejecutan o validan un proyecto SDP. La configuración fija código, catálogo y destinos.

## Ejemplo [1] · Validar un proyecto

```bash
spark-pipelines dry-run
```

### Resultado

Se valida el grafo/configuración del proyecto sin materializar sus resultados.

## Para recordar

Primero valida en un catálogo aislado; la ejecución crea o actualiza datasets.

## Nota

Terminal: ejecutar desde un proyecto creado con spark-pipelines init y configurado según la guía oficial de Spark 4.1.
