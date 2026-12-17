---
titulo: AssetAlias
orden: 40
busqueda:
  - AssetAlias
  - Assets y dependencias entre DAGs
  - Publicar un asset elegido dinámicamente
plantilla: curso
---

## Explicación

Permite declarar una salida cuyo asset concreto se resuelve en tiempo de ejecución.

## Ejemplo [1] · Publicar un asset elegido dinámicamente

```python
from airflow.sdk import AssetAlias
alias = AssetAlias("ventas-dinamicas")
@task(outlets=[alias])
def publicar():
    ctx = get_current_context()
    ctx["outlet_events"][alias].add(Asset("alldoc://ventas/mx"))
publicar()
```

Un consumidor puede declarar el mismo AssetAlias en su schedule.

### Resultado

Se registra una asociación del alias con el asset MX al publicar.

## Para recordar

La asociación se establece al emitir un evento para el alias.
