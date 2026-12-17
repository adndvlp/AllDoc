---
titulo: dag_run.conf
orden: 40
busqueda:
  - dag_run.conf
  - Variables, Params y contexto
  - Recibir un país manualmente
plantilla: curso
---

## Explicación

Contiene configuración aportada al disparar una ejecución; no sustituye automáticamente la validación de Params.

## Ejemplo [1] · Recibir un país manualmente

```python
@task
def configurar():
    conf = get_current_context()["dag_run"].conf or {}
    pais = conf.get("pais", "MX")
    if pais not in {"MX", "ES"}:
        raise ValueError("País inválido")
    print(pais)
configurar()
```

Dispara mediante UI o CLI con ese JSON.

### Resultado

Con conf={"pais":"ES"} imprime ES; sin configuración imprime MX.

## Para recordar

Valida valores externos antes de utilizarlos.
