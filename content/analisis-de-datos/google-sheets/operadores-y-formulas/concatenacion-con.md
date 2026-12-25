---
titulo: Concatenación con &
orden: 40
ensena: concatenacion
terminos: [concatenar, concatena, concatenación]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis]
referencia: https://support.google.com/docs/answer/3093592?hl=es-419
busqueda: [Concatenación con &, construir etiqueta, unir texto, juntar celdas, ampersand, comillas]
---

## Qué aprenderás

A unir en un solo texto lo que hay en varias celdas, con el signo &.

## Para qué sirve

Vas a imprimir una etiqueta por cliente con su nombre y su país. En la hoja Clientes están en dos columnas, y volver a escribirlos juntos trae errores.

## Idea intuitiva

El signo & es el enganche entre dos vagones de tren: une el de la izquierda con el de la derecha y no pone nada en medio. Si quieres un guion o un espacio, es otro vagón y también se engancha.

```datos
tablas:
  - nombre: tres vagones
    columnas: [pieza, aporta]
    filas:
      - [Clientes!B2, Ana]
      - ['" - "', guion con espacios]
      - [Clientes!C2, Mexico]
  - nombre: el tren completo
    columnas: [etiqueta]
    filas: [[Ana - Mexico]]
operacion: unir con &
descripcion: Clientes!B2 aporta Ana; el texto entre comillas aporta un guion con un espacio a cada lado; Clientes!C2 aporta Mexico. Unidos con & forman Ana - Mexico.
```

## Definición precisa

El signo `&` (ampersand) **concatena**: une los dos valores que tiene a los lados y devuelve un solo texto. Si uno es un número, también lo trata como texto.

Un texto que escribes dentro de la fórmula va entre comillas dobles (`"`). Así Google Sheets sabe que son letras y no una celda. El signo & se calcula después de + y -, y antes de comparar.

## Ejemplo [1] · Construir una etiqueta

El primer cliente está en la fila 2 de Clientes: su nombre es B2 y su país, C2.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C3
  seleccionar: B2
descripcion: La hoja Clientes del archivo Tienda. En la fila 2, el nombre B2 es Ana y el país C2 es Mexico.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula. Entre las comillas van un espacio, un guion y otro espacio:

```excel probar
=Clientes!B2&" - "&Clientes!C2
```

3. Pulsa Entrar y vuelve a hacer clic en A1.

### Resultado

```text
Ana - Mexico
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Clientes!B2&" - "&Clientes!C2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana - Mexico', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Ana - Mexico y la barra de fórmulas, la fórmula con el guion entre comillas.
```

El primer & une Ana con el guion; el segundo agrega Mexico, sin acento, tal como está en la hoja. Las comillas no se ven en el resultado.

## Comprueba

¿Qué muestra `=Clientes!B2&Clientes!C2`?

### Respuesta

AnaMexico, todo junto: nadie puso nada entre los dos.

## Error frecuente

Usar + para unir palabras. `=Clientes!B2+Clientes!C2` muestra `#VALUE!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Clientes!B2+Clientes!C2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con el signo más. A1 muestra #VALUE! y la barra de fórmulas, =Clientes!B2+Clientes!C2.'
```

El signo + suma números, y B2 y C2 guardan textos. Cambia + por &.

## Para recordar

Para sumar, +; para unir, &.

Lo que quieres ver tal cual va entre comillas.

## Ejercicio

En C2 quieres leer Lima a Quito, con una fórmula que puedas copiar a C3. ¿Qué escribes? ¿Qué muestra C3? ¿Qué mostraría C2 si olvidas los espacios dentro de las comillas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Viajes
  pestanas: [Rutas]
hoja:
  datos:
    - ['origen', 'destino', 'ruta']
    - ['Lima', 'Quito', '']
    - ['Bogotá', 'Panamá', '']
  pestana: Rutas
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Rutas del archivo Viajes. La fila 2 va de Lima a Quito y la fila 3, de Bogotá a Panamá. La columna ruta está vacía.
```

### Solución

`=A2&" a "&B2`. Copiada a C3 muestra Bogotá a Panamá. Sin los espacios, C2 mostraría todo pegado (LimaaQuito).
