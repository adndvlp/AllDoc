---
titulo: Replication, Failover y Disaster Recovery
orden: 50
busqueda:
  - Replication, Failover y Disaster Recovery
  - planificar una prueba de continuidad
plantilla: curso
---

## Explicación

Los replication/failover groups replican objetos compatibles y permiten promover secundarios cuando corresponde; DR define objetivos de pérdida (RPO) y recuperación (RTO).

## Ejemplo [1] · Planificar una prueba de continuidad

1. Define RPO/RTO y selecciona cuentas de origen/destino compatibles.
2. Configura grupo de replicación o failover y refresco.
3. Comprueba sincronización y realiza una promoción solo en un entorno aislado.
4. Verifica accesos, datos y aplicaciones.

### Resultado

Medición de tiempo y pérdida efectiva respecto a los objetivos; no se presume conmutación automática.

## Para recordar

Replica no significa copia instantánea; practica failover y failback sin afectar producción.

## Nota

Requiere administración, edición y regiones compatibles.
