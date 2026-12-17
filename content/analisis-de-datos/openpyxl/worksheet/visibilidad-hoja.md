---
titulo: sheet_state
orden: 80
busqueda:
  - ocultar hoja
  - veryHidden
plantilla: curso
---

## Explicación

Controla si la hoja es visible, hidden o veryHidden.

## Ejemplo [1] · Ocultar Resumen

```python probar
resumen.sheet_state = 'hidden'
print(resumen.sheet_state)
```

### Resultado

hidden; Ventas sigue visible.

## Para recordar

veryHidden no se muestra mediante el comando normal de desocultar en Excel; no es seguridad.
