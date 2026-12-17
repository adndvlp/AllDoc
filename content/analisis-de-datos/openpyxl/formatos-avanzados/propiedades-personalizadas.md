---
titulo: Propiedades personalizadas
orden: 30
busqueda:
  - custom_doc_props
  - StringProperty
  - IntProperty
plantilla: curso
---

## Explicación

custom_doc_props permite registrar propiedades tipadas adicionales en el libro.

## Ejemplo [1] · Registrar el periodo del reporte

```python probar
from openpyxl.packaging.custom import StringProperty
wb.custom_doc_props.append(StringProperty(name='Periodo',value='2026-08'))
print(wb.custom_doc_props['Periodo'].value)
```

### Resultado

2026-08.

## Para recordar

Disponible en openpyxl 3.1; elige el tipo adecuado.
