---
titulo: Grupos con nulos
orden: 50
busqueda:
  - grupos con nulos
  - incluir canal desconocido
  - pandas agrupaciones
plantilla: curso
---

## Explicación

groupby omite claves nulas por defecto; dropna=False las incluye.

## Ejemplo [1] · Incluir canal desconocido

```python probar
pedidos.groupby('canal',dropna=False)['monto'].sum()
```

No pierdas el grupo de datos desconocidos por accidente.

### Resultado · Ver resultado en pandas 2.2.3

```text
canal
tienda    250
web       600
NaN       300
```

## Para recordar

No pierdas el grupo de datos desconocidos por accidente.
