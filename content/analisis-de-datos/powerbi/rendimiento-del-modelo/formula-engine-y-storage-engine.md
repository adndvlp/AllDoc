---
titulo: Formula Engine y Storage Engine
orden: 30
busqueda:
  - formula engine
  - storage engine
  - dax performance
plantilla: curso
---

## Explicación

El Formula Engine coordina lógica DAX; el Storage Engine recupera/agrega datos desde el almacenamiento o el origen según modo.

## Ejemplo [1] · Examinar tiempos

1. Conecta DAX Studio al PBIX abierto.
2. Activa Server Timings y ejecuta `EVALUATE SUMMARIZECOLUMNS(Productos[Categoria], "Ventas", [Ventas])`.

### Resultado

Dos resultados 650/450 y tiempos según caché/equipo.

## Para recordar

No toda fórmula lenta se arregla con el mismo cambio.

## Nota

DAX Studio es externo; requiere instalación y permiso de conexión.
