---
titulo: Programar un flujo
orden: 35
busqueda: [flujo de nube programado, scheduled cloud flow, Recurrence, ejecutar un script cada semana, UTC, automatizar un informe semanal]
ensena: flujo-programado
terminos: [flujo programado, flujos programados, Periodicidad, zona horaria, zonas horarias]
requiere: [analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/power-automate]
referencia: https://learn.microsoft.com/es-es/power-automate/run-scheduled-tasks
---

## Qué aprenderás

A hacer que un flujo empiece solo, el día y a la hora que elijas.

## Para qué sirve

El informe tiene que estar listo los lunes a las 8 de la mañana. El botón funciona, pero alguien tiene que acordarse de pulsarlo, y este lunes estás de vacaciones.

## Idea intuitiva

El riego automático abre el agua a las 6, haya alguien en casa o no. Solo mira su propio reloj. Si ese reloj tiene la hora de otra ciudad, riega a las 6 de allá.

```datos
tablas:
  - nombre: 'riego puesto a las 6:00'
    columnas: ['su reloj', 'tu reloj', 'qué pasa']
    filas: [['6:00', '6:00', 'riega a tiempo'], ['6:00', '0:00', 'riega de noche']]
    resaltar: {filas: [2]}
descripcion: El riego está puesto a las 6:00. Si su reloj y el tuyo marcan las 6:00, riega a tiempo. Si su reloj marca las 6:00 y el tuyo las 0:00, riega de noche.
```

## Definición precisa

Un **flujo programado** (scheduled cloud flow) empieza a una hora, sin botón. Su desencadenador se llama **Periodicidad** (Recurrence) y tiene estos campos:

- Intervalo y Frecuencia (Interval, Frequency): cada cuánto se repite. Con 1 y Semana, todas las semanas. Con 2 y Semana, una sí y otra no.
- En estos días (On these days): qué días de la semana.
- A estas horas (At these hours): de 0 a 23. Las 17 son las 5 de la tarde.
- En estos minutos (At these minutes): de 0 a 59. Se combina con cada hora que hayas puesto.
- Zona horaria (Time zone): a qué reloj hace caso.
- Hora de inicio (Start time): desde qué día cuenta. Se llena sola al crear el flujo.

Una **zona horaria** es el conjunto de lugares que tienen la misma hora. Para compararlas se usa la hora UTC, que es igual para todo el mundo. Ciudad de México está en UTC−6: su reloj va seis horas por detrás.

```datos
tablas:
  - nombre: 'cuando en UTC son las 14:00'
    columnas: ['ciudad', 'zona', 'su hora']
    filas: [['Ciudad de México', 'UTC−6', '8:00'], ['Bogotá', 'UTC−5', '9:00'], ['Buenos Aires', 'UTC−3', '11:00']]
descripcion: Cuando en UTC son las 14:00, en Ciudad de México, UTC−6, son las 8:00. En Bogotá, UTC−5, son las 9:00. En Buenos Aires, UTC−3, son las 11:00.
```

Si no eliges zona horaria, Power Automate usa la hora UTC.

## Ejemplo [1] · El informe de los lunes

La tienda está en Ciudad de México y quiere el informe cada lunes a las 8 de la mañana.

1. En make.powerautomate.com, pulsa Crear y elige el flujo programado (Flujo de nube programado, Scheduled cloud flow).
2. Escribe el nombre, Informe de los lunes. En A partir de (Starting) va el día desde el que cuenta: en la figura es el domingo 1 de marzo de 2026. Si lo estás haciendo de verdad, deja la fecha de hoy. No cambies la hora que trae al lado: la del informe se pone en el paso 4. En Repetir cada (Repeat every) elige 1 y Semana (Week), y deja marcado solo el lunes. Pulsa Crear.

```interfaz
app: power-automate-crear-flujo
resaltar: [repetir-cada, en-estos-dias]
valores:
  barra-de-titulo: 'Crear un flujo de nube programado'
  nombre-de-flujo: 'Informe de los lunes'
  a-partir-de: '1 mar 2026, 8:00'
  repetir-cada: '1 Semana'
  en-estos-dias: 'L'
descripcion: 'El cuadro Crear un flujo de nube programado. El nombre de flujo es Informe de los lunes. A partir de: 1 de marzo de 2026, a las 8:00. Repetir cada: 1 semana, resaltado. En estos días: L, de lunes, resaltado. Abajo están los botones Crear y Cancelar.'
```

3. El flujo se abre con un recuadro, Periodicidad. Haz clic en él. Si no ves todos los campos, pide que muestre el resto (Mostrar todo o Mostrar opciones avanzadas; en inglés, Show all).
4. Elige la zona horaria de la tienda. En A estas horas elige 8, y en En estos minutos escribe 0. Después mira Hora de inicio: es la fecha del cuadro anterior, escrita con el año delante. Si termina en Z, borra esa letra. Z significa UTC, y con ella Power Automate no hace caso de la zona que elegiste.

