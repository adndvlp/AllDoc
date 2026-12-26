---
titulo: FORMULATEXT
orden: 83
ensena: funcion-formulatext
terminos: [FORMULATEXT, FORMULATEXTO]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/9365792?hl=es-419
busqueda: [FORMULATEXT, FORMULATEXTO, mostrar la fórmula, ver la fórmula de otra celda, documentar una hoja]
---

## Qué aprenderás

A mostrar en una celda la fórmula de otra.

## Para qué sirve

Le explicas a un compañero cómo se calculan los importes. En la hoja solo se ven los resultados, y la barra de fórmulas enseña una fórmula cada vez. Quieres tener el resultado y su fórmula, uno al lado del otro.

## Idea intuitiva

En la mesa hay un pastel y, junto a él, una tarjeta con la receta. El pastel se come; la tarjeta solo se lee.

```datos
tablas:
  - nombre: el pastel y su tarjeta
    columnas: ['en la mesa', 'te dice']
    filas:
      - ['el pastel', 'qué salió']
      - ['la tarjeta', 'cómo se hizo']
descripcion: Dos cosas en la mesa. El pastel dice qué salió. La tarjeta con la receta dice cómo se hizo.
```

## Definición precisa

La función **FORMULATEXT** (FORMULATEXTO en español) devuelve como texto la fórmula de una celda, igual que se lee en la barra de fórmulas.

Devuelve letras, no un resultado: la fórmula aparece escrita, pero no se calcula.

## Ejemplo [un-importe] · Mostrar la fórmula de un importe

J2 de Ventas muestra 200, el importe del primer pedido.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=FORMULATEXT(Ventas!J2)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
=E2*F2
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=FORMULATEXT(Ventas!J2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['=E2*F2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra =E2*F2 y la barra de fórmulas, =FORMULATEXT(Ventas!J2).
```

El importe es E2 por F2: la cantidad por el precio, 2 × 100. Esas dos celdas son las de Ventas, donde está la fórmula, no las de Practica.

## Comprueba

¿Qué mostraría la misma función con J5, el importe de la fila 5?

### Respuesta

=E5*F5. La fórmula se copió hacia abajo y cada fila usa sus propias celdas.

## Error frecuente

Hacer cuentas con lo que devuelve. En B1 escribiste `=A1*2` para duplicar el importe, y sale un error:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=A1*2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['=E2*F2', '#VALUE!']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: B1
descripcion: 'La hoja Practica con =E2*F2 en A1 y #VALUE! en B1. B1 está seleccionada y la barra de fórmulas muestra =A1*2.'
```

A1 guarda las letras de una fórmula, y las letras no se multiplican. Para la cuenta, usa la celda que tiene el resultado: `=Ventas!J2*2`, que da 400.

## Para recordar

FORMULATEXT es para que la lea una persona, no otra fórmula.

## Ejercicio

Un profesor quiere que la columna C explique cómo se calculó cada nota final. ¿Qué escribe en C2 para copiarlo hasta C3? ¿Qué se lee en las dos celdas? ¿Qué descubre?

```datos
tablas:
  - nombre: hoja Finales
    columnas: ['celda', 'contenido', 'muestra']
    filas:
      - ['B2', '=(6+8)/2', '7']
      - ['B3', '=(7+9)/3', '5.33']
descripcion: Dos notas finales. B2 contiene la suma de 6 y 8 entre 2, y muestra 7. B3 contiene la suma de 7 y 9 entre 3, y muestra 5.33.
```

### Solución

`=FORMULATEXT(B2)`. C2 dice =(6+8)/2 y C3, =(7+9)/3. En la segunda se dividió entre 3, aunque solo hay dos notas: la final debía ser 8.
