---
titulo: Workbook y archivos
orden: 10
busqueda:
  - libro
  - workbook
  - crear excel
  - abrir xlsx
plantilla: curso
---

## Explicación

Un Workbook representa un libro de Excel en memoria. Se crea con Workbook() o se carga desde un archivo existente.

## Ejemplo [1] · Crear un libro y consultar sus hojas

```python probar
libro = Workbook()
print(libro.sheetnames)
```

El editor prepara ventas_base.xlsx. Usa Reiniciar entorno para recuperar los datos iniciales.

### Resultado

['Sheet'].

## Para recordar

Libro → hojas → celdas.
