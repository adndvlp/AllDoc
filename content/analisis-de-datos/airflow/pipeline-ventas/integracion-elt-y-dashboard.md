---
titulo: Integración ELT y dashboard
orden: 30
busqueda:
  - Integración ELT y dashboard
  - Pipeline de ventas de extremo a extremo
  - Construir el grafo de producción
plantilla: curso
---

## Explicación

Un flujo ELT puede cargar datos crudos al warehouse, ejecutar dbt, comprobar calidad y emitir un evento para consumo.

## Ejemplo [1] · Construir el grafo de producción

```python
raw = EmptyOperator(task_id="cargar_raw")
modelos = EmptyOperator(task_id="dbt_build")
validar = EmptyOperator(task_id="validar_modelos")
publicar = EmptyOperator(task_id="publicar", outlets=[Asset("alldoc://ventas/modelos")])
raw >> modelos >> validar >> publicar
```

Son placeholders de orquestación, no una carga real. Sustitúyelos por los operators e integraciones de las fichas anteriores.

### Resultado

El grafo tiene cuatro etapas; el evento se emite al finalizar la última.

## Para recordar

Publica el asset solo tras validar los modelos.
