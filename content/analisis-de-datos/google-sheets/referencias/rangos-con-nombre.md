---
titulo: Rangos con nombre
orden: 50
ensena: rango-con-nombre
terminos: [rango con nombre, rangos con nombre]
anticipa: [agregacion]
referencia: https://support.google.com/docs/answer/63175?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Rangos con nombre, nombrar los importes, named ranges, poner nombre a una celda, poner nombre a un rango, administrar rangos]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/referencias/absolutas]
---

## Qué aprenderás

A poner nombre a una celda o a un rango y a usar ese nombre en una fórmula.

## Para qué sirve

En Paquetes, `=B4*$B$1` calcula bien, pero no dice qué hay en B1: hay que ir a mirar. `=B4*paquetes_pedidos` se entiende al leerla, también dentro de seis meses.

## Idea intuitiva

Es como guardar un contacto en el celular: buscas a tu hermana por su nombre y el teléfono sabe qué número marcar. Aquí escribes paquetes_pedidos y Google Sheets sabe a qué celda ir.

```diagrama
tipo: flujo
nodos:
  - {id: celda, rotulo: B1 de Paquetes · 20}
  - {id: nombre, rotulo: paquetes_pedidos}
  - {id: formula, rotulo: '=B5*paquetes_pedidos · 60'}
flechas:
  - [celda, nombre, se llama]
  - [nombre, formula, se usa en]
descripcion: La celda B1 de la hoja Paquetes, que contiene 20, recibe el nombre paquetes_pedidos. La fórmula =B5*paquetes_pedidos usa ese nombre y muestra 60, que es 3 por 20.
```

## Definición precisa

Un **rango con nombre** es una celda o un rango de celdas con un nombre que puedes escribir en las fórmulas en lugar de su dirección. Según la ayuda de Google, el nombre cumple, entre otras, estas reglas:

- solo lleva letras, números y guiones bajos (_), sin espacios;
- no empieza con un número;
- no puede ser igual a una dirección, como A1.

## Ejemplo [1] · Nombrar el número de paquetes

Sigues en Papelería, con la hoja Paquetes de la ficha «Absolutas». Si no la tienes, copia esta tabla y escribe `=B4*$B$1` en C4, arrastrada hasta C6.

1. Haz clic en B1, la celda que contiene 20. Luego abre el menú Datos (Data) y elige Rangos con nombre (Named ranges).

```interfaz
app: google-sheets
resaltar: menu
valores:
  nombre-del-archivo: Papelería
  pestanas: [Compra, Precios 2026, Semana, Paquetes]
hoja:
  datos:
    - ['paquetes', 20, '']
    - ['', '', '']
    - ['producto', 'en cada uno', 'en total']
    - ['Regla', 1, 20]
    - ['Lápiz', 3, 60]
    - ['Goma', 2, 40]
  pestana: Paquetes
  mostrar: A1:C6
  seleccionar: B1
descripcion: Google Sheets en la hoja Paquetes con B1 seleccionada, que contiene 20. La barra de menús, resaltada, incluye Datos entre Formato y Herramientas.
```

2. A la derecha se abre un panel. Si solo ves un botón con un signo más, haz clic en él.
3. En el primer recuadro, borra lo que haya y escribe paquetes_pedidos. El segundo debe decir Paquetes!B1. Si dice otra cosa, bórrala y escribe Paquetes!B1:

```interfaz
app: google-sheets-rangos-con-nombre
resaltar: [nombre, botones]
valores:
  nombre: paquetes_pedidos
  rango: Paquetes!B1
descripcion: Panel Rangos con nombre de Google Sheets. En el primer recuadro está escrito paquetes_pedidos y en el segundo, Paquetes!B1. Abajo están los botones Cancelar y Listo.
```

4. Haz clic en Listo (Done). Ya puedes cerrar el panel con la equis de arriba.
5. En C4 escribe `=B4*paquetes_pedidos`, en lugar de la fórmula que había, y pulsa Entrar.
6. Vuelve a hacer clic en C4, arrastra su marca azul hasta C6 y haz clic en C6.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=B6*paquetes_pedidos"
  pestanas: [Compra, Precios 2026, Semana, Paquetes]
hoja:
  datos:
    - ['paquetes', 20, '']
    - ['', '', '']
    - ['producto', 'en cada uno', 'en total']
    - ['Regla', 1, 20]
    - ['Lápiz', 3, 60]
    - ['Goma', 2, 40]
  pestana: Paquetes
  mostrar: A1:C6
  seleccionar: C6
