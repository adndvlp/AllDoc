---
titulo: dbt debug
orden: 20
busqueda:
  - dbt debug
  - Comprobar conexión
plantilla: curso
---

## Explicación

Valida archivos de configuración y conexión.

## Ejemplo [1] · Comprobar conexión

```bash
dbt debug --target dev
```

Usarlo antes de diagnosticar SQL cuando no conecta.

### Resultado

All checks passed si el perfil y los permisos son válidos.

## Para recordar

Usarlo antes de diagnosticar SQL cuando no conecta.
