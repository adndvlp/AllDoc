---
titulo: Filter, Select y Formula In-DB
orden: 30
busqueda:
  - Bases de datos e In-Database
  - Filter, Select y Formula In-DB
  - Calcular impuesto
plantilla: curso
---

## Explicación

Filtran, proyectan o calculan campos mediante expresiones compatibles con el motor remoto.

## Ejemplo [1] · Calcular impuesto

1. Connect In-DB a pedidos → Filter In-DB status='completed' → Formula In-DB crea tax con amount*0.16 → Select In-DB order_id,tax.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

101:16; 6 filas.

## Para recordar

La sintaxis SQL del motor no es la sintaxis de Formula local.
