---
titulo: Rutas, errores y verificación
orden: 10
busqueda:
  - errores
  - try except
  - validar xlsx
plantilla: curso
---

## Explicación

Una automatización fiable valida rutas, trata errores previsibles y comprueba que el libro final cumple lo solicitado.

## Ejemplo [1] · Guardar y comprobar el identificador

```python probar
wb.save('verificado.xlsx')
libro = load_workbook('verificado.xlsx')
assert libro['Ventas']['A2'].value == 101
print('OK')
```

### Resultado

OK.

## Para recordar

Guarda en una ruta distinta y reabre el archivo para comprobarlo.
