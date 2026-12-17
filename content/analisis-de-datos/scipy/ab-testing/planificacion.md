---
titulo: Planificación y monitoreo
orden: 60
busqueda:
  - tamaño
  - muestra
  - peeking
  - potencia
  - asignacion
  - aleatoria
plantilla: curso
---

## Explicación

Define tamaño de muestra, duración y métricas antes de comenzar; mirar repetidamente un p-value y detener al alcanzar significancia aumenta falsos positivos.

## Ejemplo [1] · Comprobar tamaño de grupos

```python probar
print(conversiones.sum(axis=1))
```

Ambos grupos tienen 200 observaciones; el balance por sí solo no demuestra aleatorización.

### Resultado

```text
[200 200]
```

## Para recordar

No detengas un test fijo por p-value sin un método secuencial válido.
