---
titulo: set_index y reset_index
orden: 20
busqueda:
  - set_index y reset_index
  - usar identificador y recuperarlo
  - pandas índices y alineación
plantilla: curso
---

## Explicación

set_index convierte columnas en etiquetas; reset_index recupera un índice normal.

## Ejemplo [1] · Usar identificador y recuperarlo

```python probar
clientes.set_index('cliente_id')[['nombre']].reset_index().head(2)
```

drop=True descarta las etiquetas anteriores al restablecer.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id nombre
0           1    Ana
1           2   Luis
```

## Para recordar

drop=True descarta las etiquetas anteriores al restablecer.
