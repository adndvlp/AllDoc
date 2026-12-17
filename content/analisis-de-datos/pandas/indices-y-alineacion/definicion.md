---
titulo: Índices y alineación
orden: 10
busqueda:
  - índices y alineación
  - qué es índices y alineación
  - cómo usar índices y alineación en pandas
plantilla: curso
---

## Explicación

Pandas identifica filas por etiquetas y alinea operaciones según esas etiquetas.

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

Índice no significa posición ni clave primaria automáticamente.
