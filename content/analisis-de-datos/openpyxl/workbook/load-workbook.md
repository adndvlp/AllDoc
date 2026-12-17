---
titulo: load_workbook()
orden: 30
busqueda:
  - abrir archivo excel
  - cargar
  - load_workbook
plantilla: curso
---

## Explicación

Abre un libro existente para leerlo o editarlo.

## Ejemplo [1] · Leer un producto de un archivo

```python probar
libro = load_workbook('ventas_base.xlsx')
print(libro['Ventas']['B2'].value)
```

### Resultado

Laptop.

## Para recordar

Carga primero y guarda con otro nombre para no perder el original.
