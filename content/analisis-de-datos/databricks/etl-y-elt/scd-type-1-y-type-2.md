---
titulo: SCD Type 1 y Type 2
orden: 60
busqueda:
  - slowly changing dimensions
  - SCD1
  - SCD2
  - valid_from
  - valid_to
plantilla: curso
---

## Explicación

SCD1 reemplaza atributos sin historial; SCD2 conserva versiones con vigencias para reconstruir el pasado.

## Ejemplo [1] · Representar un cambio de país

1. El cliente 1 tiene MX vigente desde 2026-01-01.
2. El 2026-10-01 cambia a US.
3. En SCD1 actualiza a US; en SCD2 cierra la vigencia de MX en 2026-10-01 y crea una fila US desde ese día.

### Resultado

SCD1 conserva una fila; SCD2 dos, con intervalos de vigencia no solapados.

## Para recordar

SCD2 necesita identificar la versión vigente y evitar solapamientos.
