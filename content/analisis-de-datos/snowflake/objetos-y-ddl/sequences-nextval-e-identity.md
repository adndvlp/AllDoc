---
titulo: Sequences, NEXTVAL e IDENTITY
orden: 60
busqueda:
  - Sequences, NEXTVAL e IDENTITY
  - crear identificador automático
plantilla: curso
---

## Explicación

Las secuencias y las columnas IDENTITY/AUTOINCREMENT generan identificadores numéricos.

## Ejemplo [1] · Crear identificador automático

```sql
CREATE OR REPLACE TABLE DEMO_SEQ(ID NUMBER IDENTITY(1,1), LABEL VARCHAR);
INSERT INTO DEMO_SEQ(LABEL) VALUES('A');
SELECT * FROM DEMO_SEQ;
```

### Resultado

Una fila con ID generado y LABEL=A.

## Para recordar

No garantizan ausencia de huecos ni orden cronológico estricto.
