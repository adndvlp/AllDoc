---
titulo: Exportar datos
orden: 10
busqueda:
  - exportar datos
  - qué es exportar datos
  - cómo usar exportar datos en pandas
plantilla: curso
---

## Explicación

Los métodos to_* guardan resultados en formatos externos o los devuelven como texto.

## Ejemplo [1] · Generar CSV de dos pedidos

```python probar
pedidos[['pedido_id','monto']].head(2).to_csv(index=False).strip()
```

Especifica separador y codificación si el consumidor los necesita.

### Resultado · Ver resultado en pandas 2.2.3

```text
pedido_id,monto
101,100
102,200
```

## Para recordar

Decide si el índice forma parte de los datos a exportar.
