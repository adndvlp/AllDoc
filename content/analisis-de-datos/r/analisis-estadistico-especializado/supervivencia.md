---
titulo: Supervivencia
orden: 40
busqueda:
  - survival
  - Kaplan Meier
  - censura
  - Cox
plantilla: curso
---

## Explicación

El análisis de supervivencia estudia tiempo hasta un evento y permite considerar observaciones censuradas.

## Ejemplo [1] · Crear respuesta de tiempo a evento

```r
survival::Surv(time = c(2, 4, 5), event = c(1, 0, 1))
```

event=0 representa censura derecha. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Tres tiempos: 2, 4+ y 5; el signo + indica censura.

## Para recordar

Una observación censurada no equivale a un evento observado.

## Nota

Requiere survival; survfit ajusta curvas y coxph modelos de riesgos proporcionales.
