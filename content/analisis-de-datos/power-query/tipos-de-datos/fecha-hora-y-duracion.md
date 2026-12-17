---
titulo: Fecha, hora y duración
orden: 30
busqueda:
  - date time datetime timezone duration
plantilla: curso
---

## Explicación

`date`, `time`, `datetime`, `datetimezone` y `duration` representan valores temporales diferentes.

## Ejemplo [1] · Crear una fecha con hora

```powerquery
#datetime(2026, 2, 3, 14, 30, 0)
```

Los últimos tres componentes son hora, minuto y segundo.

### Resultado

3 de febrero de 2026, 14:30:00, sin zona horaria.

## Para recordar

Una duración es un intervalo, no una fecha.
