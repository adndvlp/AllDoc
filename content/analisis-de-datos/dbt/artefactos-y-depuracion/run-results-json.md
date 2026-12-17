---
titulo: run_results.json
orden: 30
busqueda:
  - run_results.json
  - Leer estados de ejecución
plantilla: curso
---

## Explicación

Registra el resultado y duración de los nodos ejecutados por un comando compatible.

## Ejemplo [1] · Leer estados de ejecución

```python
import json
with open('target/run_results.json') as f:
    r=json.load(f)
for x in r['results']:
    print(x['unique_id'], x['status'])
```

La siguiente ejecución puede sobrescribirlo; conservar copias para histórico.

### Resultado

Identificadores y estados, por ejemplo model.tienda_dbt.fct_orders success si se construyó sin errores.

## Para recordar

La siguiente ejecución puede sobrescribirlo; conservar copias para histórico.
