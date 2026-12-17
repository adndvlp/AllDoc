---
titulo: Testing y debugging
orden: 10
busqueda:
  - Definición
  - Testing y debugging
  - Detectar un error de importación
plantilla: curso
---

## Explicación

Las pruebas verifican importación, estructura, lógica de tareas e integración con servicios.

## Ejemplo [1] · Detectar un error de importación

```bash
airflow dags list-import-errors
```

Si aparece un error, corrígelo antes de probar ejecuciones.

### Resultado

Sin errores se muestra una lista vacía o mensaje equivalente.

## Para recordar

Prueba primero la lógica aislada y luego el DAG completo.
