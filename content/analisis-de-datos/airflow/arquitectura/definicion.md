---
titulo: Arquitectura y componentes
orden: 10
busqueda:
  - Definición
  - Arquitectura y componentes
  - Seguir un pedido desde el grafo hasta su ejecución
plantilla: curso
---

## Explicación

Los componentes de Airflow separan definición, planificación, ejecución, estado y acceso web.

## Ejemplo [1] · Seguir un pedido desde el grafo hasta su ejecución

1. Activa un DAG de prueba.
2. Dispara una ejecución.
3. Abre Grid y Logs.

La UI lee estados persistidos y logs; no ejecuta directamente la lógica de negocio.

### Resultado

Se observa un DAG Run y sus instancias de tarea.

## Para recordar

El scheduler decide; el executor coordina; los workers ejecutan.
