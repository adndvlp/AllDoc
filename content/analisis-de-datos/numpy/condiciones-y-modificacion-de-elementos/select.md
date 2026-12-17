---
titulo: select
orden: 30
busqueda:
  - select
  - crear tres segmentos de tickets.
plantilla: curso
---

## Explicación

np.select aplica varias condiciones en orden y devuelve la opción de la primera verdadera.

## Ejemplo [1] · Crear tres segmentos de tickets

```python probar
print(np.select([importes >= 300, importes >= 150], ['Alto', 'Medio'], default='Bajo'))
```

Ordena reglas de más específica a más general; default cubre el resto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['Bajo' 'Medio' 'Medio' 'Alto' 'Alto' 'Medio']
```

## Para recordar

Ordena reglas de más específica a más general; default cubre el resto.
