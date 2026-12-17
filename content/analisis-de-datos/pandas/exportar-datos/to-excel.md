---
titulo: to_excel
orden: 30
busqueda:
  - to_excel
  - crear un libro de dos hojas
  - pandas exportar datos
plantilla: curso
---

## Explicación

Exporta una hoja; ExcelWriter permite escribir varias hojas en un libro.

## Ejemplo [1] · Crear un libro de dos hojas

```python
with TemporaryDirectory() as d:
    p = Path(d)/'reporte.xlsx'
    with pd.ExcelWriter(p,engine='openpyxl') as w:
        clientes.to_excel(w,sheet_name='Clientes',index=False)
        pedidos.to_excel(w,sheet_name='Pedidos',index=False)
    with pd.ExcelFile(p) as libro:
        resultado = libro.sheet_names
resultado
```

El archivo puede sobrescribirse; conserva el original cuando sea necesario.

### Resultado · Ver resultado en pandas 2.2.3

```text
['Clientes', 'Pedidos']
```

## Para recordar

El archivo puede sobrescribirse; conserva el original cuando sea necesario.

## Nota

Requiere openpyxl.
