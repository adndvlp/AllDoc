---
titulo: Alta disponibilidad y escalamiento
orden: 40
busqueda:
  - Alta disponibilidad y escalamiento
  - Despliegue y administración
  - Escalar por evidencia
plantilla: curso
---

## Explicación

HA reduce puntos únicos de fallo; el escalamiento horizontal o vertical ajusta la capacidad a la carga.

## Ejemplo [1] · Escalar por evidencia

1. Mide cola, utilización de workers, latencia de scheduler y base.
2. Aumenta capacidad del componente limitante en staging.
3. Ejecuta una carga de prueba y compara métricas.

El límite puede estar en pools, broker, base o servicios externos.

### Resultado

Menor cola o latencia si el cuello de botella fue correctamente identificado.

## Para recordar

Añadir workers no corrige necesariamente una base de metadatos saturada.
