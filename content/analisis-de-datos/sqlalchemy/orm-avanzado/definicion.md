---
titulo: "ORM: atributos y patrones avanzados"
orden: 10
busqueda:
  - Definición
  - Inspeccionar las columnas mapeadas
plantilla: curso
---

## Explicación

Los atributos híbridos y los mapeos especializados amplían cómo se representan y consultan entidades. Son útiles cuando una aplicación requiere más que consultas relacionales directas.

## Ejemplo [1] · Inspeccionar las columnas mapeadas

```python probar
print([p.key for p in inspect(Cliente).column_attrs])
```

Para análisis, usa primero expresiones SQL simples.

### Resultado · Ver resultado

['id', 'nombre', 'pais', 'alta']

## Para recordar

Para análisis, usa primero expresiones SQL simples.

## Nota

Requiere la preparación ORM de Datos compartidos.