```interfaz
app: power-automate-periodicidad
resaltar: [zona-horaria, hora-de-inicio, a-estas-horas]
valores:
  zona-horaria: '(UTC-06:00) Guadalajara, Ciudad de México, Monterrey'
  hora-de-inicio: '2026-03-01T08:00:00'
  en-estos-dias: 'lunes'
  a-estas-horas: '8'
  en-estos-minutos: '0'
descripcion: 'El panel del desencadenador Periodicidad. Intervalo: 1. Frecuencia: Semana. Zona horaria, resaltada: UTC-06:00, Guadalajara, Ciudad de México, Monterrey. Hora de inicio, también resaltada: 2026-03-01T08:00:00, sin Z al final. En estos días: lunes. A estas horas, resaltado: 8. En estos minutos: 0.'
```

5. Debajo, agrega las mismas dos acciones que en «Power Automate» (Ejecutar script con Preparar informe y, después, con Copiar clientes). Guarda el flujo (Guardar, Save).

### Resultado

Nadie tiene que pulsar nada. El flujo empieza por su cuenta en estas fechas, y sigue igual cada semana:

```datos
tablas:
  - nombre: 'Informe de los lunes'
    columnas: ['vez', 'fecha', 'hora de la tienda']
    filas: [['1', '2026-03-02', '8:00'], ['2', '2026-03-09', '8:00'], ['3', '2026-03-16', '8:00']]
descripcion: Las tres primeras veces que empieza el flujo Informe de los lunes, a las 8:00 de la tienda. La primera, el 2 de marzo de 2026; la segunda, el 9 de marzo; la tercera, el 16 de marzo.
```

Para ver cómo le fue, haz clic en su nombre en la lista de tus flujos (Mis flujos, My flows). El historial de ejecuciones (Run history) tiene una línea por cada vez, con la hora y si terminó bien.

Si solo era una prueba, apágalo ahí mismo (Desactivar, Turn off). Si no, seguirá ejecutándose cada lunes.

## Comprueba

Otro flujo tiene En estos días: lunes y jueves. A estas horas: 9 y 17. En estos minutos: 30. ¿A qué horas empieza? ¿Cuántas veces por semana?

### Respuesta

A las 9:30 y a las 17:30, porque los minutos se combinan con cada hora. Son dos veces al día en dos días: cuatro por semana.

## Error frecuente

Dejar vacía la zona horaria. La tienda pidió el informe a las 8, y el historial de ejecuciones dice que empezó a las 2 de la madrugada. A las 7 alguien corrigió el nombre de un cliente, y el informe salió con el equivocado.

```interfaz
app: power-automate-periodicidad
resaltar: zona-horaria
valores:
  hora-de-inicio: '2026-03-01T08:00:00Z'
  en-estos-dias: 'lunes'
  a-estas-horas: '8'
  en-estos-minutos: '0'
descripcion: 'El panel del desencadenador Periodicidad. El campo Zona horaria, resaltado, está vacío. Los demás dicen: Intervalo: 1. Frecuencia: Semana. Hora de inicio: 2026-03-01T08:00:00Z. En estos días: lunes. A estas horas: 8. En estos minutos: 0.'
```

El flujo hizo lo que decía: empezó a las 8 de la hora UTC. En Ciudad de México son seis horas menos: 8 − 6 = 2.

Elige la zona, quita la Z de Hora de inicio y guarda. También podrías poner 14 en lugar de 8, pero quien lea el flujo después creerá que es para las 2 de la tarde. Y si tu ciudad cambia de hora en verano, la cuenta dejará de servir. Con la zona elegida, Power Automate hace ese cambio por ti.

## Para recordar

Un flujo programado sigue en marcha aunque ya nadie use el informe. Anota quién lo creó y cuándo hay que apagarlo.

## Ejercicio

Una escuela de Bogotá quiere que un script prepare la lista de asistencia los martes y los viernes a las 6:30 de la mañana. Quien armó el flujo puso Intervalo: 1. Frecuencia: Semana. En estos días: martes y viernes. A estas horas: 6. En estos minutos: 30. La zona horaria está vacía. Bogotá está en UTC−5.

1. ¿A qué hora de Bogotá empieza el flujo tal como está?
2. Alguien propone poner 11 en lugar de 6. ¿Empezaría a la hora que quiere la escuela? ¿Qué cambiarías tú?
3. Ya corregido, ¿cuántas veces se ejecuta en cuatro semanas?
4. El curso siguiente, la lista solo hace falta cada tres semanas, los mismos dos días. ¿Qué campo cambias, y qué escribes?

### Solución

1. A la 1:30 de la madrugada. Son las 6:30 en UTC, y Bogotá va cinco horas por detrás: 6 − 5 = 1.
2. Sí: 11 − 5 = 6. Pero quien lea el flujo creerá que empieza a las 11:30. Es mejor elegir la zona de Bogotá, comprobar que Hora de inicio no termine en Z y dejar el 6 y el 30.
3. Ocho: dos por semana durante cuatro semanas.
4. Intervalo: 3. La frecuencia sigue siendo Semana.
