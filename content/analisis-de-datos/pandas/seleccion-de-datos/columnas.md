---
titulo: Columnas
orden: 20
busqueda:
  - columnas
  - mostrar identificador y monto
  - pandas selección de datos
plantilla: curso
---

## Explicación

Una lista de nombres selecciona varias columnas en el orden indicado.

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

Usa dobles corchetes para una lista de columnas.
