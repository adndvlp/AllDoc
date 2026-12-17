---
titulo: AMP y Original Engine
orden: 20
busqueda:
  - Rendimiento y dependencias
  - AMP y Original Engine
  - Comparar motores
plantilla: curso
---

## Explicación

AMP usa procesamiento multihilo; Original Engine es el motor tradicional. Algunas herramientas y ordenamientos difieren.

## Ejemplo [1] · Comparar motores

1. Ejecuta clientes/pedidos Join con cada motor disponible; añade Sort por order_id al resultado J.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

8 filas en ambos y orden explícito 101–108 tras Sort.

## Para recordar

No presupongas que el orden de un resultado de Join es estable.

## Nota

Rank y Control Container requieren AMP; usa Engine Compatibility Mode cuando proceda.
