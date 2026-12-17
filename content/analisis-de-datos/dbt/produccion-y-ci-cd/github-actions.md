---
titulo: GitHub Actions
orden: 70
busqueda:
  - GitHub Actions
  - Paso de workflow (dentro de jobs.<id>.steps)
plantilla: curso
---

## Explicación

Un workflow de CI puede preparar dependencias y ejecutar dbt con secretos y un target aislado.

## Ejemplo [1] · Paso de workflow (dentro de jobs.<id>.steps)

```yaml
- name: Validate dbt
  env:
    DBT_ENV_SECRET_PASSWORD: ${{ secrets.DBT_PASSWORD }}
  run: dbt deps && dbt build --target ci
```

El runner necesita conectividad al warehouse y un perfil válido.

### Resultado

Paso exitoso solo si ambos comandos terminan con código 0; presupone checkout, Python, adaptador y perfil configurados.

## Para recordar

El runner necesita conectividad al warehouse y un perfil válido.
