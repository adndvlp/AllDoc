---
titulo: Selección de datos
orden: 10
busqueda:
  - selección de datos
  - qué es selección de datos
  - cómo usar selección de datos en pandas
plantilla: curso
---

## Explicación

Selecciona columnas y filas por etiqueta con loc o por posición con iloc.

## Ejemplo [1] · Mostrar identificador y monto

```python probar
pedidos[['pedido_id','monto']].head(3)
```

Usa dobles corchetes para una lista de columnas.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        101    100
1        102    200
2        103    150
```

## Para recordar

loc = etiqueta; iloc = posición.
