---
titulo: Coincidencia aproximada
orden: 75
ensena: busqueda-por-tramo
terminos: [coincidencia aproximada, coincidencias aproximadas]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/vlookup, analisis-de-datos/google-sheets/funciones-logicas/ifs]
referencia: https://support.google.com/docs/answer/3093318?hl=es-419
busqueda: [coincidencia aproximada, buscar en una lista de tramos, tarifa según el monto, VLOOKUP con TRUE, el valor más cercano por debajo]
---

## Qué aprenderás

A buscar en una lista de tramos: qué tarifa, premio o categoría le toca a un número.

## Para qué sirve

El envío cuesta 50. Si la compra llega a 200, baja a 30, y desde 500 es gratis. ¿Cuánto paga una compra de 350? Ese número no está en la lista, así que una búsqueda exacta no encontraría nada.

## Idea intuitiva

En la taquilla de un museo hay una lista de edades. Tienes 15 años. Ningún renglón dice 15, pero sabes cuál es el tuyo: ya cumpliste 12 y no llegas a 18.

```datos
tablas:
  - nombre: boletos
    columnas: ['desde', 'boleto']
    filas:
      - ['0 años', 'niño']
      - ['12 años', 'joven']
      - ['18 años', 'adulto']
    resaltar: {filas: [2]}
descripcion: La lista de la taquilla. Desde 0 años, boleto de niño. Desde 12, resaltado, de joven. Desde 18, de adulto.
```

## Definición precisa

Una **coincidencia aproximada** busca la clave y, si no está, se queda con el número más cercano por debajo.

En VLOOKUP se pide con `TRUE` como cuarto argumento. La primera columna tiene que ir de menor a mayor, porque cada número marca dónde empieza un tramo. Si está desordenada, el resultado puede ser falso, y no sale ningún aviso.

## Ejemplo [envio] · Cobrar el envío según la compra

Hazlo en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Envíos. Escribe esta tabla empezando en A1. En D2 va la compra, 350:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Envíos]
hoja:
  datos:
    - ['desde', 'envío', '', 'compra', 'envío']
    - [0, 50, '', 350, '']
    - [200, 30, '', '', '']
    - [500, 0, '', '', '']
  pestana: Envíos
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Envíos del archivo Papelería. Desde 0, el envío cuesta 50; desde 200, 30, y desde 500, 0. En D2 hay una compra de 350. E2 está seleccionada y vacía.
```

2. En E2 escribe esta fórmula y pulsa Entrar:

```excel
=VLOOKUP(D2,A2:B4,2,TRUE)
```

3. Vuelve a hacer clic en E2.

### Resultado

```text
30
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=VLOOKUP(D2,A2:B4,2,TRUE)"
  pestanas: [Envíos]
hoja:
  datos:
    - ['desde', 'envío', '', 'compra', 'envío']
    - [0, 50, '', 350, 30]
    - [200, 30, '', '', '']
    - [500, 0, '', '', '']
  pestana: Envíos
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Envíos después de pulsar Entrar y volver a E2. E2 muestra 30 y la barra de fórmulas, la fórmula con VLOOKUP y TRUE.
```

350 no está en la columna A. El más cercano por debajo es 200, y su envío cuesta 30.

IFS también resuelve tramos, con los límites escritos dentro de la fórmula. Aquí están en la hoja: si cambia una tarifa, corriges una celda.

## Comprueba

Con la misma hoja, ¿cuánto muestra E2 si la compra es de 199? ¿Y si es de 500 justos?

### Respuesta

Con 199 muestra 50, porque todavía no llega a 200. Con 500 muestra 0: ese número sí está en la lista, y ahí empieza el envío gratis.

## Error frecuente

Buscar un tramo con FALSE, por costumbre. E2 muestra `#N/A`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=VLOOKUP(D2,A2:B4,2,FALSE)"
  pestanas: [Envíos]
hoja:
  datos:
    - ['desde', 'envío', '', 'compra', 'envío']
    - [0, 50, '', 350, '#N/A']
    - [200, 30, '', '', '']
    - [500, 0, '', '', '']
  pestana: Envíos
  mostrar: A1:E4
  seleccionar: E2
descripcion: 'La hoja Envíos con FALSE en lugar de TRUE. E2 muestra #N/A.'
```

FALSE exige que 350 esté escrito en la columna A. Usa TRUE para tramos y FALSE para códigos.

## Para recordar

El primer tramo empieza en el número más bajo que esperas; por debajo de él no hay nada que encontrar.

## Ejercicio

Un circo cobra menos por boleto a los grupos grandes. ¿Qué escribes en E2 para saber el precio de cada grupo y poder copiarlo hasta E4? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Circo
  pestanas: [Grupos]
hoja:
  datos:
    - ['desde', 'precio', '', 'grupo', 'precio']
    - [1, 80, '', 12, '']
    - [10, 70, '', 30, '']
    - [30, 60, '', 4, '']
  pestana: Grupos
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Grupos del archivo Circo. Desde 1 persona, cada boleto cuesta 80; desde 10, 70, y desde 30, 60. Hay tres grupos, de 12, 30 y 4 personas. La columna E está vacía.
```

### Solución

En E2, `=VLOOKUP(D2,$A$2:$B$4,2,TRUE)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Circo
  barra-de-formulas: "=VLOOKUP(D2,$A$2:$B$4,2,TRUE)"
  pestanas: [Grupos]
hoja:
  datos:
    - ['desde', 'precio', '', 'grupo', 'precio']
    - [1, 80, '', 12, 70]
    - [10, 70, '', 30, 60]
    - [30, 60, '', 4, 80]
  pestana: Grupos
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Grupos con la fórmula copiada hasta E4. El grupo de 12 paga 70 por boleto; el de 30, 60, y el de 4, 80.
```

12 cae en el tramo de 10; 30 empieza justo su tramo, y 4 se queda en el de 1. La lista lleva `$` para que no baje con las copias.
