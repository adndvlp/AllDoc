---
titulo: Parámetros
orden: 10
busqueda:
  - Manage Parameters
  - parámetro
  - valor dinámico
plantilla: curso
---

## Explicación

Un parámetro es un valor configurable que otras consultas pueden usar para cambiar filtros, rutas u opciones sin editar toda la lógica.

## Ejemplo [1] · Filtrar por un umbral configurable

```powerquery
let Minimo = 150 in Table.SelectRows(Pedidos, each [importe] >= Minimo)
```

El valor Minimo se declara aparte del filtro.

### Resultado

Ids 102,104,105,107.

## Para recordar

Separa la configuración del código que la utiliza.
