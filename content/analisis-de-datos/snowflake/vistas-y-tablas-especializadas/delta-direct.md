---
titulo: Delta Direct
orden: 70
busqueda:
  - Delta Direct
  - evaluar una tabla delta externa
plantilla: curso
---

## Explicación

Permite consultar datos Delta Lake mediante las opciones de interoperabilidad de Snowflake compatibles con ese formato.

## Ejemplo [1] · Evaluar una tabla Delta externa

1. En una cuenta compatible, configura el acceso al almacenamiento con un dataset Delta existente.
2. Sigue la guía oficial de Delta Direct para registrar la tabla y sus metadatos.
3. Compara COUNT(*) con el snapshot de origen y verifica cambios tras refrescar.

### Resultado

Conteo coherente con el snapshot registrado; no se presupone escritura ni actualización automática.

## Para recordar

Comprueba soporte del catálogo, protocolo Delta y restricciones antes de decidir entre lectura directa o conversión.

## Nota

Depende de la disponibilidad y modalidad de interoperabilidad en la cuenta.
