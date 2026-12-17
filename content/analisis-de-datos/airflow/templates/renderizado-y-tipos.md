---
titulo: Renderizado y tipos
orden: 40
busqueda:
  - Renderizado y tipos
  - Templates Jinja y macros
  - Recibir un entero en PythonOperator
plantilla: curso
---

## Explicación

render_template_as_native_obj permite conservar tipos nativos en campos templados cuando corresponda.

## Ejemplo [1] · Recibir un entero en PythonOperator

```python
# En el encabezado: render_template_as_native_obj=True
def ver(valor):
    print(type(valor).__name__, valor)
PythonOperator(task_id="tipo", python_callable=ver, op_kwargs={"valor": "{{ 2 + 3 }}"})
```

Sin renderizado nativo, ese campo se renderiza normalmente como texto.

### Resultado

El log muestra int 5.

## Para recordar

El resultado de una plantilla puede ser texto o un objeto según configuración.
