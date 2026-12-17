---
titulo: One success
orden: 30
busqueda:
  - One success
  - Trigger rules y ramas
  - Continuar tras una fuente exitosa
plantilla: curso
---

## Explicación

one_success permite continuar si al menos un antecedente termina correctamente.

## Ejemplo [1] · Continuar tras una fuente exitosa

```python
a = EmptyOperator(task_id="fuente_a")
b = EmptyOperator(task_id="fuente_b")
[a,b] >> EmptyOperator(task_id="continuar", trigger_rule="one_success")
```

Úsalo solo si no necesitas resultados de todas las ramas.

### Resultado

continuar puede comenzar al completarse la primera fuente.

## Para recordar

No garantiza que el resto de antecedentes haya terminado.
