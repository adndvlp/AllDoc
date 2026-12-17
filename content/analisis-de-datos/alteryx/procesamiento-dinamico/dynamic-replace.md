---
titulo: Dynamic Replace
orden: 40
busqueda:
  - Procesamiento dinámico
  - Dynamic Replace
  - Reclasificar código
plantilla: curso
---

## Explicación

Evalúa reglas de reemplazo recibidas desde otra entrada para actualizar campos dinámicamente.

## Ejemplo [1] · Reclasificar código

1. Text Input status=old; tabla de reglas con destino status, condición [status]="old", reemplazo "new". Mapea campos en Dynamic Replace.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

status pasa a new si la regla está configurada correctamente.

## Para recordar

Las reglas deben incluir campo objetivo, condición y valor/expresión de reemplazo según configuración.
