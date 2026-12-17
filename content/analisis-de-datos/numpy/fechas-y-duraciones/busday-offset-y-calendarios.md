---
titulo: busday_offset y calendarios
orden: 70
busqueda:
  - busday_offset y calendarios
  - calcular el siguiente día hábil con un festivo.
plantilla: curso
---

## Explicación

Desplaza una fecha en días hábiles, con reglas para fechas inicialmente no laborables. busdaycalendar permite personalizar calendario.

## Ejemplo [1] · Calcular el siguiente día hábil con un festivo

```python probar
cal = np.busdaycalendar(holidays=['2026-06-01'])
print(np.busday_offset('2026-05-29', 1, busdaycal=cal))
```

roll controla cómo ajustar una fecha no laborable antes del desplazamiento.

### Resultado · Ver resultado en NumPy 2.3.5

```text
2026-06-02
```

## Para recordar

roll controla cómo ajustar una fecha no laborable antes del desplazamiento.
