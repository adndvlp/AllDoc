---
titulo: DAYS y DATEDIF
orden: 60
busqueda: [DIAS, SIFECHA, diferencia fechas]
ensena: distancia-fechas
terminos: [DAYS, DIAS, DATEDIF, SIFECHA, meses completos]
referencia: https://support.microsoft.com/es-es/excel/functions/days-function
---

## Qué aprenderás

A contar el tiempo entre dos fechas en días o en meses completos.

## Para qué sirve

Para una garantía quieres saber cuántos días transcurrieron desde la compra. Para una suscripción quieres cobrar por cada mes terminado.

## Idea intuitiva

Si empiezas el día 5, cada día 5 del mes siguiente completas otro mes. El día 4 aún te falta un día, aunque haya cambiado el nombre del mes.

```datos
tablas:
  - nombre: desde el 5 de enero de 2026
    columnas: [hasta, días, meses]
    filas: [[4 de febrero, '30', '0'], [5 de febrero, '31', '1']]
    resaltar: {filas: [2]}
descripcion: Del 5 de enero al 4 de febrero pasan 30 días. El día 5 resaltado se cumplen 31 días y un mes.
```

## Definición precisa

DAYS (DIAS) recibe la fecha final y después la inicial. DATEDIF (SIFECHA) pide primero la inicial y luego la final. Su tercer argumento `"m"` elige meses completos y `"d"` elige días.

## Ejemplo [1] · Medir días y meses transcurridos

1. En A791 y A792 de Scratch escribe una fórmula por celda. DATE recibe año, mes y día. En DAYS coloca el 5 de febrero de 2026 antes del 5 de enero del mismo año.

2. En DATEDIF empieza un año antes, el 5 de enero de 2025. Usa la misma fecha final y pide meses. Pulsa Entrar tras cada fórmula y vuelve a A792.

```excel probar
=DAYS(DATE(2026,2,5),DATE(2026,1,5))
=DATEDIF(DATE(2025,1,5),DATE(2026,2,5),"m")
```

### Resultado

```text
31
13
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=DATEDIF(DATE(2025,1,5),DATE(2026,2,5),"m")'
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
    - ['31', '']
    - ['13', '']
  desde: A791
  pestana: Scratch
  mostrar: A791:B792
  seleccionar: A792
descripcion: En Scratch, tras pulsar Entrar, A791 muestra 31 y A792 muestra 13. Con A792 seleccionada, la barra de fórmulas muestra =DATEDIF(DATE(2025,1,5),DATE(2026,2,5),"m").
```

En la primera cuenta se recorren los 31 días que separan el 5 de enero del 5 de febrero. En la segunda pasan doce meses hasta enero de 2026 y uno más hasta febrero. La práctica muestra 31 en A1 y 13 en A11.

## Comprueba

Si las dos fechas de DAYS son idénticas, ¿cuántos días han pasado?

### Respuesta

Cero. La diferencia mide los días transcurridos y no cuenta dos veces el mismo día.

## Error frecuente

Al invertir las fechas de la primera fórmula obtienes -31. Al pedir en DATEDIF que el inicio sea posterior al final aparece `#NUM!`, error numérico. Revisa el orden que pide cada función.

## Para recordar

Antes de contar fija la unidad y comprueba qué fecha debe ir primero.

## Ejercicio

Mide el tiempo del 5 de febrero al 4 de marzo de 2026 en días y en meses completos.

### Solución

`=DAYS(DATE(2026,3,4),DATE(2026,2,5))` da 27. `=DATEDIF(DATE(2026,2,5),DATE(2026,3,4),"m")` da 0 porque falta un día para el 5 de marzo.
