---
titulo: Claves nulas en merge
orden: 80
busqueda:
  - claves nulas en merge
  - observar coincidencia de dos claves ausentes
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

Pandas puede hacer coincidir claves nulas entre sí, a diferencia del JOIN SQL habitual.

## Ejemplo [1] · Observar coincidencia de dos claves ausentes

```python probar
pd.DataFrame({'id':[1,None]}).merge(pd.DataFrame({'id':[None,2]}),on='id')
```

Filtra claves nulas antes de unir si no representan una relación válida.

### Resultado · Ver resultado en pandas 2.2.3

```text
   id
0 NaN
```

## Para recordar

Filtra claves nulas antes de unir si no representan una relación válida.
