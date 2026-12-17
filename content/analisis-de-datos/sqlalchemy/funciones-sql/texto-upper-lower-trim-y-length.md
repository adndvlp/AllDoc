---
titulo: "Texto: upper, lower, trim y length"
orden: 20
busqueda:
  - "Texto: upper, lower, trim y length"
  - Normalizar nombres
plantilla: curso
---

## Explicación

Las funciones de texto limpian o normalizan valores en SQL.

## Ejemplo [1] · Normalizar nombres

```python probar
ver(select(func.upper(clientes.c.nombre).label("mayus"),func.length(clientes.c.nombre).label("longitud")).order_by(clientes.c.id))
```

Los nombres y collations pueden variar según el motor.

### Resultado · Ver resultado

```text
('mayus', 'longitud')
[('ANA', 3), ('LUIS', 4), ('MARTA', 5), ('NOA', 3), ('EVA', 3)]
```

## Para recordar

Los nombres y collations pueden variar según el motor.
