---
titulo: Escribir y limpiar
orden: 30
busqueda:
  - modificar celda
  - borrar valor
plantilla: curso
---

## Explicación

Asigna un valor a una dirección o a .value; None limpia el contenido.

## Ejemplo [1] · Cambiar un producto y vaciar una región

```python probar
ws['B2'] = 'Monitor'
ws['C3'].value = None
print(ws['B2'].value, ws['C3'].value)
```

### Resultado

Monitor None.

## Para recordar

Asignar None no elimina la fila ni necesariamente el estilo.
