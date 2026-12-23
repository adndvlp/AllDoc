---
titulo: TEXTBEFORE y TEXTAFTER
orden: 100
busqueda: [TEXTOANTES, TEXTODESPUES, separar correo]
ensena: separar-texto
terminos: [TEXTBEFORE, TEXTOANTES, TEXTAFTER, TEXTODESPUES]
referencia: https://support.microsoft.com/es-es/excel/functions/textbefore-function
---

## Qué aprenderás

A extraer el texto situado a un lado de un delimitador.

## Para qué sirve

En una lista de contactos, el nombre anterior a la arroba tiene longitudes distintas. Quieres reunir las partes de la derecha para ver cuáles se repiten.

## Idea intuitiva

Imagina que cortas la dirección por la arroba y retiras ese signo. Quedan dos fragmentos útiles.

```datos
tablas:
  - nombre: direcciones
    columnas: [antes, signo, después]
    filas: [[ana, '@', example.com], [luis, '@', example.com]]
    resaltar: {filas: [1]}
descripcion: Los nombres ana y luis tienen distinta longitud. En el primer correo resaltado, el fragmento a la izquierda es ana y a la derecha queda example.com.
```

## Definición precisa

TEXTBEFORE (TEXTOANTES) devuelve el texto anterior al delimitador. TEXTAFTER (TEXTODESPUES) devuelve el posterior. Por defecto usan la primera aparición y excluyen el signo. Un tercer argumento como -1 permite elegir la última.

## Ejemplo [1] · Separar un correo por la arroba

1. Localiza en Leads el correo ana@example.com de B2.

2. Escribe en A591 y A592 de Scratch una fórmula por celda. En ambas coloca primero la referencia y luego la arroba entre comillas. Pulsa Entrar tras cada fórmula y selecciona A592.

```excel probar
=TEXTBEFORE(Leads!B2,"@")
=TEXTAFTER(Leads!B2,"@")
```

### Resultado

```text
ana
example.com
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TEXTAFTER(Leads!B2,"@")'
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
    - [ana, '']
    - [example.com, '']
  desde: A591
  pestana: Scratch
  mostrar: A591:B592
  seleccionar: A592
descripcion: En Scratch, tras pulsar Entrar, A591 muestra ana y A592 muestra example.com. Con A592 seleccionada, la barra de fórmulas muestra =TEXTAFTER(Leads!B2,"@").
```

La primera fórmula devuelve las tres letras anteriores a la arroba. La segunda conserva todo lo posterior, incluido el punto de example.com. La web usa A1 y A11.

## Comprueba

```datos
tablas:
  - nombre: código por segmentos
    columnas: [parte 1, parte 2, parte 3]
    filas: [[AB, '12', XY]]
descripcion: Los segmentos AB, 12 y XY se separan con guiones. El primer guion queda después de AB y el último justo antes de XY.
```

Si usas el primer guion de AB-12-XY como delimitador, ¿qué parte obtienes con TEXTAFTER?

### Respuesta

12-XY. Solo se quita lo que llega hasta el primer guion. El segundo permanece dentro del resultado.

## Error frecuente

`=TEXTAFTER("C1","-")` da `#N/A` porque no existe el guion buscado. Revisa el signo o usa IFNA para avisar de la ausencia.

## Nota

Estas funciones están disponibles en Microsoft 365 y Excel 2024. En versiones anteriores, `=LEFT(Leads!B2,FIND("@",Leads!B2)-1)` toma lo anterior a la arroba. Para el resto usa `=MID(Leads!B2,FIND("@",Leads!B2)+1,LEN(Leads!B2))`. Empieza después del signo y lee hasta el final.

## Para recordar

Cuando conoces el signo que divide el texto, evita contar letras a mano.

## Ejercicio

Extrae la parte anterior al primer guion y la posterior al último de AB-12-XY.

### Solución

`=TEXTBEFORE("AB-12-XY","-")` da AB porque empieza por la izquierda. `=TEXTAFTER("AB-12-XY","-",-1)` devuelve XY al tomar la última aparición.
