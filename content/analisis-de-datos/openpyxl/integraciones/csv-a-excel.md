---
titulo: CSV a Excel
orden: 20
busqueda:
  - CSV
  - importación
  - csv.reader
plantilla: curso
---

## Explicación

csv.reader o DictReader carga registros de texto que pueden escribirse con append().

## Ejemplo [1] · Importar un CSV convirtiendo unidades

```python probar
from csv import reader
Path('entrada.csv').write_text(chr(10).join(['Producto,Unidades','Mouse,5','']),encoding='utf-8')
h = wb.create_sheet('Importado')
with open('entrada.csv',encoding='utf-8',newline='') as f:
    filas = reader(f)
    h.append(next(filas))
    for producto,n in filas:
        h.append([producto,int(n)])
print(h['B2'].value,h['B2'].data_type)
```

### Resultado

5 n.

## Para recordar

CSV no conserva tipos ni formatos; convierte los campos numéricos explícitamente.
