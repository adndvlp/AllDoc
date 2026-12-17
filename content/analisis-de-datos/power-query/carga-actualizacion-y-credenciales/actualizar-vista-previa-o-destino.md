---
titulo: Actualizar vista previa o destino
orden: 30
busqueda:
  - Refresh Preview
  - Refresh All
  - actualizar datos
plantilla: curso
---

## Explicación

Actualizar vista previa consulta datos para el editor; actualizar el destino vuelve a procesar las consultas que lo alimentan.

## Ejemplo [1] · Comprobar cambios de origen

1. Crea una consulta de prueba con #table({"id"},{{1},{2}}) y cárgala
2. Edita el origen literal para incluir {3}
3. Observa la vista previa y aplica o carga los cambios

En una fuente externa, modificar el archivo y actualizar produce un efecto equivalente.

### Resultado

Vista previa: 3 filas; después de aplicar, destino: 3 filas.

## Para recordar

La vista previa y los datos cargados pueden estar en estados diferentes.
