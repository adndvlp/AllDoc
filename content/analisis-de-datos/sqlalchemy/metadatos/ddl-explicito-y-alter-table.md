---
titulo: DDL explícito y ALTER TABLE
orden: 50
busqueda:
  - DDL explícito y ALTER TABLE
  - Generar el DDL sin ejecutarlo
plantilla: curso
---

## Explicación

CreateTable y DropTable representan DDL. Para cambios de esquema usa SQL del dialecto o Alembic.

## Ejemplo [1] · Generar el DDL sin ejecutarlo

```python probar
from sqlalchemy.schema import CreateTable
print(str(CreateTable(clientes).compile(dialect=engine.dialect)).strip())
```

No existe una operación Core universal de ALTER TABLE para todas las modificaciones.

### Resultado · Ver resultado

```text
CREATE TABLE clientes (
	id INTEGER NOT NULL, 
	nombre VARCHAR(60) NOT NULL, 
	pais VARCHAR(30), 
	alta DATE NOT NULL, 
	PRIMARY KEY (id)
)
```

## Para recordar

No existe una operación Core universal de ALTER TABLE para todas las modificaciones.
