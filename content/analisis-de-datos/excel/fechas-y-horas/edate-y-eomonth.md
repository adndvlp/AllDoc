---
titulo: EDATE y EOMONTH
orden: 50
busqueda:
  - FECHA.MES
  - FIN.MES
plantilla: curso
---

## Explicación

Desplazan una fecha por meses o devuelven el último día del mes indicado.

## Ejemplo [1] · Obtener periodo siguiente

```excel probar
=EDATE(DATE(2026,1,5),1)
=EOMONTH(DATE(2026,2,5),0)
```

EOMONTH con 0 obtiene el final del mismo mes.

### Resultado

5 de febrero y 28 de febrero de 2026.

## Para recordar

EOMONTH con 0 obtiene el final del mismo mes.
