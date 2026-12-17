---
titulo: dropna
orden: 40
busqueda:
  - dropna
  - conservar clientes con país
  - pandas valores nulos
plantilla: curso
---

## Explicación

Elimina filas o columnas que contienen nulos; subset restringe las columnas examinadas.

## Ejemplo [1] · Conservar clientes con país

```python probar
clientes.dropna(subset=['pais'])[['cliente_id','pais']]
```

No elimines una fila solo porque otra columna opcional está vacía.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id pais
0           1   MX
1           2   MX
2           3   ES
4           5   ES
```

## Para recordar

No elimines una fila solo porque otra columna opcional está vacía.
