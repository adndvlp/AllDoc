---
titulo: dispose()
orden: 80
busqueda:
  - dispose()
  - Desechar un motor de ejemplo
plantilla: curso
---

## Explicación

Libera las conexiones inactivas del pool y lo reemplaza. No cancela automáticamente conexiones ya prestadas.

## Ejemplo [1] · Desechar un motor de ejemplo

```python probar
e = create_engine("sqlite://")
e.dispose()
print("pool reemplazado")
```

Cierra conexiones antes de desechar el motor.

### Resultado · Ver resultado

pool reemplazado

## Para recordar

Cierra conexiones antes de desechar el motor.

## Nota

En SQLite en memoria, desechar el motor puede eliminar los datos. No uses dispose() sobre el dataset compartido.
