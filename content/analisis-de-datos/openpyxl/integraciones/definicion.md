---
titulo: Integración con otras herramientas
orden: 10
busqueda:
  - pandas
  - SQL
  - CSV
  - integración
plantilla: curso
---

## Explicación

openpyxl se complementa con otras bibliotecas para importar datos, analizarlos y escribir reportes Excel.

## Ejemplo [1] · Exportar los valores a CSV

```python probar
from csv import writer
with open('export.csv','w',newline='',encoding='utf-8') as f:
    writer(f).writerows(ws.values)
print(Path('export.csv').exists())
```

### Resultado

True; CSV con cabecera y cinco filas, sin estilos ni objetos Excel.

## Para recordar

Usa openpyxl para estructura y presentación; otra biblioteca puede encargarse del análisis.
