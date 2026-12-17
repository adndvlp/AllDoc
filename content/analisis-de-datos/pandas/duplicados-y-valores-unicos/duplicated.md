---
titulo: duplicated
orden: 40
busqueda:
  - duplicated
  - mostrar correos duplicados
  - pandas duplicados y valores únicos
plantilla: curso
---

## Explicación

Marca repeticiones por columnas seleccionadas; keep=False marca todos los miembros de cada grupo repetido.

## Ejemplo [1] · Mostrar correos duplicados

```python probar
leads.loc[leads.duplicated('email',keep=False), ['lead_id','email']]
```

No confundir segunda aparición con todos los duplicados.

### Resultado · Ver resultado en pandas 2.2.3

```text
   lead_id            email
0        1  ana@ejemplo.com
2        3  ana@ejemplo.com
```

## Para recordar

No confundir segunda aparición con todos los duplicados.
