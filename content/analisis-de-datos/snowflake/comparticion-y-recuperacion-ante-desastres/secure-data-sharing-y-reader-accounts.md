---
titulo: Secure Data Sharing y Reader Accounts
orden: 20
busqueda:
  - Secure Data Sharing y Reader Accounts
  - compartir un resumen autorizado
plantilla: curso
---

## Explicación

Un share concede acceso a objetos al consumidor; una reader account permite acceso a consumidores sin su propia cuenta Snowflake bajo condiciones del proveedor.

## Ejemplo [1] · Compartir un resumen autorizado

1. Crea una secure view con importes agregados, sin datos personales.
2. Configura un share, concede uso de contenedores y SELECT de la vista.
3. Autoriza la cuenta consumidora de prueba.
4. El consumidor crea una base desde el share y consulta el resumen.

### Resultado

Lectura del resumen permitido, sin acceso automático a tablas fuente.

## Para recordar

El consumidor normalmente aporta cómputo en su propia cuenta; los reader accounts generan costos para el proveedor.

## Nota

Requiere dos cuentas o un reader account autorizado.
