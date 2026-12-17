---
titulo: Documentación y linaje
orden: 10
busqueda:
  - Documentación y linaje
  - Describir el mart
plantilla: curso
---

## Explicación

La documentación asocia explicaciones y metadatos a modelos, fuentes y columnas; el DAG muestra cómo se relacionan.

## Ejemplo [1] · Describir el mart

```yaml
models:
  - name: customer_revenue
    description: Una fila por cliente con ingresos de pedidos completados
    columns:
      - name: revenue
        description: Suma de importes completados, cero sin pedidos
```

Documentar el significado de la fila y de cada métrica, no solo repetir el nombre.

### Resultado

La descripción queda disponible en manifest y docs.

## Para recordar

Documentar el significado de la fila y de cada métrica, no solo repetir el nombre.
