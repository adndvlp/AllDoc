---
titulo: reindex
orden: 30
busqueda:
  - reindex
  - incluir un cliente inexistente
  - pandas índices y alineación
plantilla: curso
---

## Explicación

Ajusta las etiquetas al conjunto solicitado, insertando faltantes donde no hay datos.

## Ejemplo [1] · Incluir un cliente inexistente

```python probar
clientes.set_index('cliente_id')['nombre'].reindex([1,5,9])
```

No es lo mismo que seleccionar: puede crear posiciones nuevas.

### Resultado · Ver resultado en pandas 2.2.3

```text
cliente_id
1    Ana
5    Eva
9    NaN
```

## Para recordar

No es lo mismo que seleccionar: puede crear posiciones nuevas.
