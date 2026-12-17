---
titulo: Fernet y rotación de secretos
orden: 30
busqueda:
  - Fernet y rotación de secretos
  - Seguridad
  - Planificar rotación de clave
plantilla: curso
---

## Explicación

Fernet cifra campos sensibles guardados en la base de metadatos; la clave debe protegerse y rotarse con el procedimiento oficial.

## Ejemplo [1] · Planificar rotación de clave

1. Haz respaldo de metadatos y conserva la clave previa de forma segura.
2. Configura nueva clave y anterior según la guía de rotación.
3. Ejecuta airflow rotate-fernet-key y valida conexiones.
4. Retira la clave anterior cuando se confirme la migración.

Operación administrativa; prueba en staging antes de producción.

### Resultado

Las conexiones existentes siguen siendo legibles tras la rotación correcta.

## Para recordar

El cifrado no reemplaza el control de acceso.
