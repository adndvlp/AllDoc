---
titulo: Entrenamiento, evaluación e inferencia
orden: 20
busqueda:
  - training
  - evaluation
  - inference
  - sklearn
  - XGBoost
  - MLlib
plantilla: curso
---

## Explicación

Entrenar ajusta parámetros; evaluar estima calidad con datos reservados; inferir genera predicciones sobre entradas nuevas. scikit-learn, XGBoost y Spark MLlib cubren distintos escenarios.

## Ejemplo [1] · Entrenar una regresión mínima

```python
from sklearn.linear_model import LinearRegression
m=LinearRegression().fit([[1],[2],[3]],[10,20,30])
print(round(m.predict([[4]])[0],2))
```

### Resultado

40.00.

## Para recordar

Evita leakage: no uses información futura como variable de entrenamiento.

## Nota

Ejemplo sintético de API, no evaluación estadística de un modelo real; requiere scikit-learn.
