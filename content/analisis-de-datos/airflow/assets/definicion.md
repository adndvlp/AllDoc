---
titulo: Assets y dependencias entre DAGs
orden: 10
busqueda:
  - Definición
  - Assets y dependencias entre DAGs
  - Declarar producción y consumo
plantilla: curso
---

## Explicación

Un Asset identifica un recurso de datos; un evento de actualización puede programar DAGs consumidores.

## Ejemplo [1] · Declarar producción y consumo

```python
ventas = Asset("alldoc://ventas/pedidos")
# En el DAG productor, schedule=None:
EmptyOperator(task_id="publicar", outlets=[ventas])
# En otro archivo consumidor: schedule=[ventas] en su constructor DAG.
```

En ambos archivos declara el mismo Asset antes del constructor; EmptyOperator simula la publicación.

### Resultado

Un evento exitoso del productor habilita el consumidor activo.

## Para recordar

Asset no almacena el contenido de los datos: representa su identidad y eventos.