descripcion: Google Sheets en la hoja Paquetes después de pulsar Entrar en C4 y arrastrar hasta C6. La columna en total muestra 20, 60 y 40, igual que antes. C6 está seleccionada y la barra de fórmulas muestra =B6*paquetes_pedidos.
```

Los números son los mismos; lo que mejora es la fórmula, que ahora se explica sola. Al arrastrar, B4 pasó a B6 y el nombre no cambió: apunta siempre a B1, como si llevara los dos $.

## Comprueba

Quieres ponerle nombre a otra celda. ¿Cuál de estos acepta Google Sheets: gasto 2026, gasto_2026, 2026_gasto o B2?

### Respuesta

Solo gasto_2026. El primero lleva un espacio, el tercero empieza con un número y B2 ya es la dirección de una celda.

## Error frecuente

Escribir el nombre un poco distinto. Creaste paquetes_pedidos y en C4 escribes `=B4*paquetes_pedido`, sin la s final:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=B4*paquetes_pedido"
  pestanas: [Compra, Precios 2026, Semana, Paquetes]
hoja:
  datos:
    - ['paquetes', 20, '']
    - ['', '', '']
    - ['producto', 'en cada uno', 'en total']
    - ['Regla', 1, '#NAME?']
    - ['Lápiz', 3, 60]
    - ['Goma', 2, 40]
  pestana: Paquetes
  mostrar: A1:C6
  seleccionar: C4
descripcion: 'Google Sheets en la hoja Paquetes después del error. C4 muestra #NAME? y la barra de fórmulas muestra =B4*paquetes_pedido, sin la s final. C5 y C6 siguen mostrando 60 y 40.'
```

`#NAME?` significa que Google Sheets no conoce ese nombre. Abre otra vez el menú Datos, elige Rangos con nombre y mira en la lista cómo está escrito. Después corrige la fórmula.

## Nota

Un nombre también puede abarcar varias celdas, como D2:D4. Te servirá cuando una cuenta reciba un rango entero (en «Agregación»).

## Para recordar

Elige un nombre que diga qué hay dentro, no dónde está.

Nombra solo lo que uses en varias fórmulas.

## Ejercicio

Cobras 40 por hora de trabajo y C2 dice `=B2*$E$1`. Quieres que la fórmula diga con palabras qué multiplica. ¿Qué celda nombras, qué nombre le pones y qué escribes en C2? ¿Qué muestran C2, C3 y C4 después de arrastrar? Un compañero propone el nombre precio-hora. ¿Funciona?

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Taller
  barra-de-formulas: "=B2*$E$1"
  pestanas: [Trabajos]
hoja:
  datos:
    - ['trabajo', 'horas', 'a cobrar', 'por hora', 40]
    - ['Silla', 2, 80, '', '']
    - ['Mesa', 5, '', '', '']
    - ['Puerta', 3, '', '', '']
  pestana: Trabajos
  mostrar: A1:E4
  seleccionar: C2
descripcion: Google Sheets en la hoja Trabajos. La Silla lleva 2 horas, la Mesa 5 y la Puerta 3. A la derecha, D1 dice por hora y E1 contiene 40. C2 está seleccionada y muestra 80, y la barra de fórmulas muestra =B2*$E$1. C3 y C4 están vacías.
```

### Solución

Nombras E1. Un buen nombre es precio_hora: dice qué guarda la celda. El de tu compañero no funciona, porque el guion no es letra, número ni guion bajo. En C2 escribes `=B2*precio_hora` y arrastras hasta C4. Aparecen 80, 200 y 120:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Taller
  barra-de-formulas: "=B2*precio_hora"
  pestanas: [Trabajos]
hoja:
  datos:
    - ['trabajo', 'horas', 'a cobrar', 'por hora', 40]
    - ['Silla', 2, 80, '', '']
    - ['Mesa', 5, 200, '', '']
    - ['Puerta', 3, 120, '', '']
  pestana: Trabajos
  mostrar: A1:E4
  seleccionar: C2
descripcion: Google Sheets en la hoja Trabajos después de arrastrar y volver a hacer clic en C2. La columna a cobrar muestra 80, 200 y 120, y la barra de fórmulas muestra =B2*precio_hora.
```
