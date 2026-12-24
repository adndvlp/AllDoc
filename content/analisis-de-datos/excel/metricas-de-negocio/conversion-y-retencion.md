---
titulo: Retención
orden: 90
busqueda: [conversion, retention, cohort, cohorte, clientes que vuelven]
ensena: retencion
terminos: [retención, cohorte, cohortes]
requiere: [analisis-de-datos/excel/referencias/absolutas, analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio]
referencia: https://learn.microsoft.com/es-es/azure/azure-monitor/app/usage-retention
---

## Qué aprenderás

A medir qué parte de tus clientes vuelve a comprar.

## Para qué sirve

En enero compraron 4 personas y en febrero, 5. Parece que va bien. Pero pueden ser los mismos que vuelven contentos, o gente nueva que tapa a los que se fueron. Con los totales no se sabe.

## Idea intuitiva

Una clase de baile empieza con 10 alumnos. Un mes después tiene 12. Siguen 7 de los primeros y han entrado 5 nuevos.

```datos
tablas:
  - nombre: clase de baile
    columnas: [grupo, alumnos]
    filas: [[empezaron, 10], [de esos siguen, 7], [han entrado, 5], [ahora son, 12]]
descripcion: Empezaron 10 alumnos y siguen 7 de ellos. Han entrado 5 nuevos, así que ahora son 12.
```

La clase ha crecido, pero 3 de los primeros se marcharon. Siguen 7 de 10, el 70 %.

## Definición precisa

La **retención** (retention) es la parte de un grupo de clientes que vuelve en un periodo posterior, como el mes siguiente. Se calcula en tres pasos:

1. Apunta quiénes forman el grupo. Ya no se añade a nadie.
2. Cuenta cuántos de ellos aparecen en el otro periodo.
3. Divide entre el tamaño del grupo.

Un grupo así se llama **cohorte** (cohort): personas que tienen algo en común, como haber comprado en enero.

Los nuevos no entran en la cuenta, porque no estaban en el grupo. Por eso el resultado nunca pasa del 100 %.

## Ejemplo [1] · De enero a febrero

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe quién compró cada mes. Son datos inventados.

```hoja
datos: [[enero, febrero, vuelve], [Ana, Luis, ''], [Luis, Eva, ''], [Marta, Ana, ''], [Leo, Sara, ''], ['', Marta, ''], ['', '', ''], [retención, '', '']]
pestana: Hoja1
mostrar: A1:C8
seleccionar: C2
descripcion: Una hoja con tres columnas desde A1, enero, febrero y vuelve. En enero compraron Ana, Luis, Marta y Leo, en A2:A5. En febrero compraron Luis, Eva, Ana, Sara y Marta, en B2:B6. La columna vuelve está vacía. A8 dice retención y B8 está vacía.
```

2. En C2 escribe `=COUNTIF($B$2:$B$6,A2)>0` y pulsa Entrar. COUNTIF (CONTAR.SI) cuenta cuántas veces está el nombre de A2 en la lista de febrero. Con >0 preguntas si está alguna vez: sale TRUE (VERDADERO) o FALSE (FALSO).
3. Vuelve a seleccionar C2 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta C5. Los $ sujetan la lista de febrero entera: en cada copia solo baja A2.
4. En B8 escribe `=COUNTIF(C2:C5,TRUE)/COUNTA(A2:A5)` y pulsa Entrar. Antes de la barra (/) cuenta cuántos vuelven. Después, COUNTA (CONTARA) cuenta los nombres del grupo de enero.
5. Selecciona B8 y pulsa el botón % de la cinta (pestaña Inicio, Home).

### Resultado

```hoja
datos: [[enero, febrero, vuelve], [Ana, Luis, 'TRUE'], [Luis, Eva, 'TRUE'], [Marta, Ana, 'TRUE'], [Leo, Sara, 'FALSE'], ['', Marta, ''], ['', '', ''], [retención, 75%, '']]
pestana: Hoja1
mostrar: A1:C8
seleccionar: B8
descripcion: La columna vuelve muestra TRUE para Ana, Luis y Marta y FALSE para Leo. B8, seleccionada, muestra 75%.
```

De los 4 de enero vuelven 3: Ana, Luis y Marta. Es el 75 %. Eva y Sara son nuevas, así que no cuentan.

## Comprueba

En marzo compran Ana, Sara y una persona nueva. ¿Qué retención tiene en marzo el grupo de enero? ¿Y el grupo de febrero, con sus cinco personas?

### Respuesta

Del grupo de enero solo vuelve Ana: 1 ÷ 4 = 25 %.

Del grupo de febrero vuelven Ana y Sara: 2 ÷ 5 = 40 %. La persona nueva no cuenta en ninguno.

## Error frecuente

Dividir los totales de los dos meses. 5 ÷ 4 = 125 %, y no puede volver más gente de la que había. Ese número mezcla a los que vuelven con los nuevos, y no enseña que Leo se fue.

## Nota

Con tus datos, usa el código de cada cliente en lugar del nombre. Puede haber dos personas que se llamen Ana.

## Para recordar

Primero se cierra la lista de quiénes son. Después se mira quién sigue.

## Ejercicio

Un gimnasio empezó el año con 25 socios. En diciembre tiene 24, y 9 de ellos se apuntaron a lo largo del año. ¿Cuántos de los 25 primeros siguen? ¿Cuál es la retención? ¿Cuántos de los primeros se fueron?

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

Siguen 15 de los primeros: 24 − 9 = 15. La retención es 15 ÷ 25 = 60 %. Se fueron 10.

Los totales, 25 y 24, casi no cambiaron, y escondían que se había ido el 40 %.
