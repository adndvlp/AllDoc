---
titulo: Catalyst, AQE y Photon
orden: 20
busqueda:
  - Catalyst
  - adaptive query execution
  - AQE
  - Photon
plantilla: curso
---

## Explicación

Catalyst optimiza planes Spark SQL; Adaptive Query Execution ajusta decisiones usando estadísticas de ejecución. Photon es un motor nativo que acelera operaciones compatibles.

## Ejemplo [1] · Comparar planes y ejecución

1. Ejecuta una agregación representativa.
2. Abre Query Profile o Spark UI.
3. Observa operadores y si se empleó Photon donde se indique.

### Resultado

Se obtiene evidencia del motor y plan ejecutado, no una mejora supuesta.

## Para recordar

Photon no acelera necesariamente toda UDF ni toda operación.
