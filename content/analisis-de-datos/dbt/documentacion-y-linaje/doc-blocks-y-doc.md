---
titulo: Doc blocks y doc()
orden: 20
busqueda:
  - Doc blocks y doc()
  - Crear models/revenue_docs.md
plantilla: curso
---

## Explicación

Un bloque docs guarda texto Markdown reutilizable en descripciones.

## Ejemplo [1] · Crear models/revenue_docs.md

```markdown
{% docs revenue_definition %}
Importe total de pedidos completados, sin incluir cancelados.
{% enddocs %}
```

El archivo Markdown debe estar en una ruta de documentación reconocida.

### Resultado

En YAML usar description: "{{ doc('revenue_definition') }}"; docs muestra el texto del bloque.

## Para recordar

El archivo Markdown debe estar en una ruta de documentación reconocida.
