---
titulo: notna
orden: 100
busqueda:
  - notna
  - seleccionar clientes con país conocido
  - pandas valores nulos
plantilla: curso
---

## Explicación

Construye una máscara verdadera para valores presentes.

## Ejemplo [1] · Seleccionar clientes con país conocido

```python probar
clientes.loc[clientes['pais'].notna(),['cliente_id','pais']]
```

Es la operación complementaria de isna.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id pais
0           1   MX
1           2   MX
2           3   ES
4           5   ES
```

## Para recordar

Es la operación complementaria de isna.
