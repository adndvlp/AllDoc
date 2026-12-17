---
titulo: Exportar y automatizar reportes
orden: 50
busqueda:
  - Exportar y automatizar reportes
  - Generar CSV sin crear un archivo
plantilla: curso
---

## Explicación

Separa extracción, cálculo y exportación; parametriza fechas y usa rutas controladas.

## Ejemplo [1] · Generar CSV sin crear un archivo

```python probar
import pandas as pd
s=select(pedidos.c.id,pedidos.c.monto).where(pedidos.c.estado=="completed").order_by(pedidos.c.id)
print(pd.read_sql_query(s,engine).to_csv(index=False).strip())
```

Un reporte reproducible usa filtros explícitos.

### Resultado · Ver resultado

```text
id,monto
101,100
102,200
103,200
105,300
106,100
```

## Para recordar

Un reporte reproducible usa filtros explícitos.
