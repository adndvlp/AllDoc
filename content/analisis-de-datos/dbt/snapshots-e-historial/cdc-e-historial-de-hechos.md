---
titulo: CDC e historial de hechos
orden: 70
busqueda:
  - CDC e historial de hechos
  - Elegir estrategia
plantilla: curso
---

## Explicación

CDC captura cambios de origen; un snapshot observa estados periódicamente y un incremental actualiza resultados según lógica.

## Ejemplo [1] · Elegir estrategia

```text
Cambio de país de cliente → snapshot SCD2
Corrección de importe → incremental con unique_key
Todos los eventos de cambio → CDC de origen
```

CDC captura cambios de origen.

### Resultado

Se preserva historial donde se necesita; el incremental por sí solo no guarda cada versión.

## Para recordar

No confundir un snapshot periódico con un log completo de eventos.
