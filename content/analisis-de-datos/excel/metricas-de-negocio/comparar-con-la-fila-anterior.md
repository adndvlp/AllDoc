---
titulo: Comparar con la fila anterior
orden: 45
busqueda: [delta, mes anterior, periodo anterior, diferencia entre filas]
ensena: comparacion-con-anterior
terminos: [comparar con la fila anterior, compara con la fila anterior]
requiere: [analisis-de-datos/excel/referencias/relativas, analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion]
referencia: https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9
---

## Qué aprenderás

A calcular el cambio de todos los meses de una lista con una sola fórmula.

## Para qué sirve

Tienes las ventas de seis meses, una debajo de otra. Quieres ver qué meses subieron y qué meses bajaron. No quieres escribir una resta distinta para cada uno.

## Idea intuitiva

Una familia marca en la pared la altura de su hija cada vez que cumple años. Para saber cuánto creció, miden desde la marca anterior.

```datos
tablas:
  - nombre: marcas en la pared
    columnas: [años, altura, creció]
    filas: [[5, 110, no se sabe], [6, 116, 6], [7, 121, 5]]
descripcion: Con 5 años mide 110 centímetros y no hay marca anterior. Con 6 años mide 116, así que creció 6. Con 7 años mide 121, así que creció 5.
```

La primera marca no tiene ninguna anterior. Ahí no se puede decir cuánto creció.

## Definición precisa

Comparar con la fila anterior es calcular cuánto cambió cada dato desde el de la fila de arriba. Con una resta sale en cantidad. Para verlo en porcentaje se usa la variación porcentual: dato ÷ dato de arriba − 1.

Escribes la fórmula una vez y la copias hacia abajo. Sus referencias son relativas, así que en cada copia bajan una fila.

La lista tiene que cumplir dos condiciones:

- Las filas van en orden, de la fecha más antigua a la más nueva.
- No falta ninguna fecha.

La primera fila se queda sin fórmula.

## Ejemplo [1] · El cambio de cada mes

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla. Las ventas de enero y febrero son las de la hoja de metas (Targets); las otras cuatro son inventadas.

```hoja
datos: [[mes, ventas, cambio], [enero, 500, ''], [febrero, 700, ''], [marzo, 650, ''], [abril, 800, ''], [mayo, 900, ''], [junio, 1100, '']]
pestana: Hoja1
mostrar: A1:C7
seleccionar: C3
descripcion: Una hoja con tres columnas desde A1, mes, ventas y cambio. Las ventas de enero a junio son 500, 700, 650, 800, 900 y 1100. La columna cambio está vacía y C3 está seleccionada.
```

2. Deja C2 vacía. En C3 escribe `=B3-B2` y pulsa Entrar. Sale 200: febrero menos enero.
3. Vuelve a seleccionar C3. Arrastra el controlador de relleno, el cuadrito de su esquina, hasta C7:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=B3-B2'
  pestanas: [Sales, Targets, Scratch, Hoja1]
hoja:
  datos: [[mes, ventas, cambio], [enero, 500, ''], [febrero, 700, 200], [marzo, 650, ''], [abril, 800, ''], [mayo, 900, ''], [junio, 1100, '']]
  pestana: Hoja1
  mostrar: A1:C7
  seleccionar: C3
  relleno: true
descripcion: C3, seleccionada, muestra 200, y la barra de fórmulas contiene =B3-B2. En la esquina inferior derecha de C3 está el cuadrito del controlador de relleno.
```

### Resultado

```hoja
datos: [[mes, ventas, cambio], [enero, 500, ''], [febrero, 700, 200], [marzo, 650, -50], [abril, 800, 150], [mayo, 900, 100], [junio, 1100, 200]]
pestana: Hoja1
mostrar: A1:C7
seleccionar: C3:C7
descripcion: La columna cambio, desde C3, muestra 200, −50, 150, 100 y 200. C2, la de enero, sigue vacía.
```

- Marzo es el único mes que baja: 650 − 700 = −50.
- En C7, la copia es `=B7-B6`: junio menos mayo.

## Comprueba

Te mandan la misma lista, pero alguien se olvidó de escribir marzo. ¿Qué cambio sale en la fila de abril? ¿Avisa Excel de que falta un mes?

### Respuesta

Sale 100: 800 de abril menos 700 de febrero, que ahora es la fila de arriba. Excel no avisa. Ese 100 junta el cambio de dos meses.

## Error frecuente

Escribir la fórmula también en la primera fila. En C2 sería `=B2-B1`, y B1 guarda el título ventas. Excel no puede restar un texto y muestra `#VALUE!`.

## Para recordar

Antes de creer los cambios, repasa las fechas de arriba abajo.

## Ejercicio

En la misma hoja, desde E1, escribe las personas que entraron cada día en una tienda: lunes 40, martes 50, miércoles 45 y jueves 90. Pon de títulos día, personas y cambio.

Quieres la variación porcentual de cada día respecto al anterior. ¿Qué fórmula escribes en G3, la fila del martes? ¿Qué sale en los tres días?

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

En G3, `=F3/F2-1`. La copias hasta G5 y pulsas el botón %:

```hoja
datos: [[día, personas, cambio], [lunes, 40, ''], [martes, 50, 25%], [miércoles, 45, -10%], [jueves, 90, 100%]]
desde: E1
pestana: Hoja1
mostrar: E1:G5
seleccionar: G3:G5
descripcion: La tabla desde E1. El martes, con 50 personas, muestra 25%. El miércoles, con 45, muestra −10%. El jueves, con 90, muestra 100%. El lunes no tiene cambio.
```

El jueves entró el doble de gente que el miércoles: es un 100 % más.
