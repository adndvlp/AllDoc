---
titulo: Detectar y reemplazar vacíos
orden: 20
busqueda:
  - None
  - faltantes
  - vacíos
plantilla: curso
---

## Explicación

Comprueba None para localizar celdas vacías y aplica un valor alternativo si corresponde.

## Ejemplo [1] · Rellenar una región faltante

```python probar
for (c,) in ws.iter_rows(min_row=2,min_col=3,max_col=3):
    if c.value is None:
        c.value = 'Sin region'
print(ws['C5'].value)
```

### Resultado

Sin region.

## Para recordar

No uses if not valor si 0 o False son datos válidos.
