---
titulo: case_when
orden: 20
busqueda:
  - CASE WHEN
  - segmentación
  - condiciones
plantilla: curso
---

## Explicación

`case_when()` clasifica con varias condiciones; gana la primera verdadera.

## Ejemplo [1] · Clasificar pedidos

```r probar
pedidos |> mutate(nivel = case_when(
  monto >= 200 ~ "alto", monto >= 100 ~ "medio",
  .default = "bajo")) |> pull(nivel)
```

Cada condición se evalúa por fila.

### Resultado

`c("medio", "alto", "alto", "medio", "bajo", "medio")`.

## Para recordar

Coloca las condiciones más específicas primero y define `.default`.
