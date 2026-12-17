---
titulo: TARGET_LAG y DOWNSTREAM
orden: 20
busqueda:
  - TARGET_LAG y DOWNSTREAM
  - cambiar meta de frescura
plantilla: curso
---

## Explicación

TARGET_LAG expresa una meta de atraso respecto a datos fuente; DOWNSTREAM delega el momento de refresco a consumidores dependientes.

## Ejemplo [1] · Cambiar meta de frescura

```sql
ALTER DYNAMIC TABLE DEMO_DT SET TARGET_LAG='10 minutes';
SHOW DYNAMIC TABLES LIKE 'DEMO_DT';
```

### Resultado

Meta de 10 minutos configurada para DEMO_DT.

## Para recordar

No es un horario exacto ni una garantía de latencia.
