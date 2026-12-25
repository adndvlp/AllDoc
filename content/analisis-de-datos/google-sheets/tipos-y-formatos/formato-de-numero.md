---
monta: hoja-de-calculo/formato-de-numero
orden: 3
referencia: https://support.google.com/docs/answer/56470?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [formato de número, moneda, decimales, valor real, menú Formato]
anticipa: [configuracion-regional]
---

## Definición precisa

En Google Sheets, un **formato de número** decide cómo se muestra el número de una celda: con el símbolo de una moneda, con más o menos decimales, como porcentaje. No cambia el número guardado, que es el que usan las fórmulas. Los formatos están en el menú Formato (Format), dentro de Número (Number).

## Ejemplo [1] · Mostrar moneda

En la hoja Compra de Papelería, los importes son 75, 60 y 36. Quieres que se vea que son dinero. Si no tienes ese archivo, créalo con los pasos de «Autorrelleno»; tus importes serán 60, 50 y 32.

1. Selecciona D2:D4: haz clic en el centro de D2, no sueltes el botón del mouse y baja hasta D4.
2. Abre el menú Formato (Format), pasa el mouse por Número (Number) y elige Moneda (Currency):

```interfaz
app: google-sheets-menu
resaltar: lista
valores:
  menu: [Archivo, Editar, Ver, Insertar, Formato, Datos, …]
  opcion: [Número ▸]
  lista: [Automático, …, Número, Porcentaje, …, Moneda, …, Fecha, Hora, …]
elegir:
  menu: Formato
  lista: Moneda
descripcion: El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida Moneda. Los puntos suspensivos ocupan el lugar de otras opciones.
```

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=B2*C2"
  pestanas: [Compra, Precios 2026, …]
hoja:
  datos:
    - ['nombre', 'cantidad', 'precio', 'importe']
    - ['Regla', 3, 25, '$75.00']
    - ['Lápiz', 10, 6, '$60.00']
    - ['Goma', 4, 9, '$36.00']
  pestana: Compra
  mostrar: A1:D4
  seleccionar: D2:D4
descripcion: La hoja Compra con D2:D4 seleccionado. Los importes se ven como $75.00, $60.00 y $36.00. La barra de fórmulas muestra =B2*C2, la fórmula de D2.
```

Los importes se leen como dinero y la fórmula de D2 sigue igual. Si eliges Automático (Automatic) en la misma lista, vuelves a ver 75, 60 y 36.

El símbolo depende del país que siga tu archivo: quizá veas otro, como € o S/. Se explica en «Configuración regional».

## Ejercicio

En la hoja Precios 2026, B2:B4 muestra 25, 6 y 9. Les das el formato Moneda. ¿Cómo se ven? ¿Cambian los importes de la hoja Compra?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Compra, Precios 2026, …]
hoja:
  datos:
    - ['producto', 'precio']
    - ['Regla', 25]
    - ['Lápiz', 6]
    - ['Goma', 9]
  pestana: Precios 2026
  mostrar: A1:B4
  seleccionar: B2:B4
descripcion: La hoja Precios 2026 con B2:B4 seleccionado. Los precios son 25, 6 y 9.
```

### Solución

Se ven $25.00, $6.00 y $9.00. Los importes no cambian: las fórmulas siguen leyendo 25, 6 y 9. Los precios de Compra quizá se vean también con $, porque una fórmula puede tomar el formato de la celda que lee.
