---
titulo: Compute policies, instance pools y access modes
orden: 40
busqueda:
  - compute policy
  - instance pool
  - standard
  - dedicated
  - access mode
plantilla: curso
---

## Explicación

Las policies limitan configuraciones; los pools reutilizan instancias en compute clásico compatible. Access modes determinan aislamiento y capacidades de acceso.

## Ejemplo [1] · Limitar compute de laboratorio

1. Crea una policy que restrinja tipos de nodos y máximos workers.
2. Asigna la policy al grupo de laboratorio.
3. Intenta elegir una configuración fuera del límite.

### Resultado

La configuración no permitida se bloquea o no aparece.

## Para recordar

El modo de acceso afecta compatibilidad de librerías y APIs.

## Nota

Pools y opciones de nodos dependen del proveedor y tipo de compute.
