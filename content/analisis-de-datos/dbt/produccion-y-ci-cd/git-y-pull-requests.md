---
titulo: Git y pull requests
orden: 20
busqueda:
  - Git y pull requests
  - Versionar un cambio local
plantilla: curso
---

## Explicación

Git versiona SQL, YAML, macros y tests, y un pull request permite revisar los cambios.

## Ejemplo [1] · Versionar un cambio local

```bash
git init
git add dbt_project.yml models seeds tests macros snapshots analyses
git commit -m 'Initial dbt models'
```

No versionar credenciales, entornos virtuales ni artefactos temporales salvo necesidad explícita.

### Resultado

Un commit contiene el código del proyecto si Git está configurado; crear .gitignore para target/, logs/, dbt_packages/, .venv/ y secretos.

## Para recordar

No versionar credenciales, entornos virtuales ni artefactos temporales salvo necesidad explícita.
