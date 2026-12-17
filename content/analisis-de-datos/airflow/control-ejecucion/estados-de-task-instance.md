---
titulo: Estados de Task Instance
orden: 60
busqueda:
  - Estados de Task Instance
  - Control de ejecución y recuperación
  - Observar un antecedente fallido
plantilla: curso
---

## Explicación

scheduled, queued, running, success, failed, skipped, upstream_failed, up_for_retry, deferred y up_for_reschedule describen fases diferentes.

## Ejemplo [1] · Observar un antecedente fallido

```python
@task(retries=0)
def falla():
    raise ValueError("inválido")
falla() >> EmptyOperator(task_id="despues")
```

Revisa ambos estados en Grid.

### Resultado

falla queda failed; despues queda upstream_failed con la regla predeterminada.

## Para recordar

Distingue un fallo propio de un fallo de un antecedente.
