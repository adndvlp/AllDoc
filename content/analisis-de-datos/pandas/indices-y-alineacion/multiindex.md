---
titulo: MultiIndex
orden: 60
busqueda:
  - multiindex
  - consultar nombre por país y cliente
  - pandas índices y alineación
plantilla: curso
---

## Explicación

Un índice jerárquico contiene varios niveles de etiquetas.

## Ejemplo [1] · Consultar nombre por país y cliente

```python probar
tabla = clientes.set_index(['pais','cliente_id']).sort_index()
tabla.loc[('MX',1),'nombre']
```

Permite seleccionar combinaciones de claves.

### Resultado · Ver resultado en pandas 2.2.3

```text
Ana
```

## Para recordar

Permite seleccionar combinaciones de claves.
