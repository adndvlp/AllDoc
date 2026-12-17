---
titulo: Parsing y código de nivel superior
orden: 20
busqueda:
  - Parsing y código de nivel superior
  - Rendimiento y buenas prácticas
  - Diferir la lectura de configuración
plantilla: curso
---

## Explicación

El procesador puede importar repetidamente los archivos de DAG; operaciones pesadas allí degradan el rendimiento.

## Ejemplo [1] · Diferir la lectura de configuración

```python
@task
def configurar():
    return Variable.get("region", default="MX")
configurar()
```

Genera el grafo con configuración local ligera cuando sea posible.

### Resultado

El acceso a la variable ocurre al ejecutar.

## Para recordar

Evita llamadas HTTP, consultas SQL y Variable.get en nivel superior.
