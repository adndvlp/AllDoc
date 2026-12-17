---
titulo: Dynamic DAG Generation
orden: 10
busqueda:
  - Definición
  - Dynamic DAG Generation
  - Generar tareas por país
plantilla: curso
---

## Explicación

Genera estructuras de DAG durante el parsing a partir de configuración conocida antes de ejecutar.

## Ejemplo [1] · Generar tareas por país

```python
for pais in sorted(["MX", "ES"]):
    EmptyOperator(task_id=f"cargar_{pais.lower()}")
```

No es dynamic task mapping: la cantidad ya se conoce al construir el grafo.

### Resultado

Aparecen cargar_es y cargar_mx desde el momento de importación.

## Para recordar

Usa orden estable y evita consultas de red durante el parsing.
