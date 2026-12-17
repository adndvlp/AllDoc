---
titulo: CheckConstraint y UniqueConstraint
orden: 40
busqueda:
  - CheckConstraint y UniqueConstraint
  - Crear restricciones de negocio
plantilla: curso
---

## Explicación

CheckConstraint valida condiciones; UniqueConstraint declara unicidad de una o varias columnas.

## Ejemplo [1] · Crear restricciones de negocio

```python probar
m=MetaData()
t=Table("tarifas",m,Column("zona",String),Column("producto",String),Column("precio",Integer),sa.UniqueConstraint("zona","producto",name="uq_tarifa"),sa.CheckConstraint("precio >= 0",name="ck_precio"))
print(sorted(c.name for c in t.constraints if c.name))
```

Las restricciones compuestas se declaran sobre Table.

### Resultado · Ver resultado

['ck_precio', 'uq_tarifa']

## Para recordar

Las restricciones compuestas se declaran sobre Table.
