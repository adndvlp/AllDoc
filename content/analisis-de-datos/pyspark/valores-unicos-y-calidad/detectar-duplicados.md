---
titulo: Detectar duplicados
orden: 20
busqueda:
  - Detectar duplicados
  - detectar emails repetidos
  - valores unicos y calidad
plantilla: curso
---

## Explicación

Agrupa por la clave de negocio y filtra los conteos mayores a uno.

## Ejemplo [1] · Detectar emails repetidos

```python
leads.groupBy("email").count().where(F.col("count")>1).show()
```

### Resultado

ana@demo.test,2.

## Para recordar

Una clave técnica única no impide duplicados de negocio.
