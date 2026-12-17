---
titulo: Params y validación
orden: 30
busqueda:
  - Params y validación
  - Variables, Params y contexto
  - Validar un límite mínimo
plantilla: curso
---

## Explicación

Param permite definir valores predeterminados y restricciones JSON Schema para entradas del DAG.

## Ejemplo [1] · Validar un límite mínimo

```python
# En el encabezado: params={"limite": Param(2, type="integer", minimum=1)}
@task
def mostrar():
    print(get_current_context()["params"]["limite"])
mostrar()
```

Activa el formulario de trigger para probar un valor válido.

### Resultado

El valor predeterminado es 2; un valor inválido como 0 se rechaza al validar parámetros.

## Para recordar

Usa Params para configurar un run sin editar código.
