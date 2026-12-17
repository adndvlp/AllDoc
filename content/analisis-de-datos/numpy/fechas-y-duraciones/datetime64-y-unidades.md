---
titulo: datetime64 y unidades
orden: 20
busqueda:
  - datetime64 y unidades
  - convertir fechas a meses.
plantilla: curso
---

## Explicación

Un dtype datetime64 puede almacenar días, segundos u otras unidades; convertir a una unidad más gruesa descarta precisión.

## Ejemplo [1] · Convertir fechas a meses

```python probar
print(fechas)
print(fechas.astype('datetime64[M]'))
```

Las fechas NumPy no almacenan zonas horarias como una fecha consciente de zona.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['2026-01-05' '2026-01-12' '2026-02-03' '2026-02-10' '2026-03-02'
 '2026-03-09']
['2026-01' '2026-01' '2026-02' '2026-02' '2026-03' '2026-03']
```

## Para recordar

Las fechas NumPy no almacenan zonas horarias como una fecha consciente de zona.
