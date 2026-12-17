---
titulo: RLS estático
orden: 20
busqueda:
  - row level security
  - manage roles
  - view as
plantilla: curso
---

## Explicación

Row-level security restringe las filas accesibles a un rol mediante filtros DAX que se propagan por relaciones.

## Ejemplo [1] · Crear rol regional

1. Modelado > Administrar roles > Crear Espana.
2. En Clientes usa filtro `Clientes[Pais] = "Espana"`.
3. Ver como Espana.

### Resultado

Ventas 280 y dos pedidos visibles.

## Para recordar

Prueba con rol y como lector real en Service.
