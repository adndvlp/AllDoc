---
titulo: Servicios administrados
orden: 80
busqueda:
  - Servicios administrados
  - Despliegue y administración
  - Evaluar un despliegue administrado
plantilla: curso
---

## Explicación

MWAA, Cloud Composer y Astro administran parte de la infraestructura con restricciones y versiones propias.

## Ejemplo [1] · Evaluar un despliegue administrado

1. Verifica versiones de Airflow y providers admitidas.
2. Comprueba mecanismo de entrega de DAGs, redes, secretos y logs.
3. Ejecuta ventas_manual como prueba.

Consulta documentación específica del producto antes de migrar.

### Resultado

El DAG se registra y ejecuta si cumple los requisitos del servicio.

## Para recordar

La portabilidad del DAG no implica idénticas opciones de administración.
