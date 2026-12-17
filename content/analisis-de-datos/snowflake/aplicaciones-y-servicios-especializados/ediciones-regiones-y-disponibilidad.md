---
titulo: Ediciones, regiones y disponibilidad
orden: 40
busqueda:
  - Ediciones, regiones y disponibilidad
  - evaluar una funcionalidad antes de adoptarla
plantilla: curso
---

## Explicación

La edición de cuenta y la región condicionan funcionalidades, retención, seguridad, rendimiento y servicios especializados.

## Ejemplo [1] · Evaluar una funcionalidad antes de adoptarla

1. Consulta CURRENT_REGION() y la edición de la cuenta en su configuración autorizada.
2. Compara los requisitos de la función en la documentación oficial.
3. Verifica privilegios y costo en el laboratorio antes de usarla en producción.

### Resultado

Decisión explícita de disponibilidad y requisitos; sin asumir edición del usuario.

## Para recordar

Comprueba requisitos vigentes y no supongas que una función disponible en otra cuenta también lo está en la tuya.
