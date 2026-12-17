---
titulo: TODAY y NOW
orden: 60
busqueda:
  - hoy
  - fecha actual
  - relativo
plantilla: curso
---

## Explicación

Devuelven fecha actual y fecha-hora actual respectivamente.

## Ejemplo [1] · Calcular antigüedad

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
DATEDIFF('day',[Fecha],TODAY())
```

### Resultado

Días entre el pedido y la fecha actual; cambia cada día.

## Para recordar

El resultado depende del reloj y entorno de ejecución.
