---
titulo: Exportar CSV, JSON, Excel y SQL
orden: 80
busqueda:
  - exportar
  - cargar datos
  - persistencia
plantilla: curso
---

## Explicación

El resultado limpio puede persistirse mediante to_csv, to_json, to_excel o to_sql, según el destino.

## Ejemplo [1] · Exportar un resumen a CSV

```python probar
import pandas as pd
r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
r.raise_for_status()
df = pd.DataFrame(r.json()["data"])
print(df[["id", "amount"]].to_csv(index=False))
```

Conserva tipos, encoding y claves de identificación.

### Resultado

CSV con encabezado id,amount y cuatro filas: 101,800; 102,300; 103,1200; 104,450. Sin escribir archivo.

## Para recordar

Conserva tipos, encoding y claves de identificación.
