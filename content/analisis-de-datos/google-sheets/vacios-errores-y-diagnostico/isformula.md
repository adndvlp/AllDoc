---
titulo: ISFORMULA
orden: 75
ensena: funcion-isformula
terminos: [ISFORMULA]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/6270316?hl=es-419
busqueda: [ISFORMULA, saber si una celda tiene fórmula, número escrito a mano, fórmula borrada]
---

## Qué aprenderás

A saber si un número lo calculó una fórmula o lo escribió alguien.

## Para qué sirve

Una columna de totales debería calcularse sola. Pero alguien escribió un número encima de una de las fórmulas. Hoy el número es correcto; el día que cambie la cantidad, ya no.

## Idea intuitiva

En la pared hay dos relojes y los dos marcan las 6. Uno funciona. El otro es un dibujo. Ahora mismo no los distingues; dentro de una hora, sí.

```datos
tablas:
  - nombre: dos relojes
    columnas: ['reloj', 'ahora', 'en 1 hora']
    filas:
      - ['funciona', '6:00', '7:00']
      - ['dibujo', '6:00', '6:00']
descripcion: Dos relojes que ahora marcan las 6. Dentro de una hora, el que funciona marca las 7 y el dibujo sigue marcando las 6.
```

## Definición precisa

La función **ISFORMULA**, que se llama igual en la ayuda en español, devuelve TRUE si la celda contiene una fórmula, y FALSE si contiene un dato escrito o está vacía. No mira si el resultado es correcto.

## Ejemplo [un-importe] · Comprobar si el importe se calcula

J2 de Ventas muestra 200. ¿Es un número escrito o el resultado de una fórmula?

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=ISFORMULA(Ventas!J2)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
TRUE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ISFORMULA(Ventas!J2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, =ISFORMULA(Ventas!J2).
```

Hay una fórmula. Si cambia la cantidad o el precio del pedido, el importe cambiará solo.

## Comprueba

E2 de Ventas guarda la cantidad del pedido, que es 2 y se escribió a mano. ¿Qué daría ISFORMULA con ella? ¿Es un problema?

### Respuesta

FALSE, y no es un problema. Las cantidades tienen que escribirse; los importes, calcularse.

## Error frecuente

Creer que una columna se calcula entera porque sus números cuadran. Cada hora de limpieza se paga a 10. Alguien escribió 30 a mano en C3. Después las horas de la cocina subieron de 3 a 5, y el pago no se movió:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Limpieza
  barra-de-formulas: "=ISFORMULA(C3)"
  pestanas: [Horas]
hoja:
  datos:
    - ['lugar', 'horas', 'pago', '¿fórmula?']
    - ['patio', 2, 20, 'TRUE']
    - ['cocina', 5, 30, 'FALSE']
    - ['baño', 1, 10, 'TRUE']
  pestana: Horas
  mostrar: A1:D4
  seleccionar: D3
descripcion: La hoja Horas del archivo Limpieza. El patio lleva 2 horas y se paga a 20; el baño, 1 y 10. La cocina lleva 5 horas, pero su pago dice 30. La columna D muestra TRUE, FALSE y TRUE. D3 está seleccionada.
```

La columna D lo descubre: C3 es la única sin fórmula. Haz clic en C2, arrastra la marca azul de su esquina hasta C3 y mostrará 50.

## Para recordar

Dos celdas con el mismo número pueden no portarse igual mañana.

## Ejercicio

En una frutería, el total es kilos por precio y tendría que calcularse en las cuatro filas. ¿Qué escribes en D2 para que diga «a mano» donde no haya fórmula y «ok» donde la haya, y copiarlo hasta D5? ¿Qué muestran las cuatro celdas? ¿Hay algún total equivocado?

```datos
tablas:
  - nombre: hoja Frutas
    columnas: ['kilos (A)', 'precio (B)', 'total (C)']
    filas:
      - ['2', '30', '=A2*B2']
      - ['4', '25', '=A3*B3']
      - ['3', '20', '60']
      - ['5', '10', '40']
descripcion: Cuatro filas. En las filas 2 y 3, la columna C tiene una fórmula que multiplica A por B. En la fila 4 hay 3 kilos a 20 y C tiene 60 escrito a mano. En la fila 5 hay 5 kilos a 10 y C tiene 40 escrito a mano. En D diría ok o a mano.
```

### Solución

`=IF(ISFORMULA(C2),"ok","a mano")`: ok, ok, a mano y a mano. El de la fila 5 está mal: 5 × 10 es 50, no 40. El de la fila 4 es correcto hoy, pero no cambiará si cambian los kilos.
