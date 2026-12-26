---
titulo: TRIM y CLEAN
orden: 40
ensena: funcion-clean
terminos: [CLEAN, LIMPIAR]
requiere: [analisis-de-datos/google-sheets/texto/trim, analisis-de-datos/google-sheets/texto/char-y-code]
referencia: https://support.google.com/docs/answer/3267340?hl=es-419
busqueda: [TRIM y CLEAN, quitar espacios y saltos de línea, CLEAN, LIMPIAR, quitar caracteres que no se ven, limpiar texto copiado]
---

## Qué aprenderás

A quitar de un texto los caracteres que no se ven y que TRIM deja.

## Para qué sirve

Un texto copiado de otro programa puede traer un salto de línea escondido. TRIM quita los espacios, pero el salto sigue ahí, y la hoja no reconoce el texto.

## Idea intuitiva

Una modista pasa un imán sobre la tela. El imán se lleva los alfileres perdidos, que casi no se ven, y no toca la tela. CLEAN se lleva los caracteres que no se ven y no toca las letras:

```diagrama
tipo: flujo
nodos:
  - {id: antes, rotulo: Ana y un salto de línea}
  - {id: clean, rotulo: CLEAN}
  - {id: despues, rotulo: Ana}
flechas:
  - [antes, clean, cuatro caracteres]
  - [clean, despues, tres caracteres]
descripcion: Entra en CLEAN el texto Ana seguido de un salto de línea, que son cuatro caracteres. Sale Ana, con tres.
```

## Definición precisa

La función **CLEAN** (LIMPIAR en español) recibe un texto y devuelve el mismo sin los caracteres que no se imprimen. El más común es el salto de línea. Los espacios no los quita: de esos se ocupa TRIM.

## Ejemplo [1] · Quitar espacios y saltos de línea

El texto lleva dos espacios, Ana, un salto de línea y otros dos espacios. Una sola fórmula lo limpia todo.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=TRIM(CLEAN("  Ana"&CHAR(10)&"  "))
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Ana
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TRIM(CLEAN("  Ana"&CHAR(10)&"  "))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Ana, en una sola línea y sin espacios.
```

La hoja resuelve primero lo de dentro. El signo & arma el texto, CLEAN le quita el salto y TRIM, los espacios.

## Comprueba

¿Qué muestra `=CLEAN("Ana"&CHAR(10)&"Paz")`?

### Respuesta

Muestra AnaPaz. El salto separaba las dos palabras. CLEAN lo quita y no deja nada en su lugar.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CLEAN("Ana"&CHAR(10)&"Paz")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['AnaPaz', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra AnaPaz, todo junto.
```

## Error frecuente

Usar solo CLEAN para dejar un texto limpio. Debería quedar Ana, con tres caracteres, pero LEN cuenta cinco:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LEN(A1)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['  Ana', '']
    - [5, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica. A1 tiene la fórmula CLEAN y muestra Ana con dos espacios delante. A2, con =LEN(A1), muestra 5.
```

En A1 está `=CLEAN("  Ana"&CHAR(10))`. El salto se fue y los dos espacios siguen. Ponle TRIM por fuera: `=TRIM(CLEAN("  Ana"&CHAR(10)))`.

## Para recordar

Para un texto copiado, las dos juntas.

## Ejercicio

La clave K12 llegó de un correo. Debería tener tres caracteres. LEN cuenta cinco y, después de usar TRIM, cuatro. ¿Qué queda todavía? ¿Qué escribes en B2 para dejarla en tres?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Paquetería
  pestanas: [Guías]
hoja:
  datos:
    - ['clave', 'limpia']
    - ["K12\n ", '']
  pestana: Guías
  mostrar: A1:B2
  seleccionar: B2
descripcion: La hoja Guías del archivo Paquetería. A2 dice K12, y debajo de la clave queda una línea que parece vacía. B2 está seleccionada y vacía.
```

### Solución

En B2, `=TRIM(CLEAN(A2))`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Paquetería
  barra-de-formulas: '=TRIM(CLEAN(A2))'
  pestanas: [Guías]
hoja:
  datos:
    - ['clave', 'limpia']
    - ["K12\n ", 'K12']
  pestana: Guías
  mostrar: A1:B2
  seleccionar: B2
descripcion: La hoja Guías con la fórmula en B2, que muestra K12 en una sola línea.
```

Sobraban un espacio y un salto de línea. TRIM solo pudo con el espacio, y el cuarto carácter era el salto.
