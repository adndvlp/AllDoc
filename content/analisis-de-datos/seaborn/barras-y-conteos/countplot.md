---
titulo: countplot
orden: 30
busqueda:
  - countplot
  - Contar registros por región y canal
plantilla: curso
---

## Explicación

Cuenta observaciones por categoría sin necesitar una columna numérica.

## Ejemplo [1] · Contar registros por región y canal

```python probar
sns.countplot(data=ventas, x="region", hue="canal")
```

Cada combinación tiene cuatro filas.

### Resultado

Cuatro barras de altura 4.

## Para recordar

No cuenta clientes únicos ni suma la columna `pedidos`.
