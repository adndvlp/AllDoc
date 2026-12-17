---
titulo: append()
orden: 20
busqueda:
  - añadir fila
  - append
plantilla: curso
---

## Explicación

Agrega una fila a continuación de las filas registradas.

## Ejemplo [1] · Añadir el pedido 106

```python probar
ws.append([106,'Monitor','Norte',1,300,date(2026,8,6),'Completado'])
print(ws.max_row, ws['G7'].value)
```

### Resultado

7 Completado.

## Para recordar

Usa el orden de campos de la cabecera.
