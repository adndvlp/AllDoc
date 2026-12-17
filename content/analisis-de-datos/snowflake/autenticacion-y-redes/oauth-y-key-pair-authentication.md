---
titulo: OAuth y Key-pair Authentication
orden: 30
busqueda:
  - OAuth y Key-pair Authentication
  - configurar una cuenta de servicio
plantilla: curso
---

## Explicación

OAuth usa tokens autorizados; key-pair autentica mediante un par criptográfico y una clave pública registrada.

## Ejemplo [1] · Configurar una cuenta de servicio

1. Un administrador configura un método no interactivo permitido (OAuth o key-pair).
2. Almacena credenciales en un gestor de secretos.
3. Ejecuta una consulta de prueba con un rol mínimo y valida rotación/revocación.

### Resultado

Conexión autorizada sin contraseñas incrustadas.

## Para recordar

Nunca incluyas claves privadas ni tokens en código o repositorios.
