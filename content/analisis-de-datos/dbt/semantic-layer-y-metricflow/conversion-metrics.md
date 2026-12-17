---
titulo: Conversion metrics
orden: 100
busqueda:
  - Conversion metrics
  - Definir conversión de visita a compra
plantilla: curso
---

## Explicación

Miden qué proporción de entidades con evento base realiza un evento posterior dentro de una ventana.

## Ejemplo [1] · Definir conversión de visita a compra

```text
Datos ilustrativos: visitas A día 1, B día 1; compra A día 2.
Entidad: usuario; base: visita; conversión: compra; ventana: 7 días.
```

Miden qué proporción de entidades con evento base realiza un evento posterior dentro de una ventana.

### Resultado

1 de 2 usuarios convierte: 50%. No hay tabla de visitas en el dataset base; ejemplo conceptual de la métrica.

## Para recordar

Definir la entidad, orden temporal, ventana y criterio de conteo.

## Nota

La especificación YAML de conversion difiere por versión; consultar referencia oficial antes de implementarla.
