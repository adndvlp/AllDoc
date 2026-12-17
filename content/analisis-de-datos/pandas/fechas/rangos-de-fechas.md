---
titulo: Rangos de fechas
orden: 30
busqueda:
  - rangos de fechas
  - seleccionar febrero de 2026
  - pandas fechas
plantilla: curso
---

## Explicación

Filtra mediante límites temporales; un intervalo semiabierto evita errores con horas del último día.

## Ejemplo [1] · Seleccionar febrero de 2026

```python probar
pedidos.loc[(pedidos['fecha']>=pd.Timestamp('2026-02-01')) & (pedidos['fecha']<pd.Timestamp('2026-03-01')),'pedido_id'].tolist()
```

Incluye inicio y excluye el inicio del periodo siguiente.

### Resultado · Ver resultado en pandas 2.2.3

```text
[101, 102, 103, 104, 105]
```

## Para recordar

Incluye inicio y excluye el inicio del periodo siguiente.
