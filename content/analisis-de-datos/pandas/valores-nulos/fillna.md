---
titulo: fillna
orden: 50
busqueda:
  - fillna
  - etiquetar país desconocido
  - pandas valores nulos
plantilla: curso
---

## Explicación

Reemplaza nulos por un valor, una serie o un diccionario de columnas.

## Ejemplo [1] · Etiquetar país desconocido

```python probar
clientes['pais'].fillna('Desconocido')
```

Un cero solo es correcto si ausencia significa cero.

### Resultado · Ver resultado en pandas 2.2.3

```text
0             MX
1             MX
2             ES
3    Desconocido
4             ES
```

## Para recordar

Un cero solo es correcto si ausencia significa cero.
