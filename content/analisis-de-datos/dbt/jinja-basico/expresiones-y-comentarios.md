---
titulo: Expresiones y comentarios
orden: 20
busqueda:
  - Expresiones y comentarios
  - Insertar un valor
plantilla: curso
---

## Explicación

Las expresiones {{ }} insertan texto; {% %} ejecuta instrucciones; {# #} comenta en Jinja.

## Ejemplo [1] · Insertar un valor

```sql
{# comentario interno #}
select {{ 2 + 3 }} as n
```

Los comentarios Jinja desaparecen del SQL compilado.

### Resultado

n=5; el comentario no aparece en SQL compilado.

## Para recordar

Los comentarios Jinja desaparecen del SQL compilado.
