---
titulo: explode
orden: 70
busqueda:
  - explode
  - separar etiquetas de campañas
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Expande cada elemento de una lista en una celda a una fila.

## Ejemplo [1] · Separar etiquetas de campañas

```python probar
pd.DataFrame({'campana':['A','B'],'etiquetas':[['web','email'],['tienda']]}).explode('etiquetas',ignore_index=True)
```

Las otras columnas y el índice original pueden repetirse.

### Resultado · Ver resultado en pandas 2.2.3

```text
  campana etiquetas
0       A       web
1       A     email
2       B    tienda
```

## Para recordar

Las otras columnas y el índice original pueden repetirse.
