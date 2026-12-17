---
titulo: Observabilidad y diagnóstico
orden: 10
busqueda:
  - Definición
  - Observabilidad y diagnóstico
  - Registrar métricas de negocio en logs
plantilla: curso
---

## Explicación

Observabilidad combina logs, métricas y eventos para entender el estado del orquestador y sus pipelines.

## Ejemplo [1] · Registrar métricas de negocio en logs

```python
@task
def registrar():
    logging.info("filas=%s ventas=%s", 4, 3000)
registrar()
```

Usa logging en lugar de imprimir credenciales o datasets completos.

### Resultado

El log contiene filas=4 ventas=3000.

## Para recordar

Distingue errores de datos de errores de infraestructura.
