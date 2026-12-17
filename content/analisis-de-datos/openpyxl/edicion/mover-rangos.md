---
titulo: move_range()
orden: 50
busqueda:
  - move_range
  - mover datos
  - translate
plantilla: curso
---

## Explicación

Desplaza celdas y puede traducir referencias relativas de fórmulas movidas con translate=True.

## Ejemplo [1] · Mover el resumen dos filas

```python probar
resumen.move_range('A1:B2',rows=2,cols=0)
print(resumen['A3'].value, resumen['B4'].value)
```

### Resultado

Indicador 2000.

## Para recordar

Sobrescribe el destino; no actualiza las referencias de otras celdas hacia el rango.
