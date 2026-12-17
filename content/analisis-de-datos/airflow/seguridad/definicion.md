---
titulo: Seguridad
orden: 10
busqueda:
  - Definición
  - Seguridad
  - Separar acceso de lectura y operación
plantilla: curso
---

## Explicación

La seguridad de Airflow protege acceso a UI/API, credenciales, código ejecutable y recursos externos.

## Ejemplo [1] · Separar acceso de lectura y operación

1. Configura un auth manager apropiado.
2. Crea un rol o identidad con permiso de lectura.
3. Comprueba que puede consultar DAGs pero no dispararlos ni editarlos.

La forma exacta de RBAC depende del auth manager.

### Resultado

Las acciones de operación se deniegan para esa identidad.

## Para recordar

Quien puede desplegar DAGs puede ejecutar código; trata esa capacidad como privilegiada.
