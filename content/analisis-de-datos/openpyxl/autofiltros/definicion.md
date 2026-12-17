---
titulo: Autofiltros y criterios de ordenación
orden: 10
busqueda:
  - autofiltro
  - filtros excel
plantilla: curso
---

## Explicación

auto_filter configura filtros y ordenaciones que puede aplicar Excel al abrir o interactuar con la hoja.

## Ejemplo [1] · Habilitar filtros en Ventas

```python probar
ws.auto_filter.ref = 'A1:G6'
print(ws.auto_filter.ref)
```

### Resultado

A1:G6; aparecen controles de filtro al abrir en Excel.

## Para recordar

openpyxl guarda instrucciones; no elimina ni ordena físicamente las filas al configurarlas.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
