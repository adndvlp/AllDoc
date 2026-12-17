---
titulo: Tablas dinámicas existentes
orden: 60
busqueda:
  - pivot table
  - tabla dinámica
  - refreshOnLoad
plantilla: curso
---

## Explicación

openpyxl puede preservar y modificar algunos atributos de pivots existentes, pero no proporciona una API pública completa para crearlos desde cero.

## Ejemplo [1] · Solicitar actualización de una tabla dinámica

```python
# Requiere reporte_pivot.xlsx con un pivot en la primera hoja
libro = load_workbook('reporte_pivot.xlsx')
pivot = libro.active._pivots[0]
pivot.cache.refreshOnLoad = True
libro.save('pivot_actualizado.xlsx')
```

### Resultado

Se solicita refrescar la caché al abrir en Excel; Python no recalcula el pivot. Verificar que el origen sigue siendo válido.

## Para recordar

Requiere un archivo real con tabla dinámica; _pivots es una interfaz interna y puede variar.

## Nota

Este ejemplo requiere el archivo indicado; no se incluye en los datos compartidos y no se ha ejecutado.
