---
titulo: Bucles, cursores y excepciones
orden: 40
busqueda:
  - Bucles, cursores y excepciones
  - acumular tres valores
plantilla: curso
---

## Explicación

FOR permite recorrer intervalos o resultados; un cursor recorre filas; EXCEPTION maneja errores previstos.

## Ejemplo [1] · Acumular tres valores

```sql
EXECUTE IMMEDIATE $$
DECLARE n NUMBER DEFAULT 0;
BEGIN
 FOR i IN 1 TO 3 DO n := n+i; END FOR;
 RETURN n;
END;
$$;
```

### Resultado

6\.

## Para recordar

Prefiere SQL por conjuntos cuando no necesitas lógica fila por fila.
