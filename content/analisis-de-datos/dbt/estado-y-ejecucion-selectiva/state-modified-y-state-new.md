---
titulo: state:modified y state:new
orden: 20
busqueda:
  - state:modified y state:new
  - Detectar cambios después de editar un modelo
plantilla: curso
---

## Explicación

modified detecta cambios respecto al manifest anterior, new identifica nodos sin identidad equivalente en él.

## Ejemplo [1] · Detectar cambios después de editar un modelo

```bash
dbt ls --state state --select state:modified
```

Compara definiciones, no necesariamente cambios en filas de origen.

### Resultado

Lista nodos cuya definición relevante cambió; si se añade lab_example, state:new lo identifica.

## Para recordar

Compara definiciones, no necesariamente cambios en filas de origen.
