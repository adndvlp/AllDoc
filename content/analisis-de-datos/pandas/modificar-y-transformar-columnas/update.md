---
titulo: update
orden: 110
busqueda:
  - update
  - corregir un monto por identificador
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Actualiza en el sitio valores existentes con datos no nulos alineados por etiquetas.

## Ejemplo [1] · Corregir un monto por identificador

```python probar
tabla = pedidos.set_index('pedido_id')[['monto']].copy()
tabla.update(pd.DataFrame({'monto':[110]},index=[101]))
tabla.head(2)
```

No agrega nuevas filas ni columnas.

### Resultado · Ver resultado en pandas 2.2.3

```text
           monto
pedido_id       
101          110
102          200
```

## Para recordar

No agrega nuevas filas ni columnas.
