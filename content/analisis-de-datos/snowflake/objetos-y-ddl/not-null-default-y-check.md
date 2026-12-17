---
titulo: NOT NULL, DEFAULT y CHECK
orden: 50
busqueda:
  - NOT NULL, DEFAULT y CHECK
  - proteger cantidades positivas
plantilla: curso
---

## Explicación

NOT NULL impide ausentes, DEFAULT asigna un valor omitido y CHECK impone condiciones en tablas estándar compatibles con la funcionalidad actual.

## Ejemplo [1] · Proteger cantidades positivas

```sql
CREATE OR REPLACE TABLE DEMO_CHECK(ID NUMBER NOT NULL, QTY NUMBER NOT NULL DEFAULT 1 CHECK(QTY>0));
INSERT INTO DEMO_CHECK(ID) VALUES(1);
SELECT * FROM DEMO_CHECK;
```

### Resultado

1,1. Intentar insertar QTY=0 falla por CHECK.

## Para recordar

CHECK para tablas estándar es GA desde abril de 2026; antes no estaba disponible como hoy. Un CHECK no sustituye NOT NULL.

## Nota

Verificar restricciones y compatibilidad de cargas antes de añadir CHECK a tablas existentes.
