---
titulo: Automatización de reportes
orden: 80
busqueda:
  - Automatización de reportes
  - Obtener ingresos de un mes con intervalo semiabierto
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Un reporte repetible parametriza sus filtros, consulta datos, valida el resultado y exporta el resumen.

## Ejemplo [1] · Obtener ingresos de un mes con intervalo semiabierto

```python
from datetime import date
inicio, fin = date(2026,1,1), date(2026,2,1)
cur.execute("""SELECT COUNT(*), SUM(importe) FROM pedidos
WHERE estado=%s AND fecha >= %s AND fecha < %s""", ("completed",inicio,fin))
print(cur.fetchone())
```

Separar credenciales, SQL, transformación y presentación.

### Resultado

`(3, Decimal('1500.00'))`.

## Para recordar

Separar credenciales, SQL, transformación y presentación.

## Nota

Para automatizar, envolver en una función y programar su ejecución externamente; no incluir secretos en el reporte.
