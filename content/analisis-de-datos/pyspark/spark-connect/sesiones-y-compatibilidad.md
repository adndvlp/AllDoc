---
titulo: Sesiones y compatibilidad
orden: 20
busqueda:
  - Sesiones y compatibilidad
  - consultar versión remota
  - spark connect
plantilla: curso
---

## Explicación

El servidor mantiene sesiones lógicas y catálogos; el cliente envía planes. La disponibilidad de métodos depende de las versiones del cliente y del servidor.

## Ejemplo [1] · Consultar versión remota

```python
print(remote_spark.version)
remote_spark.stop()
```

### Resultado

La versión del servidor y cierre de la sesión del cliente.

## Para recordar

Comprueba compatibilidad antes de trasladar código que usa SparkContext o internals JVM.

## Nota

Ejecutar tras la ficha de conexión, no sobre la sesión local spark.
