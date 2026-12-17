---
titulo: read_excel
orden: 40
busqueda:
  - read_excel
  - leer una hoja creada en memoria
  - pandas importar datos
plantilla: curso
---

## Explicación

Lee una hoja por nombre o posición; sheet_name=None devuelve un diccionario de hojas.

## Ejemplo [1] · Leer una hoja creada en memoria

```python
with TemporaryDirectory() as d:
    p = Path(d) / 'ventas.xlsx'
    pedidos[['pedido_id','monto']].head(2).to_excel(p, sheet_name='Ventas', index=False)
    resultado = pd.read_excel(p, sheet_name='Ventas')
resultado
```

Una hoja no equivale a todo el libro.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        101    100
1        102    200
```

## Para recordar

Una hoja no equivale a todo el libro.

## Nota

Requiere openpyxl; la escritura prepara el archivo de prueba.
