---
titulo: Administrar parámetros
orden: 20
busqueda:
  - Manage Parameters
  - New Parameter
plantilla: curso
---

## Explicación

El editor permite crear parámetros con nombre, tipo, valor actual y valores sugeridos.

## Ejemplo [1] · Crear un parámetro de importe

1. Inicio > Administrar parámetros > Nuevo parámetro
2. Nómbralo ImporteMinimo, tipo Número decimal, valor actual 150
3. Crea una consulta con Table.SelectRows(Pedidos, each [importe] >= ImporteMinimo)
4. Cambia el valor a 200

El filtro utiliza el valor actual del parámetro.

### Resultado

Con 150: 4 filas; con 200: ids 102 y 107.

## Para recordar

El tipo del parámetro debe coincidir con el campo o función que lo usa.
