---
titulo: Atomicidad y recuperación
orden: 70
busqueda:
  - Atomicidad y recuperación
  - Ingeniería de pipelines
  - Publicar un archivo local de forma atómica
plantilla: curso
---

## Explicación

Una carga atómica evita publicar resultados parciales; los efectos secundarios deben poder recuperarse o compensarse.

## Ejemplo [1] · Publicar un archivo local de forma atómica

```python
@task
def publicar():
    final = Path("/tmp/alldoc_airflow/ventas.txt")
    temporal = final.with_suffix(".tmp")
    temporal.write_text("3000\n")
    temporal.replace(final)
publicar()
```

Para esta demostración local y un único escritor, el reemplazo ocurre en el mismo filesystem. En cloud utiliza las garantías del servicio.

### Resultado

El destino final contiene 3000 después del reemplazo.

## Para recordar

Confirma juntos los cambios que deban permanecer consistentes.
