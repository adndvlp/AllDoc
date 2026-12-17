---
titulo: Macros
orden: 30
busqueda:
  - Macros
  - Templates Jinja y macros
  - Calcular la fecha anterior
plantilla: curso
---

## Explicación

macros contiene utilidades disponibles durante el renderizado Jinja.

## Ejemplo [1] · Calcular la fecha anterior

```python
BashOperator(task_id="ayer", bash_command="echo $DIA", env={"DIA": "{{ macros.ds_add(ds, -1) }}"})
```

Requiere un run con ds definido.

### Resultado

Para ds=2026-09-01 muestra 2026-08-31.

## Para recordar

Las macros operan sobre valores del contexto, no sobre filas de tu base.
