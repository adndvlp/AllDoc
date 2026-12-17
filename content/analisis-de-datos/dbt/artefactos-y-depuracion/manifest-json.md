---
titulo: manifest.json
orden: 20
busqueda:
  - manifest.json
  - Leer dependencias de fct_orders
plantilla: curso
---

## Explicación

Contiene nodos, configuraciones, dependencias y metadatos del proyecto analizado.

## Ejemplo [1] · Leer dependencias de fct_orders

```python
import json
with open('target/manifest.json') as f:
    m=json.load(f)
print(m['nodes']['model.tienda_dbt.fct_orders']['depends_on']['nodes'])
```

No confundir lo declarado en manifest con lo que efectivamente se construyó.

### Resultado

Incluye model.tienda_dbt.int_completed_orders en el proyecto base.

## Para recordar

No confundir lo declarado en manifest con lo que efectivamente se construyó.
