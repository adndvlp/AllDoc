---
titulo: gspread y pandas
orden: 60
busqueda:
  - gspread y pandas
  - leer productos con python
plantilla: curso
---

## Explicación

gspread facilita acceso a Sheets y pandas permite transformar los registros en DataFrames.

## Ejemplo [1] · Leer productos con Python

```python
import gspread
import pandas as pd
gc = gspread.service_account(filename='credenciales.json')
ws = gc.open_by_key(sheet_id).worksheet('Productos')
df = pd.DataFrame(ws.get_all_records())
print(df[['id','precio']].to_string(index=False))
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Cuatro filas: P1 100, P2 300, P3 200, P4 500. Requiere pip install gspread pandas, credenciales válidas y archivo compartido con la cuenta de servicio.

## Para recordar

Son bibliotecas externas; instala y configura autenticación antes de usar.
