---
titulo: Escritura y edición de estructura
orden: 10
busqueda:
  - editar estructura
  - agregar registros
plantilla: curso
---

## Explicación

La hoja permite añadir registros, insertar o borrar filas y columnas y mover rangos.

## Ejemplo [1] · Agregar una venta

```python probar
ws.append([106,'Monitor','Norte',1,300,date(2026,8,6),'Pendiente'])
print(ws['A7'].value)
```

### Resultado

106\.

## Para recordar

Inserciones y eliminaciones no reparan automáticamente todas las fórmulas, gráficos o tablas dependientes.
