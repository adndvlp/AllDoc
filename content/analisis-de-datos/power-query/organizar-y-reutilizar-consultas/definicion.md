---
titulo: Organizar y reutilizar consultas
orden: 10
busqueda:
  - query groups
  - staging
  - referencias
plantilla: curso
---

## Explicación

Las consultas se pueden dividir por etapas, nombrar y reutilizar para separar extracción, limpieza y salida.

## Ejemplo [1] · Crear una salida a partir de Pedidos

```powerquery
Table.SelectRows(Pedidos, each [estado] = "completado")
```

Crea una nueva consulta llamada PedidosValidos; su referencia sigue usando Pedidos.

### Resultado

5 filas de pedidos completados.

## Para recordar

Una consulta intermedia puede alimentar varias salidas sin cargarla como tabla final.
