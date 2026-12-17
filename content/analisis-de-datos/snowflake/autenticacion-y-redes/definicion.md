---
titulo: Autenticación y redes
orden: 10
busqueda:
  - Autenticación y redes
  - Definición
  - validar una sesión autorizada
plantilla: curso
---

## Explicación

La autenticación verifica la identidad; el control de acceso decide qué puede hacer y la red limita desde dónde puede conectarse.

## Ejemplo [1] · Validar una sesión autorizada

```sql
SELECT CURRENT_USER(),CURRENT_ROLE(),CURRENT_ACCOUNT();
```

### Resultado

Usuario, rol y cuenta reales de la conexión.

## Para recordar

No confundas iniciar sesión con tener permisos de consulta.
