---
titulo: dbt clean y deps
orden: 110
busqueda:
  - dbt clean y deps
  - Reinstalar dependencias
plantilla: curso
---

## Explicación

clean elimina rutas configuradas en clean-targets; deps instala paquetes declarados.

## Ejemplo [1] · Reinstalar dependencias

```bash
dbt clean
dbt deps
```

No confundir limpieza local con DROP de relaciones.

### Resultado

Se eliminan directorios configurados y se reinstalan paquetes declarados; definir clean-targets: [target, dbt_packages] antes.

## Para recordar

No confundir limpieza local con DROP de relaciones.
