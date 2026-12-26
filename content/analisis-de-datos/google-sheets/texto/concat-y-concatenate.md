---
titulo: CONCAT y CONCATENATE
orden: 80
ensena: funcion-concatenate
terminos: [CONCAT, CONCATENATE]
requiere: [analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con]
referencia: https://support.google.com/docs/answer/3094123?hl=es-419
busqueda: [CONCAT y CONCATENATE, construir clave, CONCATENAR, unir textos con una función, unir varias celdas en una]
---

## Qué aprenderás

A unir varios textos con una función en lugar de con el signo &.

## Para qué sirve

Con & escribes un signo entre pieza y pieza. Si son cinco o seis, cuesta ver dónde acaba cada una. Una función las recibe en una lista, separadas por comas.

## Idea intuitiva

Haces un collar con las cuentas que te van pasando. Las ensartas en ese orden, una pegada a la otra, y no añades nada tuyo:

```diagrama
tipo: flujo
nodos:
  - {id: una, rotulo: MX}
  - {id: dos, rotulo: '-'}
  - {id: tres, rotulo: '123'}
flechas:
  - [una, dos, después]
  - [dos, tres, después]
descripcion: 'Tres piezas en orden: primero MX, después un guion y después 123. Juntas forman MX-123.'
```

## Definición precisa

- **CONCATENATE** (CONCATENAR en español) recibe todos los textos que quieras y los une en el orden en que los escribes.
- **CONCAT** hace lo mismo, pero recibe solo dos.

Ninguna añade espacios ni comas. El resultado es el mismo que con &.

## Ejemplo [1] · Construir clave

La clave de un producto se forma con el país, un guion y un número.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=CONCATENATE("MX","-",123)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
MX-123
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CONCATENATE("MX","-",123)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['MX-123', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra MX-123 y la barra de fórmulas, la fórmula con CONCATENATE.
```

Los textos van entre comillas y el número, no. Con & escribirías `="MX"&"-"&123`.

## Comprueba

Ana está en B2 de Clientes y Mexico, en C2. ¿Qué muestra `=CONCATENATE(Clientes!B2," de ",Clientes!C2)`?

### Respuesta

Muestra Ana de Mexico. Los dos espacios salen porque están dentro de las comillas, a los lados de la palabra de.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CONCATENATE(Clientes!B2," de ",Clientes!C2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana de Mexico', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra Ana de Mexico.
```

## Error frecuente

Unir una celda con formato de porcentaje. B2 muestra 25% y esperas leer «Con tarjeta: 25%»:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Mercado
  barra-de-formulas: '=CONCATENATE("Con tarjeta: ",B2)'
  pestanas: [Pagos]
hoja:
  datos:
    - ['pago', 'parte', 'frase']
    - ['tarjeta', '25%', 'Con tarjeta: 0.25']
  pestana: Pagos
  mostrar: A1:C2
  seleccionar: C2
descripcion: 'La hoja Pagos del archivo Mercado. B2 muestra 25%. C2 muestra Con tarjeta: 0.25.'
```

La celda guarda 0.25, y el formato es solo su aspecto. CONCATENATE une lo que la celda guarda. Escribe `=CONCATENATE("Con tarjeta: ",B2*100,"%")`.

## Para recordar

Dos piezas o veinte: la que las acepta todas es CONCATENATE.

## Ejercicio

En un crucero, cada maleta lleva una etiqueta como Ruiz-C12-3: el apellido, la cabina y el piso, separados por guiones. ¿Qué escribes en D2, con CONCATENATE, para poder copiarlo hasta D3?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Crucero
  pestanas: [Maletas]
hoja:
  datos:
    - ['apellido', 'cabina', 'piso', 'etiqueta']
    - ['Ruiz', 'C12', 3, '']
    - ['Paz', 'A7', 1, '']
  pestana: Maletas
  mostrar: A1:D3
  seleccionar: D2
descripcion: La hoja Maletas del archivo Crucero. Ruiz va en la cabina C12, en el piso 3. Paz, en la A7, en el piso 1. La columna etiqueta está vacía y D2, seleccionada.
```

### Solución

En D2, `=CONCATENATE(A2,"-",B2,"-",C2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Crucero
  barra-de-formulas: '=CONCATENATE(A2,"-",B2,"-",C2)'
  pestanas: [Maletas]
hoja:
  datos:
    - ['apellido', 'cabina', 'piso', 'etiqueta']
    - ['Ruiz', 'C12', 3, 'Ruiz-C12-3']
    - ['Paz', 'A7', 1, 'Paz-A7-1']
  pestana: Maletas
  mostrar: A1:D3
  seleccionar: D2
descripcion: La hoja Maletas con la fórmula copiada hasta D3. Las etiquetas son Ruiz-C12-3 y Paz-A7-1.
```

Son cinco piezas, tres celdas y dos guiones. Con CONCAT no se puede, porque solo admite dos.
