---
titulo: "Numéricas: round, abs, ceil, floor y mod"
orden: 40
busqueda:
  - "Numéricas: round, abs, ceil, floor y mod"
  - Calcular diferencia absoluta y resto
plantilla: curso
---

## Explicación

func expresa funciones numéricas disponibles en el motor; % construye resto.

## Ejemplo [1] · Calcular diferencia absoluta y resto

```python probar
ver(select(func.abs(-15).label("absoluto"),(literal(11)%3).label("resto"),func.round(12.345,2).label("redondeo")))
```

No redondees importes antes de sumar salvo que el negocio lo exija.

### Resultado · Ver resultado

```text
('absoluto', 'resto', 'redondeo')
[(15, 2, 12.35)]
```

## Para recordar

No redondees importes antes de sumar salvo que el negocio lo exija.
