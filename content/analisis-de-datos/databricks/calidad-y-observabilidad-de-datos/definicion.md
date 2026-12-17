---
titulo: Calidad y observabilidad de datos
orden: 10
busqueda:
  - data quality
  - observability
  - checks
plantilla: curso
---

## Explicación

La calidad verifica si los datos cumplen reglas de negocio. La observabilidad ayuda a detectar cambios, fallos y retrasos en los productos de datos.

## Ejemplo [1] · Comprobar calidad de identificadores

```sql
SELECT COUNT(*) AS filas,COUNT(DISTINCT order_id) AS ids,COUNT_IF(order_id IS NULL) AS nulos FROM orders;
```

### Resultado

filas=8, ids=8, nulos=0.

## Para recordar

Una consulta exitosa no demuestra que los datos sean correctos.
