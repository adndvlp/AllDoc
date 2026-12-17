---
titulo: CI/CD y entornos
orden: 70
busqueda:
  - CI/CD y entornos
  - Despliegue y administración
  - Crear un control previo a publicación
plantilla: curso
---

## Explicación

Automatiza pruebas y entrega de DAGs a desarrollo, staging y producción con dependencias fijadas.

## Ejemplo [1] · Crear un control previo a publicación

1. Ejecuta pruebas unitarias.
2. Valida importación con las dependencias fijadas.
3. Ejecuta integración en staging.
4. Publica la imagen o bundle versionado tras aprobación.

Mantén conexiones y secretos específicos de cada entorno.

### Resultado

Solo se despliega si pasan los controles establecidos.

## Para recordar

El mismo código probado debe ser el que se despliegue.
