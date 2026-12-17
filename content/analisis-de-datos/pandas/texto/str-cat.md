---
titulo: str.cat
orden: 90
busqueda:
  - str.cat
  - concatenar nombres de productos
  - pandas texto
plantilla: curso
---

## Explicación

Concatena cadenas por fila o reduce una Series a un texto con separador.

## Ejemplo [1] · Concatenar nombres de productos

```python probar
productos['producto'].str.cat(sep=', ')
```

na_rep permite representar faltantes de forma explícita.

### Resultado · Ver resultado en pandas 2.2.3

```text
Mouse, Teclado, Monitor, Silla
```

## Para recordar

na_rep permite representar faltantes de forma explícita.
