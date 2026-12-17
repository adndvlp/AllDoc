---
titulo: write_only=True
orden: 40
busqueda:
  - write_only
  - WriteOnlyWorksheet
  - append
plantilla: curso
---

## Explicación

Genera filas secuencialmente con bajo consumo de memoria.

## Ejemplo [1] · Exportar importes de forma secuencial

```python probar
libro = Workbook(write_only=True)
hoja = libro.create_sheet('Exportacion')
hoja.append(['ID','Importe'])
for r in ws.iter_rows(min_row=2,values_only=True):
    hoja.append([r[0],r[3]*r[4]])
libro.save('exportacion.xlsx')
print(load_workbook('exportacion.xlsx').active['B2'].value)
```

### Resultado

1600\.

## Para recordar

No tiene hoja inicial, no permite acceso aleatorio y solo se guarda una vez.
