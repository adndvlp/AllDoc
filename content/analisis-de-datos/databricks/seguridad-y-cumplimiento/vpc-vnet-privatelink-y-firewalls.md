---
titulo: VPC, VNet, PrivateLink y firewalls
orden: 40
busqueda:
  - VPC
  - VNet
  - PrivateLink
  - firewall
  - private connectivity
plantilla: curso
---

## Explicación

Los controles de red restringen conexiones entre clientes, compute, almacenamiento y servicios. AWS usa VPC y PrivateLink; Azure usa VNet y Private Link; GCP ofrece mecanismos propios.

## Ejemplo [1] · Comprobar acceso a un endpoint privado

1. Configura conectividad privada según el cloud y arquitectura admitidos.
2. Prueba una conexión desde una red autorizada.
3. Comprueba que el origen no permitido no puede acceder por la ruta restringida.

### Resultado

La conexión funciona únicamente según las reglas configuradas.

## Para recordar

La red privada no sustituye autenticación ni autorización.
