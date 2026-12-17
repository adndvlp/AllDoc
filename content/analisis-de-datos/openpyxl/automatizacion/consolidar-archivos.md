---
titulo: Consolidar varios archivos
orden: 30
busqueda:
  - glob
  - consolidar excel
  - juntar archivos
plantilla: curso
---

## Explicación

Recorre libros con una estructura común y añade sus registros a un nuevo libro.

## Ejemplo [1] · Consolidar dos libros con la misma cabecera

```python probar
carpeta = Path('entradas')
carpeta.mkdir(exist_ok=True)
for n,filas in [('norte',[(101,'Laptop')]),('sur',[(102,'Mouse')])]:
    b = Workbook()
    b.active.append(['ID','Producto'])
    for r in filas:
        b.active.append(r)
    b.save(carpeta/f'{n}.xlsx')
h = wb.create_sheet('Consolidado')
h.append(['ID','Producto'])
for ruta in sorted(carpeta.glob('*.xlsx')):
    b = load_workbook(ruta,read_only=True)
    try:
        assert next(b.active.values) == ('ID','Producto')
        for r in b.active.iter_rows(min_row=2,values_only=True):
            h.append(r)
    finally:
        b.close()
print(list(h.values))
```

### Resultado

[('ID', 'Producto'), (101, 'Laptop'), (102, 'Mouse')].

## Para recordar

Comprueba cabeceras y claves; consolidar no implica deduplicar automáticamente.
