---
titulo: Verificar valores, estilos y fórmulas
orden: 50
busqueda:
  - pruebas
  - assert
  - validar fórmulas
  - validar estilos
plantilla: curso
---

## Explicación

Reabre el archivo con data_only=False y usa assert para comprobar estructura y propiedades.

## Ejemplo [1] · Reabrir y comprobar un reporte

```python probar
from openpyxl.styles import Font
ws['H2'] = '=D2*E2'
ws['A1'].font = Font(bold=True)
wb.save('control.xlsx')
h = load_workbook('control.xlsx')['Ventas']
assert h['H2'].value == '=D2*E2'
assert h['A1'].font.bold
assert h['A2'].value == 101
print('Verificado')
```

### Resultado

Verificado.

## Para recordar

Comprueba la fórmula almacenada y, por separado, resultados calculados cuando tengas un motor de Excel.
