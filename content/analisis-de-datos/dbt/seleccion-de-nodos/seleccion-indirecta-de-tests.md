---
titulo: Selección indirecta de tests
orden: 80
busqueda:
  - Selección indirecta de tests
  - Excluir tests indirectos
plantilla: curso
---

## Explicación

Controla cuándo incluir un test por selección de los modelos que referencia.

## Ejemplo [1] · Excluir tests indirectos

```bash
dbt build --select fct_orders --indirect-selection empty
```

eager incluye tests si algún padre es seleccionado; cautious exige todos; buildable también considera ancestros; empty omite tests indirectos.

### Resultado

Construye fct_orders sin seleccionar sus tests por asociación indirecta; tests seleccionados explícitamente siguen siendo otra posibilidad.

## Para recordar

eager incluye tests si algún padre es seleccionado; cautious exige todos; buildable también considera ancestros; empty omite tests indirectos.
