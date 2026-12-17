---
titulo: Operator Extra Links
orden: 110
busqueda:
  - Operator Extra Links
  - Extensiones y APIs
  - Enlazar un job externo desde la UI
plantilla: curso
---

## Explicación

Añade enlaces contextualizados a una tarea, por ejemplo al job externo que inició.

## Ejemplo [1] · Enlazar un job externo desde la UI

1. Implementa la clase de enlace según el contrato BaseOperatorLink de tu versión.
2. Regístrala en el operator o extensión.
3. Ejecuta la tarea y abre su detalle en la UI.

Usa IDs de jobs no sensibles y autorización del servicio destino.

### Resultado

Aparece el enlace a la ejecución externa si la información necesaria está disponible.

## Para recordar

No incluyas credenciales ni datos sensibles en la URL.
