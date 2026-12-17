---
titulo: combine_first
orden: 90
busqueda:
  - combine_first
  - completar países desde una segunda fuente
  - pandas valores nulos
plantilla: curso
---

## Explicación

Conserva valores existentes y rellena ausencias con otro objeto alineado por etiquetas.

## Ejemplo [1] · Completar países desde una segunda fuente

```python probar
a = clientes.set_index('cliente_id')['pais']
b = pd.Series({4:'AR',6:'CL'})
a.combine_first(b)
```

Puede incorporar etiquetas nuevas.

### Resultado · Ver resultado en pandas 2.2.3

```text
1    MX
2    MX
3    ES
4    AR
5    ES
6    CL
```

## Para recordar

Puede incorporar etiquetas nuevas.
