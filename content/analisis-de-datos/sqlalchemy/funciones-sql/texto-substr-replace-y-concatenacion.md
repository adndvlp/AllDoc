---
titulo: "Texto: substr, replace y concatenación"
orden: 30
busqueda:
  - "Texto: substr, replace y concatenación"
  - Construir etiquetas
plantilla: curso
---

## Explicación

substr() extrae texto en SQLite; replace() reemplaza ocurrencias. concat() o el operador + para columnas String construyen concatenación según dialecto.

## Ejemplo [1] · Construir etiquetas

```python probar
ver(select((clientes.c.nombre+literal(" - ")+func.coalesce(clientes.c.pais,"?")).label("etiqueta")).order_by(clientes.c.id))
```

Usa + sobre expresiones String, no sobre enteros, para concatenar.

### Resultado · Ver resultado

```text
('etiqueta',)
[('Ana - MX',), ('Luis - MX',), ('Marta - ES',), ('Noa - ?',), ('Eva - ES',)]
```

## Para recordar

Usa + sobre expresiones String, no sobre enteros, para concatenar.
