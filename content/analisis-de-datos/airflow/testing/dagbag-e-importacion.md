---
titulo: DagBag e importación
orden: 40
busqueda:
  - DagBag e importación
  - Testing y debugging
  - Comprobar que un DAG es visible
plantilla: curso
---

## Explicación

DagBag fue una interfaz habitual en pruebas de importación de Airflow 2; en Airflow 3 conviene evitar depender de estructuras internas.

## Ejemplo [1] · Comprobar que un DAG es visible

```bash
airflow dags list
airflow dags list-import-errors
```

En Airflow 2.10 puedes usar DagBag.import_errors en pruebas de estructura; no lo trates como API pública estable de Airflow 3.

### Resultado

El dag_id esperado figura en la lista y no hay errores de importación.

## Para recordar

Prefiere interfaces públicas para pruebas que deban sobrevivir actualizaciones.
