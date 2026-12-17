---
titulo: corner y diag_kind
orden: 40
busqueda:
  - corner y diag_kind
  - Mostrar solo combinaciones necesarias
plantilla: curso
---

## Explicación

`corner=True` elimina la mitad redundante; `diag_kind` define las distribuciones de la diagonal.

## Ejemplo [1] · Mostrar solo combinaciones necesarias

```python probar
sns.pairplot(ventas, vars=["ingresos", "inversion", "pedidos"], corner=True, diag_kind="hist", diag_kws={"color":"steelblue"})
```

Se muestran la diagonal y la parte inferior.

### Resultado

Seis paneles visibles.

## Para recordar

Sirve para ahorrar espacio sin perder relaciones únicas.
