---
titulo: UPPER, LOWER y PROPER
orden: 20
busqueda: [MAYUSC, MINUSC, NOMPROPIO]
ensena: funcion-mayusculas
terminos: [UPPER, MAYUSC, LOWER, MINUSC, PROPER, NOMPROPIO]
referencia: https://support.microsoft.com/es-es/excel/functions/proper-function
---

## Qué aprenderás

A elegir qué letras quieres en mayúsculas y cuáles en minúsculas.

## Para qué sirve

Tu lista de contactos mezcla distintas formas de escribir los nombres. Necesitas iniciales en mayúscula para el saludo y minúsculas para presentar un correo de ejemplo.

## Idea intuitiva

En un letrero puedes destacar con mayúsculas todas las letras, ninguna o solo el comienzo de cada palabra.

```datos
tablas:
  - nombre: tres estilos
    columnas: [función, ana RUIZ]
    filas: [[UPPER, ANA RUIZ], [LOWER, ana ruiz], [PROPER, Ana Ruiz]]
    resaltar: {filas: [2]}
descripcion: Con el texto ana RUIZ, UPPER deja todas las letras mayúsculas, LOWER las deja minúsculas en la fila resaltada y PROPER conserva una mayúscula inicial en cada palabra.
```

## Definición precisa

UPPER (MAYUSC) pasa las letras a mayúsculas y LOWER (MINUSC) a minúsculas. PROPER (NOMPROPIO) pone en mayúscula la primera letra y cada letra que sigue a un carácter que no sea letra. Las otras letras pasan a minúsculas.

## Ejemplo [1] · Pasar un correo a minúsculas

1. En A511 de Scratch escribe LOWER y entre paréntesis la dirección de correo completa entre comillas. El signo @ se llama arroba.

2. Pulsa Entrar y vuelve a A511 para ver el texto de partida en la barra de fórmulas.

```excel probar
=LOWER("ANA@EXAMPLE.COM")
```

### Resultado

```text
ana@example.com
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LOWER("ANA@EXAMPLE.COM")'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [ana@example.com, '']
    - ['', '']
  desde: A511
  pestana: Scratch
  mostrar: A511:B512
  seleccionar: A511
descripcion: En Scratch, tras pulsar Entrar, A511 muestra ana@example.com. Con A511 seleccionada, la barra de fórmulas muestra =LOWER("ANA@EXAMPLE.COM").
```

Todas las letras de la dirección pasan a minúsculas. La arroba y el punto conservan su lugar. La dirección de ejemplo queda como ana@example.com.

## Comprueba

¿Qué cambiaría si vuelves a aplicar LOWER a ese resultado?

### Respuesta

Nada. Las letras ya son minúsculas y los signos se conservan.

## Error frecuente

`=PROPER("TI de Ana")` no conserva las siglas TI, que significan tecnologías de la información. Revisa las siglas antes de usar la lista.

```datos
tablas:
  - nombre: cambios no deseados
    columnas: [original, resultado]
    filas: [[TI, Ti], [de, De]]
    resaltar: {filas: [1]}
descripcion: La I de TI se vuelve minúscula en Ti. La palabra de pasa a De porque se reconoce el inicio de una palabra.
```

## Para recordar

Elige el estilo según el destino de cada texto. Revisa las excepciones de los nombres propios.

## Ejercicio

```datos
tablas:
  - nombre: tarjeta para corregir
    columnas: [nombre, apellido]
    filas: [[mARTA, rUIZ]]
descripcion: En la tarjeta de Marta Ruiz las primeras letras están en minúscula. Para un cartel se quiere que tanto MARTA como RUIZ empiecen y terminen en mayúsculas.
```

Recibes «mARTA rUIZ». Prepara una versión para un saludo y otra para un cartel en mayúsculas.

### Solución

`=PROPER("mARTA rUIZ")` da Marta Ruiz porque conserva las iniciales en mayúsculas. `=UPPER("mARTA rUIZ")` da MARTA RUIZ para el cartel.
