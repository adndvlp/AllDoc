---
titulo: Hooks de proyecto
orden: 70
busqueda:
  - Hooks de proyecto
  - Registrar el inicio (dbt_project.yml)
plantilla: curso
---

## Explicación

on-run-start y on-run-end ejecutan acciones globales de ciertos comandos.

## Ejemplo [1] · Registrar el inicio (dbt_project.yml)

```yaml
on-run-start:
  - "{{ log('Inicio del proyecto', info=true) }}"
```

Se ejecutan por invocación, no por cada fila ni necesariamente por cada nodo.

### Resultado

Se registra el mensaje al iniciar un comando que ejecuta el hook; no modifica datos.

## Para recordar

Se ejecutan por invocación, no por cada fila ni necesariamente por cada nodo.
