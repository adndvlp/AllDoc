---
titulo: Nombres locales y destinos
orden: 30
busqueda:
  - scope
  - local
  - destinations
plantilla: curso
---

## Explicación

Un nombre local pertenece a una hoja; destinations permite obtener sus referencias estáticas.

## Ejemplo [1] · Crear un nombre local en Ventas

```python probar
from openpyxl.workbook.defined_name import DefinedName
ws.defined_names.add(DefinedName('PrimeraVenta',attr_text="'Ventas'!$A$2"))
print(list(ws.defined_names['PrimeraVenta'].destinations))
```

### Resultado

[('Ventas', '$A$2')].

## Para recordar

Los nombres dinámicos pueden no ser resolubles por openpyxl.
