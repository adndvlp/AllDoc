---
titulo: Inlets, outlets y metadatos
orden: 20
busqueda:
  - Inlets, outlets y metadatos
  - Assets y dependencias entre DAGs
  - Adjuntar conteo al evento
plantilla: curso
---

## Explicación

outlets declara qué assets actualiza una tarea; inlets permite consultar metadatos de entradas.

## Ejemplo [1] · Adjuntar conteo al evento

```python
ventas = Asset("alldoc://ventas/pedidos")
@task(outlets=[ventas])
def publicar():
    ctx = get_current_context()
    ctx["outlet_events"][ventas].extra = {"row_count": 5}
publicar()
```

El ejemplo simula la publicación; el CSV de laboratorio contiene cinco filas.

### Resultado

El evento incluye row_count=5 si la tarea termina success.

## Para recordar

Solo declara éxito del asset después de que el dato esté realmente disponible.
