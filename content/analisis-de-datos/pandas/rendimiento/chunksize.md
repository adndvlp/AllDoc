---
titulo: chunksize
orden: 50
busqueda:
  - chunksize
  - sumar un csv por bloques
  - pandas rendimiento
plantilla: curso
---

## Explicación

read_csv puede devolver un iterador de bloques en lugar de cargar todo a la vez.

## Ejemplo [1] · Sumar un CSV por bloques

```python probar
bloques = pd.read_csv(StringIO('monto\n100\n200\n50\n150'),chunksize=2)
sum(b['monto'].sum() for b in bloques)
```

Combina resultados parciales; no promedies medias sin ponderarlas.

### Resultado · Ver resultado en pandas 2.2.3

```text
500
```

## Para recordar

Combina resultados parciales; no promedies medias sin ponderarlas.
