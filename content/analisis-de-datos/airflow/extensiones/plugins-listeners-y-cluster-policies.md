---
titulo: Plugins, listeners y cluster policies
orden: 60
busqueda:
  - Plugins, listeners y cluster policies
  - Extensiones y APIs
  - Comprobar políticas de un entorno
plantilla: curso
---

## Explicación

Plugins integran extensiones; listeners observan eventos; cluster policies aplican reglas organizacionales a DAGs y tareas.

## Ejemplo [1] · Comprobar políticas de un entorno

```bash
airflow plugins
```

Para aplicar una política, registra una que exija tags o asigne un pool a tareas y valida importación en staging.

### Resultado

Muestra plugins reconocidos por el entorno.

## Para recordar

El alcance y momento de ejecución son distintos; usa la interfaz soportada de cada uno.
