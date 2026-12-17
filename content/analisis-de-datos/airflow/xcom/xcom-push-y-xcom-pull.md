---
titulo: xcom_push y xcom_pull
orden: 20
busqueda:
  - xcom_push y xcom_pull
  - XCom y almacenamiento de resultados
  - Compartir un identificador de lote
plantilla: curso
---

## Explicación

Permiten publicar y recuperar valores con claves explícitas desde el contexto de una tarea.

## Ejemplo [1] · Compartir un identificador de lote

```python
@task
def producir():
    get_current_context()["ti"].xcom_push(key="lote", value="2026-09-01")
@task
def consumir():
    ti = get_current_context()["ti"]
    print(ti.xcom_pull(task_ids="producir", key="lote"))
producir() >> consumir()
```

Declara también la dependencia al usar push/pull explícito.

### Resultado

consumir imprime 2026-09-01.

## Para recordar

Las claves pertenecen a la tarea y ejecución correspondientes.
