---
titulo: NOT
orden: 47
ensena: funcion-not
terminos: [NOT]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/and, analisis-de-datos/google-sheets/funciones-logicas/or]
referencia: https://support.google.com/docs/answer/3093305?hl=es-419
busqueda: [NOT, NO, lo contrario, negar una condición, dar la vuelta a una respuesta]
---

## Qué aprenderás

A obtener la respuesta contraria sin volver a escribir la condición.

## Para qué sirve

Ya tienes la fórmula que dice qué pedidos llevan cupón. Ahora quieres señalar los otros, los que no lo llevan. No hace falta pensar la fórmula de nuevo; basta con darle la vuelta.

## Idea intuitiva

El cartel de una tienda tiene dos caras: abierto y cerrado. Si lo giras, dice lo contrario.

```datos
tablas:
  - nombre: el cartel, girado
    columnas: [decía, dice]
    filas:
      - ['TRUE', 'FALSE']
      - ['FALSE', 'TRUE']
descripcion: Las dos caras del cartel. Si decía TRUE, dice FALSE. Si decía FALSE, dice TRUE.
```

## Definición precisa

La función **NOT** (NO en español) recibe una sola condición y devuelve la respuesta contraria: FALSE si daba TRUE, y TRUE si daba FALSE.

Esa condición puede ser una comparación o una fórmula entera, como las de AND y OR.

## Ejemplo [sin-cupon] · Señalar los que no cumplen

En «AND» viste la condición del cupón: pedido completado y de 200 o más. El pedido 104, el de la fila 5, dice cancelled y vale 100.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=NOT(AND(Ventas!H5="completed",Ventas!J5>=200))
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
  barra-de-formulas: '=NOT(AND(Ventas!H5="completed",Ventas!J5>=200))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, la fórmula con AND dentro de NOT.
```

AND, que está dentro, da FALSE: el pedido no cumple. NOT le da la vuelta, y sale TRUE: es de los que no llevan cupón.

## Comprueba

El pedido 101, el de la fila 2, dice completed y vale 200. ¿Qué da la misma fórmula con H2 y J2?

### Respuesta

FALSE. AND da TRUE, porque el pedido lleva cupón, y NOT lo cambia.

## Error frecuente

Creer que lo contrario de «más de 200» es «menos de 200». Revisas a mano los pedidos de más de 200, y quieres señalar los que no hace falta revisar. El 101 vale 200 justos, y A1 no lo señala:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!J2<200'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['FALSE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =Ventas!J2<200. A1 muestra FALSE, porque J2 vale 200.
```

200 no es más de 200 ni menos de 200. Ese pedido se queda sin revisar y sin señalar. Lo contrario de > es <=. Escribe `=Ventas!J2<=200`, o deja que lo resuelva NOT: `=NOT(Ventas!J2>200)`. Las dos dan TRUE.

## Para recordar

Al darle la vuelta a una condición, cada fila cae en un lado o en el otro; ninguna se queda en medio.

## Ejercicio

En una escuela, un salón está ocupado si hay clase o si hay reunión. ¿Qué escribes en D2 para saber si está libre, y copiarlo hasta D4? ¿Qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Salones
  pestanas: [Hoy]
hoja:
  datos:
    - ['salón', 'clase', 'reunión', '¿libre?']
    - ['Norte', 'sí', 'no', '']
    - ['Sur', 'no', 'no', '']
    - ['Este', 'no', 'sí', '']
  pestana: Hoy
  mostrar: A1:D4
  seleccionar: D2
descripcion: La hoja Hoy del archivo Salones. En el salón Norte hay clase; en el Sur no hay nada, y en el Este hay reunión. La columna D está vacía.
```

### Solución

`=NOT(OR(B2="sí",C2="sí"))`. Muestran FALSE, TRUE y FALSE. OR dice si está ocupado, y NOT, si está libre. También sirve `=AND(B2="no",C2="no")`: que no haya clase y que no haya reunión.
