---
titulo: map
orden: 80
busqueda:
  - map
  - traducir países
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Transforma cada valor de una Series mediante diccionario o función.

## Ejemplo [1] · Traducir países

```python probar
clientes['pais'].map({'MX':'México','ES':'España'})
```

Un valor sin clave en el diccionario se convierte en nulo.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    México
1    México
2    España
3       NaN
4    España
```

## Para recordar

Un valor sin clave en el diccionario se convierte en nulo.
