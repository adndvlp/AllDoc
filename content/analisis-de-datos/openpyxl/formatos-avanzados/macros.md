---
titulo: Macros existentes
orden: 50
busqueda:
  - xlsm
  - keep_vba
  - VBA
  - macros
plantilla: curso
---

## Explicación

keep_vba=True conserva componentes VBA de un libro existente compatible, pero no los ejecuta ni los edita.

## Ejemplo [1] · Actualizar una copia con macros

```python
# Requiere plantilla_macros.xlsm existente
libro = load_workbook('plantilla_macros.xlsm',keep_vba=True)
libro.active['A1'] = 'Actualizado'
libro.save('reporte_macros.xlsm')
```

### Resultado

Archivo nuevo con A1 actualizado y componentes VBA conservados en la medida admitida. Verificar macros y objetos en Excel.

## Para recordar

Requiere un archivo xlsm real aportado por el usuario; guarda como xlsm y verifica las macros en Excel.

## Nota

Este ejemplo requiere el archivo indicado; no se incluye en los datos compartidos y no se ha ejecutado.
