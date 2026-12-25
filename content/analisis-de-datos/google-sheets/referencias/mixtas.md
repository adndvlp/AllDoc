---
titulo: Mixtas
orden: 40
ensena: referencia-mixta
terminos: [referencia mixta, referencias mixtas]
referencia: https://support.google.com/docs/answer/78413?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Mixtas, copiar una tabla de multiplicación, fijar solo la fila, fijar solo la columna, tabla de doble entrada, un solo dólar, tabla de precios]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/referencias/relativas, analisis-de-datos/google-sheets/referencias/absolutas]
---

## Qué aprenderás

A fijar solo la letra o solo el número de una referencia, para llenar una tabla entera con una fórmula.

## Para qué sirve

Un cuaderno chico cuesta 10 y uno grande, 20. Quieres una tabla con lo que cuestan 2 y 3 de cada uno. La fórmula se copia hacia abajo y también hacia la derecha: si no fijas nada, se mueve de más; si lo fijas todo, no se mueve.

## Idea intuitiva

A veces basta un candado. Si el dato está siempre en la misma columna, cierras la letra. Si está siempre en la misma fila, cierras el número.

En la tabla de cuadernos, las cantidades van en la columna A y los precios, en la fila 1. Cada celda multiplica la cantidad de su izquierda por el precio de arriba:

```datos
tablas:
  - nombre: un solo candado
    columnas: [escribes, fijo, se mueve]
    filas:
      - ['$A2', columna A, la fila]
      - ['B$1', fila 1, la columna]
descripcion: En $A2 la columna A queda fija y la fila se mueve al copiar. En B$1 la fila 1 queda fija y la columna se mueve al copiar.
```

## Definición precisa

En Google Sheets, una **referencia mixta** lleva un solo $. En `$A2` se fija la columna; en `B$1` se fija la fila. La parte sin $ se comporta como en una referencia relativa: cambia al copiar.

Cada vez que pulsas F4 sobre una referencia, los $ cambian: B1 pasa a `$B$1`, luego a `B$1`, luego a `$B1` y vuelve a B1.

## Ejemplo [1] · Llenar una tabla de precios con una sola fórmula

1. En Papelería, agrega una hoja y llámala Cuadernos. Deja A1 vacía. Escribe los precios, 10 en B1 y 20 en C1, y las cantidades, 2 en A2 y 3 en A3.
2. En B2 escribe `=$A2*B$1` y pulsa Entrar.
3. Vuelve a hacer clic en B2, arrastra su marca azul hacia la derecha hasta C2 y suelta. B2 y C2 quedan seleccionadas:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=$A2*B$1"
  pestanas: [Semana, Paquetes, Cuadernos]
hoja:
  datos:
    - ['', 10, 20]
    - [2, 20, 40]
    - [3, '', '']
  pestana: Cuadernos
  mostrar: A1:C3
  seleccionar: B2:C2
  relleno: true
descripcion: Google Sheets en la hoja Cuadernos después de pulsar Entrar en B2 y arrastrar hasta C2. B1 y C1 contienen los precios 10 y 20, y A2 y A3, las cantidades 2 y 3. B2 y C2, seleccionadas, muestran 20 y 40. La marca azul está en la esquina de C2. B3 y C3 siguen vacías.
```

4. La marca azul está ahora en C2. Arrástrala hacia abajo hasta C3.
5. Haz clic en C3 y mira la barra de fórmulas.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=$A3*C$1"
  pestanas: [Semana, Paquetes, Cuadernos]
hoja:
  datos:
    - ['', 10, 20]
    - [2, 20, 40]
    - [3, 30, 60]
  pestana: Cuadernos
  mostrar: A1:C3
  seleccionar: C3
descripcion: Google Sheets en la hoja Cuadernos después de arrastrar hacia abajo. La fila 2 muestra 20 y 40, y la fila 3, 30 y 60. C3 está seleccionada y la barra de fórmulas muestra =$A3*C$1.
```

Dos cuadernos cuestan 20 o 40, y tres, 30 o 60. En C3, `$A2` pasó a `$A3`: bajó de fila, pero siguió en la columna A. `B$1` pasó a `C$1`: cambió de columna, pero siguió en la fila 1.

## Comprueba

¿Qué fórmula queda en B3?

### Respuesta

`=$A3*B$1`, que da 30. B3 está debajo de B2: cambia el número de `$A2`, y `B$1` no tiene nada que mover.

## Error frecuente

Poner los $ al revés: `=A$2*$B1`. B2 muestra 20, igual que antes, y eso engaña. Las copias leen celdas equivocadas:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=B$2*$B2"
  pestanas: [Semana, Paquetes, Cuadernos]
hoja:
  datos:
    - ['', 10, 20]
    - [2, 20, 200]
    - [3, 40, 400]
  pestana: Cuadernos
  mostrar: A1:C3
  seleccionar: C3
descripcion: Google Sheets en la hoja Cuadernos con los signos $ al revés. B2 muestra 20, que es correcto, pero C2 muestra 200, B3 muestra 40 y C3 muestra 400. La barra de fórmulas de C3 muestra =B$2*$B2.
```

C2 calcula `=B$2*$B1`: 20 por 10, 200. Lee el resultado de B2 en vez de la cantidad.

Todas las cantidades están en la columna A: el $ va delante de la letra. Todos los precios están en la fila 1: el $ va delante del número. Corrige B2 y arrastra su marca azul otra vez, primero a la derecha y después hacia abajo.

## Para recordar

Si todas las celdas hacen la misma cuenta con un número de su izquierda y otro de arriba, basta una fórmula.

Que la primera celda salga bien no prueba nada: mira también la última.

## Ejercicio

Un estacionamiento cobra 30 por hora a un auto y 10 a una moto. Quieres el precio de 2 y de 5 horas. ¿Qué escribes en C2 para llenar arrastrando las cuatro celdas vacías? ¿Qué números salen?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Estacionamiento
  pestanas: [Tarifas]
hoja:
  datos:
    - ['vehículo', 'por hora', 2, 5]
    - ['Auto', 30, '', '']
    - ['Moto', 10, '', '']
  pestana: Tarifas
  mostrar: A1:D3
  seleccionar: C2
descripcion: Google Sheets en la hoja Tarifas. A1 dice vehículo y B1, por hora. C1 y D1 contienen 2 y 5, las horas. El Auto cuesta 30 por hora y la Moto 10. C2, D2, C3 y D3 están vacías y C2 está seleccionada.
```

### Solución

`=$B2*C$1`. El precio por hora siempre está en la columna B y las horas, en la fila 1. Arrastras hacia la derecha hasta D2 y luego hacia abajo hasta D3. El auto cuesta 60 y 150; la moto, 20 y 50.
