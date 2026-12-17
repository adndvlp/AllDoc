---
titulo: Storage credentials y external locations
orden: 50
busqueda:
  - storage credential
  - external location
  - IAM
plantilla: curso
---

## Explicación

Una storage credential representa una identidad autorizada en el almacenamiento cloud; una external location vincula una ruta con esa credencial.

## Ejemplo [1] · Registrar acceso a un prefijo de archivos

1. Como administrador, crea una storage credential con una identidad cloud autorizada.
2. Registra la external location del prefijo de ingesta.
3. Concede acceso únicamente al grupo de ingesta.

### Resultado

La ruta registrada puede usarse por las identidades autorizadas.

## Para recordar

No guardes claves cloud dentro del código.

## Nota

Los pasos y credenciales dependen de AWS, Azure o GCP.
