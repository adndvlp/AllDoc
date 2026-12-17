---
titulo: DAYS y DATEDIF
orden: 60
busqueda:
  - DIAS
  - SIFECHA
  - diferencia fechas
plantilla: curso
---

## Explicación

DAYS calcula días entre fechas; DATEDIF calcula intervalos completos en unidades como años, meses o días.

## Ejemplo [1] · Medir antigüedad

```excel probar
=DAYS(DATE(2026,2,5),DATE(2026,1,5))
=DATEDIF(DATE(2025,1,5),DATE(2026,2,5),"m")
```

DATEDIF requiere inicio no posterior al final; evita su unidad MD por limitaciones conocidas.

### Resultado

31 días y 13 meses completos.

## Para recordar

DATEDIF requiere inicio no posterior al final; evita su unidad MD por limitaciones conocidas.
