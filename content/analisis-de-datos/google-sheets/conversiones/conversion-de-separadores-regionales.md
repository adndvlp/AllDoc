---
titulo: Conversión de separadores regionales
orden: 50
ensena: separadores-regionales
terminos: [separador decimal, separador de miles, separadores regionales]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional, analisis-de-datos/google-sheets/texto/substitute, analisis-de-datos/google-sheets/conversiones/value]
referencia: https://support.google.com/docs/answer/3094220?hl=es-419
busqueda: [Conversión de separadores regionales, convertir un monto europeo en región de estados unidos, coma decimal, punto de miles, cambiar coma por punto]
---

## Qué aprenderás

A convertir en número un importe escrito con el punto y la coma de otro país.

## Para qué sirve

Un proveedor de España te manda una factura de 1.234,50. Tu archivo sigue a Estados Unidos, donde ese importe se escribe 1,234.50. VALUE no reconoce el de la factura y da un error.

## Idea intuitiva

En unos países el punto separa los miles y la coma, los decimales. En otros es al revés. Para pasar de uno a otro, primero quitas el signo de los miles, que solo ayuda a leer. Después cambias el de los decimales:

```diagrama
tipo: flujo
nodos:
  - {id: factura, rotulo: 'En la factura: 1.234,50'}
  - {id: sin-miles, rotulo: 'Sin el punto: 1234,50'}
  - {id: con-punto, rotulo: 'Con punto decimal: 1234.50'}
flechas:
  - [factura, sin-miles, quitas el punto]
  - [sin-miles, con-punto, cambias la coma]
descripcion: 'El texto de la factura es 1.234,50. Al quitar el punto queda 1234,50. Al cambiar la coma por un punto queda 1234.50.'
```

## Definición precisa

El **separador decimal** es el signo que va antes de los decimales. El **separador de miles** agrupa las cifras de tres en tres. La configuración regional del archivo decide cuál es cada uno. Si un texto trae los de otro país, arréglalo antes de usar VALUE, en este orden:

1. Quita los separadores de miles.
2. Cambia el separador decimal por el de tu archivo.

## Ejemplo [1] · Convertir un importe de España en un archivo de Estados Unidos

La factura dice 1.234,50.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=VALUE(SUBSTITUTE(SUBSTITUTE("1.234,50",".",""),",","."))
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
1234.5
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE(SUBSTITUTE(SUBSTITUTE("1.234,50",".",""),",","."))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1234.5', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica, en un archivo que sigue a Estados Unidos, después de pulsar Entrar y volver a A1. La celda muestra 1234.5 y la barra de fórmulas, una función VALUE con dos SUBSTITUTE dentro.
```

Se lee de dentro hacia fuera. El primer SUBSTITUTE quita el punto y deja 1234,50. El segundo cambia la coma por un punto y deja 1234.50. VALUE convierte ese texto en número.

## Comprueba

Otra factura del mismo proveedor dice 12.500,75. ¿Qué texto queda después de quitar los miles? ¿Qué número da la fórmula completa?

### Respuesta

Queda 12500,75, y la fórmula da 12500.75.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE(SUBSTITUTE(SUBSTITUTE("12.500,75",".",""),",","."))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['12500.75', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 12500.75.
```

## Error frecuente

Hacer los dos cambios al revés, primero la coma y después el punto:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE(SUBSTITUTE(SUBSTITUTE("1.234,50",",","."),".",""))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [123450, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con los dos SUBSTITUTE en el orden contrario. A1 muestra 123450.
```

Muestra 123450, cien veces más, y sin ningún aviso. Al cambiar primero la coma queda 1.234.50. Ya no se distingue el punto de los miles del de los decimales, y el segundo cambio borra los dos. Quita antes los miles.

## Para recordar

Compara un importe convertido con el de la factura antes de pagar.

## Ejercicio

Una relojería de Suiza separa los miles con un apóstrofo. Sus importes llegaron como texto. ¿Qué escribes en B2 para convertirlos y copiarlo hasta B3? ¿Por qué esta vez basta un solo SUBSTITUTE?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Relojería
  pestanas: [Facturas]
hoja:
  datos:
    - ['importe', 'número']
    - ['1''234.50', '']
    - ['980.25', '']
  pestana: Facturas
  mostrar: A1:B3
  seleccionar: B2
  texto: [A3]
descripcion: La hoja Facturas del archivo Relojería, una tienda de Suiza. Los importes son 1'234.50 y 980.25, los dos guardados como texto. La columna número está vacía y B2, seleccionada.
```

### Solución

En B2, `=VALUE(SUBSTITUTE(A2,"'",""))`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Relojería
  barra-de-formulas: '=VALUE(SUBSTITUTE(A2,"''",""))'
  pestanas: [Facturas]
hoja:
  datos:
    - ['importe', 'número']
    - ['1''234.50', '1234.5']
    - ['980.25', '980.25']
  pestana: Facturas
  mostrar: A1:B3
  seleccionar: B2
  texto: [A3]
descripcion: La hoja Facturas con la fórmula copiada hasta B3. La columna número muestra 1234.5 y 980.25.
```

Basta uno porque la relojería ya escribe los decimales con punto, como tu archivo. Solo sobra el apóstrofo. En A3 no hay ninguno, y SUBSTITUTE deja ese texto igual.

## Si vienes de Excel

Allí, NUMBERVALUE recibe el texto y los dos separadores, y hace el cambio por ti. Aquí lo haces con SUBSTITUTE y VALUE.
