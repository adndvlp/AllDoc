---
titulo: Cambios desde 9.2
orden: 50
busqueda:
  - multi=True
  - migración
  - versión
plantilla: curso
---

## Explicación

El argumento multi=True se eliminó en 9.2; nextset y fetchsets son la API moderna.

## Ejemplo [1] · Mostrar la versión instalada

```python
print(mysql.connector.__version__)
```

### Resultado

Una versión 9.4 o posterior si se sigue el entorno propuesto.

## Para recordar

Consulta __version__ antes de adaptar código antiguo.
