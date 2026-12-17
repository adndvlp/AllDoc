---
titulo: Autenticación y OAuth
orden: 20
busqueda:
  - Autenticación y OAuth
  - preparar acceso de lectura
plantilla: curso
---

## Explicación

OAuth delega permisos de un usuario; una cuenta de servicio actúa con su propia identidad y necesita acceso al archivo.

## Ejemplo [1] · Preparar acceso de lectura

En proyecto Google Cloud habilita Sheets API; configura OAuth según quickstart oficial con scope spreadsheets.readonly; autoriza cuenta con acceso al archivo de prueba. Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

La aplicación obtiene credenciales para leer archivos permitidos; no escribir con ese scope.

## Para recordar

Usa scopes mínimos y guarda credenciales fuera del repositorio.
