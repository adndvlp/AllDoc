---
titulo: Coerción, ANSI y sensibilidad a mayúsculas
orden: 30
busqueda:
  - Coerción
  - ANSI y sensibilidad a mayúsculas
  - consultar configuración
  - tipos y conversiones
plantilla: curso
---

## Explicación

Spark puede convertir tipos implícitamente. ANSI controla errores aritméticos y conversiones; caseSensitive afecta resolución de nombres.

## Ejemplo [1] · Consultar configuración

```python
print(spark.conf.get("spark.sql.ansi.enabled"))
print(spark.conf.get("spark.sql.caseSensitive"))
```

### Resultado

En la sesión preparada: true y false.

## Para recordar

No confíes en conversiones implícitas para datos críticos.
