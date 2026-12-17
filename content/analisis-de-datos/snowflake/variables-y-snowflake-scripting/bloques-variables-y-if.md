---
titulo: Bloques, variables y IF
orden: 30
busqueda:
  - Bloques, variables y IF
  - evaluar un umbral en un bloque
plantilla: curso
---

## Explicación

Un bloque SQL Scripting declara variables, ejecuta sentencias y puede devolver un valor.

## Ejemplo [1] · Evaluar un umbral en un bloque

```sql
EXECUTE IMMEDIATE $$
DECLARE n NUMBER DEFAULT 8;
BEGIN
 IF (n >= 5) THEN RETURN 'OK'; END IF;
 RETURN 'LOW';
END;
$$;
```

### Resultado

OK.

## Para recordar

Usa := para asignar y RETURN para devolver el resultado.
