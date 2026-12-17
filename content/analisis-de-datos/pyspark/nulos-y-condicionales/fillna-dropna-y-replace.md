---
titulo: fillna, dropna y replace
orden: 20
busqueda:
  - fillna
  - dropna y replace
  - completar países faltantes
  - nulos y condicionales
plantilla: curso
---

## Explicación

`fillna` rellena nulos; `dropna` elimina filas según nulos; `replace` sustituye valores concretos.

## Ejemplo [1] · Completar países faltantes

```python
customers.fillna({"country":"Unknown"}).select("customer_id", "country").orderBy("customer_id").show()
```

### Resultado

(1,MX), (2,MX), (3,ES), (4,Unknown), (5,ES).

## Para recordar

Especifica columnas para no modificar campos ajenos.
