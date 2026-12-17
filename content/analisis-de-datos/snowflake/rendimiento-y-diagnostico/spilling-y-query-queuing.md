---
titulo: Spilling y Query Queuing
orden: 70
busqueda:
  - Spilling y Query Queuing
  - diagnosticar un join pesado
plantilla: curso
---

## Explicación

Spilling ocurre cuando datos intermedios desbordan memoria a almacenamiento; queuing indica espera por recursos u otros factores.

## Ejemplo [1] · Diagnosticar un join pesado

1. En Query Profile localiza bytes spilled to local/remote storage.
2. Compara filas de entrada y salida del join.
3. En Query History revisa tiempos de cola.

### Resultado

Evidencia para reducir cardinalidad, ajustar tamaño o separar workloads.

## Para recordar

Revisa volumen intermedio y concurrencia antes de aumentar tamaño.
