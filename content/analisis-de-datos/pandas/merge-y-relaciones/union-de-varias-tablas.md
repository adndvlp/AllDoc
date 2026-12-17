---
titulo: Unión de varias tablas
orden: 90
busqueda:
  - unión de varias tablas
  - obtener ingreso por categoría
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

Encadena merge conservando las claves necesarias para la siguiente relación.

## Ejemplo [1] · Obtener ingreso por categoría

```python probar
t = detalle.merge(pedidos[['pedido_id','estado']],on='pedido_id',validate='many_to_one').merge(productos[['producto_id','categoria']],on='producto_id',validate='many_to_one')
t = t[t['estado']=='completado'].assign(ingreso=lambda x:x['cantidad']*x['precio_unitario'])
t.groupby('categoria')['ingreso'].sum()
```

Comprueba el nivel de detalle antes de sumar.

### Resultado · Ver resultado en pandas 2.2.3

```text
categoria
Tec    950
```

## Para recordar

Comprueba el nivel de detalle antes de sumar.
