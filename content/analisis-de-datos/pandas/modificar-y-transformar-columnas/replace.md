---
titulo: replace
orden: 70
busqueda:
  - replace
  - traducir estados
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Sustituye valores completos en celdas, a diferencia de str.replace.

## Ejemplo [1] · Traducir estados

```python probar
pedidos['estado'].replace({'completado':'OK','cancelado':'NO'})
```

Un diccionario permite reemplazos múltiples.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    OK
1    OK
2    NO
3    OK
4    NO
5    OK
6    OK
```

## Para recordar

Un diccionario permite reemplazos múltiples.
