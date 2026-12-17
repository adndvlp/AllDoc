---
titulo: airflow dags test y dag.test()
orden: 60
busqueda:
  - airflow dags test y dag.test()
  - Testing y debugging
  - Probar un DAG completo
plantilla: curso
---

## Explicación

Ejecutan localmente un flujo completo para depurar dependencias y código.

## Ejemplo [1] · Probar un DAG completo

```bash
airflow dags test ventas_manual 2026-09-01
```

Para Python también existe demo.test() bajo if __name__ == "__main__" en el archivo de DAG.

### Resultado

La tarea inicio termina success si el entorno está correcto.

## Para recordar

Las tareas pueden tener efectos secundarios reales aunque estés probando.
