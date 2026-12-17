---
titulo: Gateway local
orden: 30
busqueda:
  - on premises gateway
  - gateway connection
plantilla: curso
---

## Explicación

El gateway permite al servicio acceder a datos en una red privada sin exponer directamente el servidor.

## Ejemplo [1] · Vincular SQL Server local

1. Con administrador autorizado instala/configura gateway estándar en máquina accesible al origen.
2. Registra origen SQL Server con credenciales permitidas y asigna conexión al modelo.

### Resultado

El modelo muestra una conexión de gateway válida si red, credenciales y permisos son correctos.

## Para recordar

Servidor y base deben coincidir con la conexión del modelo.
