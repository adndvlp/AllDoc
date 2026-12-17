---
titulo: Riesgo relativo
orden: 40
busqueda:
  - relative_risk
  - risk
  - ratio
plantilla: curso
---

## Explicación

Divide el riesgo del grupo expuesto entre el riesgo del control.

## Ejemplo [1] · Comparar conversión B frente a A

```python probar
r = stats.contingency.relative_risk(exposed_cases=60, exposed_total=200, control_cases=40, control_total=200)
print(round(r.relative_risk, 3))
```

B tiene 1.5 veces la tasa de A.

### Resultado

```text
1.5
```

## Para recordar

RR=1 significa igualdad de riesgos observados.
