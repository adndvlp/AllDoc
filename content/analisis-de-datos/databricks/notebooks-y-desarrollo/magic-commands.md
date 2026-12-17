---
titulo: Magic commands
orden: 20
busqueda:
  - "%sql"
  - "%python"
  - "%md"
  - "%pip"
  - "%sh"
  - "%run"
plantilla: curso
---

## Explicación

Los comandos de celda como %sql, %python y %md seleccionan lenguaje; %pip instala dependencias y %sh ejecuta comandos de shell donde esté permitido.

## Ejemplo [1] · Consultar desde un notebook Python

```sql
%sql
SELECT COUNT(*) AS pedidos FROM orders;
```

### Resultado

Una fila con `pedidos = 8`.

## Para recordar

El magic se coloca al principio de la celda.

## Nota

%sql es sintaxis de notebook, no del editor SQL. Scala y R dependen del compute; %sh no está disponible en todos los entornos.
