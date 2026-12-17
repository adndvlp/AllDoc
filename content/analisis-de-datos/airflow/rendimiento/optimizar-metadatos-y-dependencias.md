---
titulo: Optimizar metadatos y dependencias
orden: 40
busqueda:
  - Optimizar metadatos y dependencias
  - Rendimiento y buenas prácticas
  - Investigar scheduler lento
plantilla: curso
---

## Explicación

La retención, índices administrados, conexiones y tamaño de DAGs afectan los componentes de Airflow.

## Ejemplo [1] · Investigar scheduler lento

1. Mide tiempo de parsing y retraso de scheduling.
2. Comprueba conexiones y carga de la metadata DB.
3. Revisa DAGs con miles de tareas o mapeos.
4. Ajusta retención o límites siguiendo la guía oficial.

La optimización concreta depende del entorno.

### Resultado

Se identifica un cuello de botella medible antes de cambiar configuración.

## Para recordar

No modifiques directamente tablas internas desde DAGs.
