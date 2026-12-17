---
titulo: COUNT_IF y agregación condicional
orden: 40
busqueda:
  - COUNT_IF y agregación condicional
  - medir tasa de finalización
plantilla: curso
---

## Explicación

COUNT_IF cuenta condiciones verdaderas; SUM de CASE permite construir métricas condicionadas.

## Ejemplo [1] · Medir tasa de finalización

```sql
SELECT COUNT_IF(STATUS='completed') AS COMPLETED, 100.0*SUM(IFF(STATUS='completed',1,0))/NULLIF(COUNT(*),0) AS PCT FROM ORDERS;
```

### Resultado

6 y 75%.

## Para recordar

Usa COALESCE si necesitas cero en lugar de NULL cuando no hay coincidencias.
