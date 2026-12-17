---
titulo: Asimetría
orden: 70
busqueda:
  - skew
  - asimetria
  - sesgo
plantilla: curso
---

## Explicación

Mide el desequilibrio de las colas de una distribución.

## Ejemplo [1] · Medir asimetría de importes

```python probar
print(round(stats.skew(ventas, bias=False), 3))
```

El importe 220 alarga la cola derecha.

### Resultado

```text
1.744
```

## Para recordar

Positiva indica cola hacia valores altos.
