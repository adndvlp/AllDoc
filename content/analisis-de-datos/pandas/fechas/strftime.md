---
titulo: strftime
orden: 40
busqueda:
  - strftime
  - etiquetar pedidos por año y mes
  - pandas fechas
plantilla: curso
---

## Explicación

Formatea fechas a texto según un patrón.

## Ejemplo [1] · Etiquetar pedidos por año y mes

```python probar
pedidos['fecha'].dt.strftime('%Y-%m').tolist()
```

strftime devuelve texto, no datetime.

### Resultado · Ver resultado en pandas 2.2.3

```text
['2026-02', '2026-02', '2026-02', '2026-02', '2026-02', '2026-03', '2026-03']
```

## Para recordar

strftime devuelve texto, no datetime.
