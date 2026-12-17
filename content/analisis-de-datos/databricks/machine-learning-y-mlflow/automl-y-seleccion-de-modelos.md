---
titulo: AutoML y selección de modelos
orden: 60
busqueda:
  - AutoML
  - hyperparameters
  - experiment
  - model selection
plantilla: curso
---

## Explicación

AutoML automatiza pruebas de candidatos y genera resultados de experimentación según configuración y disponibilidad. No sustituye la elección correcta de variable objetivo y evaluación.

## Ejemplo [1] · Comparar candidatos de regresión

1. Selecciona un dataset etiquetado y el objetivo numérico.
2. Configura un experimento AutoML compatible con una métrica y presupuesto.
3. Compara candidatos y valida el elegido en datos reservados.

### Resultado

Lista de candidatos con métricas, si la ejecución termina correctamente.

## Para recordar

No uses datos de validación para seleccionar y evaluar indefinidamente sin una prueba final.
