---
titulo: Materialización y costo de lectura
orden: 20
busqueda:
  - Materialización y costo de lectura
  - Elegir materializaciones
plantilla: curso
---

## Explicación

Una vista difiere cálculo a consumidores; una tabla persiste resultados; un incremental limita reprocesamiento si se diseña correctamente.

## Ejemplo [1] · Elegir materializaciones

```text
stg_orders: view
fct_orders: table
inc_orders: incremental
```

Una vista difiere cálculo a consumidores.

### Resultado

Staging ligero, hechos persistidos e incremental para actualizaciones; validar tiempos reales antes de cambiar.

## Para recordar

Elegir según costo de construcción, lectura y frescura requerida.
