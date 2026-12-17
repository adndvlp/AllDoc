---
titulo: Estructuras heterogéneas
orden: 50
busqueda:
  - JSON plano
  - anidado
  - heterogéneo
plantilla: curso
---

## Explicación

Un arreglo puede mezclar tipos y los objetos pueden tener campos diferentes; esto no garantiza una estructura tabular consistente.

## Ejemplo [1] · Ver campos diferentes

```python probar
datos = json.loads('[{"id": 1}, {"id": 2, "monto": 10}, null]')
print([type(x).__name__ for x in datos])
```

El formato permite un nulo junto a objetos.

### Resultado

`['dict', 'dict', 'NoneType']`.

## Para recordar

Valida la estructura que necesita tu análisis.
