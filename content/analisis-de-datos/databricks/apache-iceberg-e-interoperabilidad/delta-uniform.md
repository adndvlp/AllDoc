---
titulo: Delta UniForm
orden: 40
busqueda:
  - UniForm
  - Iceberg compatibility
  - external engines
plantilla: curso
---

## Explicación

UniForm genera metadatos de interoperabilidad para que lectores Iceberg compatibles puedan acceder a datos de determinadas tablas Delta.

## Ejemplo [1] · Validar interoperabilidad de lectura

1. En una tabla Delta de prueba verifica requisitos de protocolo y versión.
2. Habilita compatibilidad Iceberg mediante la configuración documentada.
3. Espera a que los metadatos se actualicen y consulta desde un lector autorizado.

### Resultado

El lector accede a los datos compatibles con las limitaciones de sincronización documentadas.

## Para recordar

No equivale a habilitar escritura arbitraria por todos los motores.
