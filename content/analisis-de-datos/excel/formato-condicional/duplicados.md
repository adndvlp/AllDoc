---
titulo: Duplicados
orden: 30
busqueda: [duplicate values, resaltar repetidos]
ensena: resaltar-duplicados
terminos: [Valores duplicados]
requiere: [analisis-de-datos/excel/formato-condicional/definicion, analisis-de-datos/excel/limpieza-y-transformacion-de-datos/detectar-duplicados]
referencia: https://support.microsoft.com/es-es/excel/use-conditional-formatting-to-highlight-information-in-excel
---

## Qué aprenderás

A pintar los valores que se repiten, sin escribir ninguna fórmula.

## Para qué sirve

En Leads, la hoja de posibles clientes, hay correos repetidos. Ya sabes señalarlos con COUNTIF en una columna nueva. Cuando solo quieres echar un vistazo, es más rápido pintarlos donde están.

## Idea intuitiva

Dos personas apuntaron cosas en la misma lista de la compra. Antes de salir, la repasas y rodeas con un círculo lo que está más de una vez.

```datos
tablas:
  - nombre: la lista de la compra
    columnas: [apuntado, veces, lo rodeas]
    filas:
      - [pan, '2', sí]
      - [leche, '1', 'no']
      - [pan, '2', sí]
      - [huevos, '1', 'no']
    resaltar: {filas: [1, 3]}
descripcion: Una lista con pan, leche, pan y huevos. Pan está dos veces y se rodean las dos, resaltadas. Leche y huevos están una vez y no se rodean.
```

## Definición precisa

La regla **Valores duplicados** (Duplicate Values) es un formato condicional que pinta cada celda cuyo valor está más de una vez en el rango elegido. No borra ni marca filas: solo cambia el color de esas celdas. El mismo cuadro permite pintar lo contrario, los valores únicos, que están una sola vez.

## Ejemplo [1] · Resaltar correos

1. Haz clic en la pestaña LeadsCopy, la copia de Leads. Si no la tienes, copia la hoja Leads y ponle ese nombre. Selecciona B2:B6, los cinco correos (email).
2. En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting). Elige Reglas para resaltar celdas (Highlight Cells Rules) y después Valores duplicados.
3. En el cuadro, deja Duplicado (Duplicate) y el formato que propone:

```interfaz
app: excel-regla-para-resaltar
resaltar: valor
valores:
  barra-de-titulo: Valores duplicados
  instruccion: 'Aplicar formato a celdas que contengan:'
  valor: Duplicado
  formato: Relleno rojo claro con texto rojo oscuro
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Valores duplicados. El primer campo, resaltado, dice Duplicado. El formato es Relleno rojo claro con texto rojo oscuro. El botón Aceptar está elegido.
```

4. Pulsa Aceptar (OK) y haz clic en C2, para ver bien los colores.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  barra-de-formulas: Ads
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, LeadsCopy, Scratch, Jan, Feb]
hoja:
  datos:
    - [email, source]
    - [ana@example.com, Ads]
    - [luis@example.com, Organic]
    - [ana@example.com, Referral]
    - [eva@example.com, Ads]
    - [ana@example.com, Ads]
  desde: B1
  pestana: LeadsCopy
  mostrar: B1:C6
  seleccionar: C2
  tabla: A1:C6
  formato: {rojo: [B2, B4, B6]}
descripcion: Las columnas email y source de la hoja LeadsCopy. B2, B4 y B6, las tres con ana@example.com, tienen el relleno rojo claro. B3, con luis@example.com, y B5, con eva@example.com, no.
```

Se pintan B2, B4 y B6, las tres con ana@example.com. También la primera: la regla no distingue el original de las copias.

Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet).

## Comprueba

En B5 cambias eva@example.com por luis@example.com. ¿Qué celdas quedan pintadas? Si lo pruebas, pulsa después Ctrl+Z (Deshacer) hasta que B5 vuelva a decir eva@example.com.

### Respuesta

Las cinco. Ahora luis@example.com está en B3 y en B5, así que esas dos se pintan. Las tres de ana@example.com siguen como estaban. Todas llevan el mismo color: la regla no dice cuál va con cuál.

## Error frecuente

Seleccionar varias columnas para buscar filas repetidas. La regla no compara filas: cuenta cada valor en todo lo seleccionado. Con A2:C6 se pintarían también C2, C5 y C6, porque las tres dicen Ads. Y la fila 5, la de eva@example.com, no está repetida.

## Para recordar

Que algo se repita no siempre es un error: un cliente puede hacer varios pedidos.

Antes de borrar lo pintado, elige cuál de las copias conservas.

## Ejercicio

En SalesCopy, la tercera columna, customer_id, dice qué cliente hizo cada pedido. Aquí C1, C2, C3 y C4 son clientes, no celdas:

```datos
tablas:
  - nombre: el cliente de cada pedido
    columnas: [pedido, cliente]
    filas:
      - ['101', C1]
      - ['102', C2]
      - ['103', C1]
      - ['104', C3]
      - ['105', C2]
      - ['106', C1]
      - ['107', C4]
      - ['108', C3]
descripcion: Ocho pedidos con su cliente. Los pedidos 101, 103 y 106 son del cliente C1. El 102 y el 105, de C2. El 104 y el 108, de C3. El 107, de C4.
```

Seleccionas los ocho clientes y pones la regla Valores duplicados. ¿En qué pedido queda el cliente sin pintar? En el primer campo del cuadro puedes cambiar Duplicado por Único (Unique). ¿Qué se pintaría entonces?

### Solución

En el pedido 107. Su cliente, C4, solo aparece una vez; los otros tres, dos o más. Con Único se pinta justo lo contrario:

```interfaz
app: excel-regla-para-resaltar
resaltar: valor
valores:
  barra-de-titulo: Valores duplicados
  instruccion: 'Aplicar formato a celdas que contengan:'
  valor: Único
  formato: Relleno rojo claro con texto rojo oscuro
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Valores duplicados. El primer campo, resaltado, dice Único. El formato es Relleno rojo claro con texto rojo oscuro. El botón Aceptar está elegido.
```

Solo se pinta el cliente del 107. Así encuentras a quien ha comprado una sola vez.
