# C

C17 es la edición de referencia de estas fichas. Cada receta indica cómo compilar su código y qué observar al ejecutarlo.

## Datos compartidos

Los ejemplos comparten textos UTF-8 con LF y cuatro bytes que representan 15 y 300 en orden big endian. El proyecto de inventario incluye una entrada válida y otra con una cantidad negativa.

```json
{
  "datos/inventario.txt": "103;Lapiz;12;500\n101;Cuaderno;4;2500\n105;Goma;0;300\n102;Regla;7;1200\n104;Lapiz color;12;800\n",
  "datos/invalido.txt": "101;Cuaderno;-1;2500\n",
  "datos/palabras.txt": "c memoria c\narray memoria\n",
  "datos/medidas.bin": [
    0,
    15,
    1,
    44
  ]
}
```

## Introducción

**Clave** `introduccion`

### Definición

**Clave** `definicion`

**Definición** C es un lenguaje compilado de propósito general. Un programa define datos y funciones que expresan cómo transformarlos.
**Búsqueda** lenguaje C, introducción, fundamentos, C17
**Para recordar** En un programa alojado, la ejecución empieza en `main`. Una llamada como `printf` utiliza una función de la biblioteca estándar.
**Ver también** `introduccion/programa-minimo`, `introduccion/compilar-ejecutar`

#### Calcular unidades

**Clave** `sumar-unidades`
**Perfil** `c17-hosted`
**Objetivo** Suma la cantidad de dos cajas y muestra el total.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cajas = 5;
    int sueltas = 7;
    printf("Unidades: %d\n", cajas + sueltas);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Unidades: 12\n","stderr":"","status":0}

### Historia y estándares

**Clave** `estandares`

**Definición** C surgió a principios de los años setenta. ANSI publicó C89 e ISO adoptó C90. C99, C11, C17 y C23 identifican revisiones posteriores.
**Búsqueda** ANSI C, C89, C90, C99, C11, C17, C18, C23, __STDC_VERSION__, historia de C
**Para recordar** C17 revisó principalmente defectos de C11. Algunos documentos lo llaman C18 por su año de publicación.

#### Identificar el modo C17

**Clave** `consultar-edicion`
**Perfil** `c17-hosted`
**Objetivo** Consulta la macro que anuncia el modo de lenguaje seleccionado al compilar.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("%ld\n", __STDC_VERSION__);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"201710\n","stderr":"","status":0}

### Programa mínimo

**Clave** `programa-minimo`

**Definición** Un programa C alojado puede reducirse a una definición de `main` que indique al entorno si terminó bien.
**Búsqueda** hola mundo, hello world, programa mínimo, primer programa, return 0
**Para recordar** `int` `main`(`void`) declara una función que devuelve `int` y recibe cero argumentos.

#### Terminar sin imprimir

**Clave** `salir-correctamente`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta el programa. Termina con estado 0 y deja los dos flujos vacíos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
int main(void) {
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"","stderr":"","status":0}

### `main`

**Clave** `main`

**Definición** `main` es la función de entrada de un programa alojado. Su valor de retorno expresa el estado de terminación.
**Búsqueda** main, punto de entrada, función principal, int main, EXIT_SUCCESS, EXIT_FAILURE
**Para recordar** return 0 indica éxito. Llegar al final de `main` tiene el mismo efecto en C17.
**Ver también** `introduccion/programa-minimo`, `salida-estandar/fprintf-stderr`

#### Mostrar un mensaje desde main

**Clave** `informar-final`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta el programa y confirma el mensaje y el estado de salida.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    puts("listo");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"listo\n","stderr":"","status":0}

### Compilar y ejecutar

**Clave** `compilar-ejecutar`

**Definición** El compilador traduce el archivo fuente y el enlazador reúne el código y las bibliotecas en un ejecutable. El comando cc puede coordinar ambas etapas.
**Búsqueda** compilar, ejecutar, cc, gcc, clang, compilación, enlazado, terminal
**Para recordar** Encadena la compilación con && en la terminal para ejecutar el binario solo cuando la compilación y el enlace tienen éxito.

#### Compilar un cambio de código

**Clave** `traducir-y-ejecutar`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta los comandos, cambia el valor de la cantidad a 4 y recompila. La siguiente ejecución debe imprimir 8.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = 3;
    printf("%d\n", cantidad * 2);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Identificadores y palabras clave

**Clave** `identificadores`

**Definición** Un identificador nombra una entidad como una variable o una función. En los nombres ASCII se admiten letras, dígitos y guion bajo, con una letra o guion bajo inicial.
**Búsqueda** identificador, palabras reservadas, keywords, naming, undeclared identifier, const, no_declarada
**Para recordar** C distingue mayúsculas de minúsculas. Evita palabras clave como `int` y los prefijos reservados al entorno de implementación.

#### Distinguir mayúsculas

**Clave** `nombrar-variables`
**Perfil** `c17-hosted`
**Objetivo** Usa dos identificadores que difieren en mayúsculas y observa sus valores independientes.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int total = 4;
    int Total = 7;
    printf("%d %d\n", total, Total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 7\n","stderr":"","status":0}

#### Detectar un identificador sin declarar

**Clave** `detectar-identificador-no-declarado`
**Perfil** `c17-hosted`
**Objetivo** Compila la variante con error y localiza el identificador. Sustituye no_declarada por 0 para corregirlo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
int main(void) {
    return no_declarada;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":2,"fragment":"no_declarada"}

### Comentarios

**Clave** `comentarios`

**Definición** Los comentarios documentan el código. // llega al fin de la línea y /* ... */ delimita un comentario de bloque.
**Búsqueda** comentarios, //, /* */, comentario de línea, comentario de bloque
**Para recordar** Los comentarios de bloque no se anidan. Anota la intención o los supuestos del código.

#### Anotar una operación

**Clave** `documentar-una-cuenta`
**Perfil** `c17-hosted`
**Objetivo** Comprueba que los comentarios describen el cálculo y que la salida contiene solo el resultado.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    /* Las dos secciones tienen la misma capacidad. */
    int capacidad = 7;
    printf("%d\n", 2 * capacidad); // Total de plazas.
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14\n","stderr":"","status":0}

### Bloques y sentencias

**Clave** `bloques-sentencias`

**Definición** Una sentencia representa una acción o controla el flujo. Un bloque agrupa declaraciones y sentencias entre llaves.
**Búsqueda** bloques, llaves, sentencias, instrucciones, punto y coma, compound statement
**Para recordar** Una asignación como saldo += 3 termina con punto y coma. La llave de cierre del bloque no lo necesita.

#### Agrupar una operación

**Clave** `agrupar-una-operacion`
**Perfil** `c17-hosted`
**Objetivo** Calcula dentro de un bloque cuánto agregar a una variable declarada en el bloque exterior.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int saldo = 10;
    {
        int ajuste = 3;
        saldo += ajuste;
    }
    printf("%d\n", saldo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"13\n","stderr":"","status":0}

### Cabeceras y biblioteca estándar

**Clave** `cabeceras-biblioteca`

**Definición** Las cabeceras estándar proporcionan declaraciones, tipos y macros de la biblioteca. La directiva `#include` incorpora una cabecera a la unidad de traducción.
**Búsqueda** #include, header, cabecera, biblioteca estándar, stdio.h, stdlib.h, abs
**Para recordar** Incluye la cabecera que declara cada función que uses. `printf` se declara en `<stdio.h>` y `abs` en `<stdlib.h>`.
**Ver también** `salida-estandar/printf`

#### Usar dos cabeceras estándar

**Clave** `usar-stdlib`
**Perfil** `c17-hosted`
**Objetivo** Calcula el valor absoluto con abs y muestra el resultado con printf.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <stdlib.h>

int main(void) {
    printf("%d\n", abs(-8));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n","stderr":"","status":0}

## Tipos de datos

**Clave** `tipos-datos`

### Definición

**Clave** `definicion`

**Definición** El tipo determina qué valores puede representar un objeto y qué operaciones admite. C distingue enteros, flotantes, punteros y otros tipos.
**Búsqueda** tipos de datos, data types, int, double, char, tipos básicos
**Para recordar** Escoge un tipo según el rango, la precisión y las operaciones necesarias.
**Ver también** `tipos-datos/sizeof`, `tipos-datos/limites`

#### Contar artículos y medir su peso

**Clave** `contar-y-medir`
**Perfil** `c17-hosted`
**Objetivo** Usa un entero para una cantidad y un double para una magnitud fraccionaria.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = 3;
    double peso = 2.5;
    printf("%d artículos, %.1f kg\n", cantidad, peso);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 artículos, 2.5 kg\n","stderr":"","status":0}

### `char`

**Clave** `char`

**Definición** `char` es un tipo entero de tamaño de un byte C. `char`, `signed` `char` y `unsigned` `char` son tipos distintos.
**Búsqueda** char, carácter, caracter, byte, signed char, unsigned char, literal de carácter
**Para recordar** El signo de `char` depende de la implementación. Para manipular valores de bytes sin signo, usa `unsigned` `char`.

#### Guardar una inicial

**Clave** `mostrar-inicial`
**Perfil** `c17-hosted`
**Objetivo** Guarda el carácter A y pásalo a printf con %c.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    char inicial = 'A';
    printf("%c\n", inicial);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"A\n","stderr":"","status":0}

### Enteros `short`, `int`, `long`, `long long`

**Clave** `enteros`

**Definición** Estos tipos enteros con signo ofrecen rangos mínimos crecientes o iguales. Sus tamaños concretos dependen de la implementación.
**Búsqueda** short, int, long, long long, tipos enteros, %hd, %ld, %lld
**Para recordar** La biblioteca de tipos no fija un número universal de bytes para `int` o long. Consulta `<limits.h>` para conocer los límites del destino.

#### Mostrar cuatro tipos enteros

**Clave** `comparar-rangos`
**Perfil** `c17-hosted`
**Objetivo** Imprime cada valor con un formato que corresponda al tipo del argumento.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    short ajuste = -12;
    int cantidad = 345;
    long subtotal = 40000L;
    long long total = 5000000000LL;
    printf("%hd %d %ld %lld\n", ajuste, cantidad, subtotal, total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-12 345 40000 5000000000\n","stderr":"","status":0}

### `signed` y `unsigned`

**Clave** `signed-unsigned`

**Definición** Los enteros `signed` representan valores negativos, cero y positivos. Los `unsigned` representan valores desde cero y su aritmética reduce los resultados módulo uno más que su máximo.
**Búsqueda** signed, unsigned, signo, entero sin signo, unsigned int, UINT_MAX, %u
**Para recordar** Mezclar tipos con signo y sin signo puede cambiar el valor durante la conversión. Comprueba el rango antes de convertir.

#### Cruzar el máximo sin signo

**Clave** `reducir-modulo`
**Perfil** `c17-hosted`
**Objetivo** Suma uno al máximo unsigned int. La salida es cero en todas las implementaciones C17.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <limits.h>

int main(void) {
    unsigned int contador = UINT_MAX;
    contador += 1u;
    printf("%u\n", contador);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n","stderr":"","status":0}

### `float`, `double`, `long double`

**Clave** `flotantes`

**Definición** Los tipos flotantes representan valores aproximados. `double` ofrece al menos la precisión y el rango de `float`, y `long double` ofrece al menos los de `double`.
**Búsqueda** float, double, long double, coma flotante, punto flotante, %Lf
**Para recordar** Comprueba la precisión que ofrece tu entorno en `<float.h>`. `printf` recibe `float` promovido a `double` y usa `%Lf` para `long double`.

#### Imprimir fracciones simples

**Clave** `mostrar-fracciones`
**Perfil** `c17-hosted`
**Objetivo** Observa los sufijos de los literales y los formatos de los tres argumentos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    float a = 1.5f;
    double b = 2.5;
    long double c = 3.5L;
    printf("%.1f %.1f %.1Lf\n", a, b, c);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1.5 2.5 3.5\n","stderr":"","status":0}

### `_Bool` y `bool`

**Clave** `bool`

**Definición** `_Bool` convierte cero a 0 y cualquier valor escalar distinto de cero a 1. En C17, `<stdbool.h>` ofrece `bool`, true y false.
**Búsqueda** _Bool, bool, booleano, true, false, stdbool.h
**Para recordar** Al usar `bool` en una condición, el valor convertido indica si el dato se interpreta como verdadero.

#### Convertir cantidades a booleanos

**Clave** `convertir-a-bool`
**Perfil** `c17-hosted`
**Objetivo** Convierte 0 y -4 a bool e imprime los valores resultantes.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <stdbool.h>

int main(void) {
    bool vacio = 0;
    bool disponible = -4;
    printf("%d %d\n", vacio, disponible);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 1\n","stderr":"","status":0}

### `void`

**Clave** `void`

**Definición** `void` expresa ausencia de valor. En una función puede indicar que no devuelve un resultado. Una lista de parámetros (`void`) indica que no recibe argumentos.
**Búsqueda** void, función sin retorno, sin argumentos, procedimiento, (void)
**Para recordar** En C17 usa (`void`) para declarar explícitamente una lista vacía de parámetros.

#### Llamar una función sin valor de retorno

**Clave** `llamar-aviso`
**Perfil** `c17-hosted`
**Objetivo** Invoca una función que escribe un mensaje sin recibir argumentos ni devolver un valor.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static void avisar(void) {
    puts("aviso");
}

int main(void) {
    avisar();
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"aviso\n","stderr":"","status":0}

### Literales y sufijos

**Clave** `literales`

**Definición** Los literales expresan valores en el código. Los sufijos U, L, LL y F influyen en el tipo según la clase del literal.
**Búsqueda** literales, constantes, sufijo U, sufijo L, sufijo LL, sufijo F, números
**Para recordar** Para una constante `unsigned` usa U. Para una constante `float` usa F. En enteros el valor y la base también intervienen en la selección del tipo.

#### Elegir tipos con sufijos

**Clave** `tipar-literales`
**Perfil** `c17-hosted`
**Objetivo** Identifica los sufijos y muestra el valor de cada literal con su formato.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("%u %ld %.1f\n", 12u, 40000L, 1.5f);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12 40000 1.5\n","stderr":"","status":0}

### Bases decimal, octal y hexadecimal

**Clave** `bases-numericas`

**Definición** Una constante entera con prefijo 0x o 0X se escribe en hexadecimal. Una que empieza por 0 se escribe en octal. Las demás se escriben en decimal.
**Búsqueda** decimal, octal, hexadecimal, base 8, base 10, base 16, 0x, 0b
**Para recordar** En modo C17, 010 vale ocho. El prefijo binario 0b pertenece a C23 o a extensiones de algunos compiladores.

#### Representar el mismo número en tres bases

**Clave** `comparar-bases`
**Perfil** `c17-hosted`
**Objetivo** Imprime tres formas de escribir diez.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("%d %d %d\n", 10, 012, 0xA);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10 10 10\n","stderr":"","status":0}

### Bits y bytes

**Clave** `bits-bytes`

**Definición** Un byte es la unidad que mide `sizeof`. `<limits.h>` define `CHAR_BIT` como el número de bits de un byte, con un mínimo de ocho.
**Búsqueda** bits, bytes, CHAR_BIT, sizeof char, límites, representación
**Para recordar** `sizeof`(`char`) vale 1 por definición. Si tu código necesita un octeto exacto, comprueba que el destino ofrece esa representación.
**Ver también** `tipos-datos/sizeof`, `operadores/bit-a-bit`

#### Comprobar el byte de C

**Clave** `verificar-byte`
**Perfil** `c17-hosted`
**Objetivo** Verifica las dos propiedades garantizadas por C17 sin fijar el tamaño de un byte en bits.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <limits.h>

int main(void) {
    printf("%d %d\n", sizeof(char) == 1, CHAR_BIT >= 8);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1\n","stderr":"","status":0}

### `sizeof`

**Clave** `sizeof`

**Definición** El operador `sizeof` mide un tipo u objeto en bytes C y devuelve `size_t`. En los casos de tamaño fijo, su operando no se evalúa.
**Búsqueda** sizeof, size_t, tamaño en bytes, %zu, sizeof array
**Para recordar** Imprime `size_t` con `%zu`. Un array de longitud variable puede requerir evaluar su tamaño en ejecución.
**Ver también** `tipos-datos/bits-bytes`, `salida-estandar/formatos`

#### Medir un array de caracteres

**Clave** `medir-array`
**Perfil** `c17-hosted`
**Objetivo** Usa sizeof para contar los tres bytes que ocupa un array de tres objetos char.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    char codigo[3] = {'A', 'B', 'C'};
    printf("%zu\n", sizeof codigo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}

### `<limits.h>` y `<float.h>`

**Clave** `limites`

**Definición** `<limits.h>` describe rangos de tipos enteros y `<float.h>` describe rangos y precisión de los tipos flotantes.
**Búsqueda** limits.h, float.h, INT_MAX, INT_MIN, DBL_MAX, DBL_DIG, FLT_EPSILON
**Para recordar** Consulta las macros del destino antes de hacer suposiciones de capacidad o precisión.

#### Comprobar garantías mínimas

**Clave** `comprobar-rango-minimo`
**Perfil** `c17-hosted`
**Objetivo** Comprueba que int puede representar 32767 y que double ofrece al menos diez dígitos decimales de precisión.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <limits.h>
#include <float.h>

int main(void) {
    printf("%d %d\n", INT_MAX >= 32767, DBL_DIG >= 10);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1\n","stderr":"","status":0}

### `<stdint.h>` y `<inttypes.h>`

**Clave** `enteros-ancho-fijo`

**Definición** `<stdint.h>` define familias de tipos enteros por ancho. `<inttypes.h>` añade macros de formato para imprimir esos tipos.
**Búsqueda** stdint.h, inttypes.h, int32_t, uint32_t, uint_least32_t, PRIuLEAST32, ancho fijo
**Para recordar** Los tipos de ancho exacto como `uint32_t` son opcionales si la implementación carece de una representación apropiada. `uint_least32_t` ofrece al menos 32 bits.

#### Imprimir un entero de al menos 32 bits

**Clave** `imprimir-contador`
**Perfil** `c17-hosted`
**Objetivo** Declara un contador y usa la macro de formato que corresponde a su tipo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint_least32_t contador = 70000u;
    printf("%" PRIuLEAST32 "\n", contador);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"70000\n","stderr":"","status":0}

### Conversiones implícitas y promociones

**Clave** `conversiones-implicitas`

**Definición** Las promociones enteras convierten tipos pequeños a `int` si puede representar todos sus valores y a `unsigned` `int` en caso contrario. Las conversiones aritméticas usuales determinan el tipo común de muchos operadores.
**Búsqueda** promociones, conversiones implícitas, integer promotion, aritmética usual, conversión automática
**Para recordar** El tipo de la expresión depende de sus operandos. Una asignación posterior aplica otra conversión al tipo de destino.

#### Sumar dos valores de tipo short

**Clave** `sumar-promociones`
**Perfil** `c17-hosted`
**Objetivo** Suma dos short pequeños y guarda el resultado de tipo int.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    short primero = 120;
    short segundo = 130;
    int suma = primero + segundo;
    printf("%d\n", suma);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"250\n","stderr":"","status":0}

### Conversión explícita / cast

**Clave** `cast`

**Definición** Una conversión explícita solicita un tipo para un valor con la sintaxis (tipo) expresión.
**Búsqueda** cast, conversión explícita, (double), cambiar tipo, división real
**Para recordar** Convierte uno de los operandos antes de dividir si quieres una división flotante. Convertir el cociente entero después conserva el truncamiento anterior.
**Ver también** `operadores/division-resto`

#### Convertir antes de dividir

**Clave** `convertir-antes-de-dividir`
**Perfil** `c17-hosted`
**Objetivo** Compara una división entera con la división flotante de los mismos valores.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int numerador = 5;
    int divisor = 2;
    printf("%d %.1f\n", numerador / divisor, (double)numerador / divisor);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 2.5\n","stderr":"","status":0}

### Desbordamiento y precisión

**Clave** `desbordamiento-precision`

**Definición** Una operación entera con signo cuyo resultado queda fuera del rango tiene comportamiento indefinido. Las operaciones flotantes pueden redondear su resultado.
**Búsqueda** desbordamiento, overflow, precisión, redondeo, INT_MAX, suma comprobada
**Para recordar** Comprueba los límites antes de sumar. Para resultados flotantes aproximados, compara usando una tolerancia acorde al cálculo.
**Ver también** `tipos-datos/signed-unsigned`, `tipos-datos/limites`

#### Verificar una suma antes de realizarla

**Clave** `evitar-desbordamiento`
**Perfil** `c17-hosted`
**Objetivo** Detecta que sumar un incremento positivo al máximo int excedería el rango. Ejecuta la rama que evita la operación.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <limits.h>

int main(void) {
    int valor = INT_MAX;
    int incremento = 1;
    if (valor > INT_MAX - incremento) {
        puts("fuera de rango");
    } else {
        printf("%d\n", valor + incremento);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"fuera de rango\n","stderr":"","status":0}

## Variables y constantes

**Clave** `variables-constantes`

### Definición

**Clave** `definicion`

**Definición** Una variable es un objeto identificado por un nombre. Una constante expresa un valor fijo, como un literal o una constante de enumeración.
**Búsqueda** variables, constantes, binding, nombre, valor, objeto
**Para recordar** El estado de un objeto modificable puede cambiar durante la ejecución. Usa nombres que expliquen qué representa cada valor.

#### Actualizar una cantidad y conservar un factor

**Clave** `calcular-cantidad`
**Perfil** `c17-hosted`
**Objetivo** Usa la cantidad actualizada y una constante de enumeración para calcular las piezas.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    enum { piezas_por_caja = 6 };
    int cajas = 2;
    cajas += 1;
    printf("%d\n", cajas * piezas_por_caja);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18\n","stderr":"","status":0}

### Declaración y definición

**Clave** `declaracion-definicion`

**Definición** Una declaración da a conocer un nombre y sus propiedades. La definición de un objeto también proporciona el almacenamiento para ese objeto.
**Búsqueda** declaración, definición, declaration, definition, extern, objeto
**Para recordar** Una declaración `extern` sin inicializador puede referirse a una definición situada más adelante o en otra unidad de traducción.

#### Declarar y definir el mismo objeto

**Clave** `declarar-y-definir`
**Perfil** `c17-hosted`
**Objetivo** Usa una declaración para hacer visible el objeto en main y defínelo después en el mismo archivo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

extern int paquetes;

int main(void) {
    printf("%d\n", paquetes);
    return 0;
}

int paquetes = 3;
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}

### Inicialización

**Clave** `inicializacion`

**Definición** La inicialización asigna el valor inicial al objeto como parte de su definición. Puede usar una expresión compatible con el tipo.
**Búsqueda** inicialización, inicializador, initialization, primer valor, default
**Para recordar** Inicializa las variables automáticas antes de leerlas. Los objetos con duración estática reciben cero por defecto si carecen de inicializador.

#### Calcular con valores iniciales

**Clave** `inicializar-y-usar`
**Perfil** `c17-hosted`
**Objetivo** Define dos variables con inicializadores y usa sus valores en un cálculo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int inicial = 8;
    int adicional = inicial + 3;
    printf("%d\n", adicional);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"11\n","stderr":"","status":0}

### Asignación

**Clave** `asignacion`

**Definición** La asignación con = almacena un valor en un objeto modificable. El valor se convierte al tipo del objeto de destino.
**Búsqueda** asignación, assignment, =, variable, cambiar valor, guardar valor
**Para recordar** Usa = para guardar y == para comparar. La asignación también produce el valor almacenado.

#### Reemplazar una cantidad

**Clave** `reasignar-cantidad`
**Perfil** `c17-hosted`
**Objetivo** Muestra el valor inicial y el valor que queda después de la asignación.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = 5;
    printf("%d ", cantidad);
    cantidad = 9;
    printf("%d\n", cantidad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 9\n","stderr":"","status":0}

### `const`

**Clave** `const`

**Definición** `const` califica un tipo. Un objeto declarado con ese calificador no es un destino válido para una asignación directa.
**Búsqueda** const, constante, calificador, solo lectura, read-only, asignación prohibida
**Para recordar** En C17, `const` `int` no convierte por sí solo el nombre en una expresión constante entera. Para un caso de `switch` entero fijo, usa `enum` cuando corresponda.
**Ver también** `variables-constantes/constantes-simbolicas`, `control-flujo/switch`

#### Leer el valor de un objeto const

**Clave** `leer-constante`
**Perfil** `c17-hosted`
**Objetivo** Usa el valor inicial de un objeto calificado con const para calcular un total.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    const int limite = 10;
    printf("%d\n", 2 * limite);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"20\n","stderr":"","status":0}

#### Rechazar una asignación a const

**Clave** `rechazar-asignacion-a-const`
**Perfil** `c17-hosted`
**Objetivo** Compila el programa y localiza la asignación a limite. Quita esa asignación para volver a obtener un programa válido.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
int main(void) {
    const int limite = 10;
    limite = 20;
    return limite;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":3,"fragment":"limite"}

### Constantes simbólicas

**Clave** `constantes-simbolicas`

**Definición** Una macro de objeto sustituye tokens antes de compilar. Una constante de enumeración proporciona un nombre de tipo `int` con un valor entero constante en C17.
**Búsqueda** constantes simbólicas, símbolo, #define, macro, enum, enumerador
**Para recordar** Las constantes de enumeración sirven para enteros que caben en `int`. Una macro permite sustituir expresiones. Si contiene operadores, enciérrala entre paréntesis.

#### Aplicar una macro y un enumerador

**Clave** `combinar-constantes`
**Perfil** `c17-hosted`
**Objetivo** Calcula el total con un coste fijo definido como macro y un número de unidades definido con enum.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define COSTE (3 + 4)
enum { unidades = 4 };

int main(void) {
    printf("%d\n", COSTE * unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"28\n","stderr":"","status":0}

### Ámbito local y global

**Clave** `ambito`

**Definición** El ámbito delimita dónde se puede usar un nombre. Un nombre declarado fuera de las funciones tiene ámbito de archivo. Un bloque puede introducir nombres locales.
**Búsqueda** ámbito, scope, variable local, variable global, ámbito de archivo, bloque
**Para recordar** Un nombre interior puede ocultar otro igual de un bloque exterior. Usar nombres distintos hace más explícito el acceso.
**Ver también** `variables-constantes/duracion`

#### Observar el nombre visible en cada bloque

**Clave** `mostrar-nombres-por-ambito`
**Perfil** `c17-hosted`
**Objetivo** Imprime los valores del objeto de archivo y del objeto que lo oculta dentro del bloque interior.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int cantidad = 10;

int main(void) {
    printf("%d ", cantidad);
    {
        int cantidad = 3;
        printf("%d ", cantidad);
    }
    printf("%d\n", cantidad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10 3 10\n","stderr":"","status":0}

### Duración de almacenamiento

**Clave** `duracion`

**Definición** La duración determina cuándo existe el almacenamiento de un objeto. Para objetos ordinarios, la duración automática sigue la entrada y la salida del bloque y la estática cubre toda la ejecución.
**Búsqueda** duración de almacenamiento, storage duration, vida útil, lifetime, automática, estática
**Para recordar** La visibilidad del nombre y la duración del objeto son propiedades distintas. Una variable estática local solo es visible dentro de su ámbito.

#### Comparar un valor automático y uno estático

**Clave** `comparar-duraciones`
**Perfil** `c17-hosted`
**Objetivo** Invoca la función dos veces. El valor automático parte de cero en cada llamada y el estático conserva su valor.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static void contar(void) {
    int local = 0;
    static int acumulado;
    ++local;
    ++acumulado;
    printf("%d %d\n", local, acumulado);
}

int main(void) {
    contar();
    contar();
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1\n1 2\n","stderr":"","status":0}

### `auto` y `register`

**Clave** `auto-register`

**Definición** En C17, `auto` declara almacenamiento automático en un bloque. `register` también se usa con almacenamiento automático y sugiere acceso rápido a la implementación.
**Búsqueda** auto, register, duración automática, clase de almacenamiento
**Para recordar** `register` no garantiza un registro de hardware. En C17, no puedes usar el operador de dirección & sobre ese objeto.

#### Declarar dos variables automáticas

**Clave** `declarar-automaticas`
**Perfil** `c17-hosted`
**Objetivo** Lee ambos valores directamente y suma las cantidades.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    auto int inicial = 4;
    register int incremento = 5;
    printf("%d\n", inicial + incremento);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

### `static`

**Clave** `static`

**Definición** Dentro de un bloque, `static` da duración estática al objeto. En ámbito de archivo, `static` da enlace interno a los objetos y funciones.
**Búsqueda** static, variable estática, static local, enlace interno, conservar estado
**Para recordar** Una variable local estática se inicializa una sola vez y conserva su valor entre llamadas.

#### Conservar el estado entre llamadas

**Clave** `incrementar-contador`
**Perfil** `c17-hosted`
**Objetivo** Incrementa el contador en tres llamadas separadas y observa la secuencia.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int siguiente(void) {
    static int contador;
    return ++contador;
}

int main(void) {
    int a = siguiente();
    int b = siguiente();
    int c = siguiente();
    printf("%d %d %d\n", a, b, c);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 2 3\n","stderr":"","status":0}

### `extern` y enlace

**Clave** `extern-enlace`

**Definición** El enlace determina si dos declaraciones designan la misma entidad. `extern` puede declarar un objeto o función que se define en otro lugar.
**Búsqueda** extern, enlace, external linkage, símbolo externo, ámbito, unidad de traducción
**Para recordar** Una declaración `extern` sin inicializador normalmente no aporta almacenamiento. Si hay una declaración visible previa, su enlace puede conservarse.
**Ver también** `variables-constantes/declaracion-definicion`

#### Acceder a una definición de archivo

**Clave** `leer-definicion`
**Perfil** `c17-hosted`
**Objetivo** Declara la variable dentro de la función con extern y accede a la definición de archivo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int inventario = 12;

int main(void) {
    extern int inventario;
    printf("%d\n", inventario);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### `volatile`

**Clave** `volatile`

**Definición** `volatile` califica objetos cuyo valor puede cambiar por medios que el compilador desconoce o cuyos accesos tienen efectos para el entorno.
**Búsqueda** volatile, calificador, registro de dispositivo, acceso observable, MMIO
**Para recordar** Las lecturas y escrituras de un objeto `volatile` son observables según la implementación. Para comunicar hilos se requieren mecanismos de sincronización.

#### Escribir y leer un objeto volatile

**Clave** `realizar-accesos`
**Perfil** `c17-hosted`
**Objetivo** Asigna un valor al objeto calificado y luego cópialo a una variable ordinaria.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    volatile int bandera = 0;
    bandera = 7;
    int observada = bandera;
    printf("%d\n", observada);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

## Operadores y expresiones

**Clave** `operadores`

### Definición

**Clave** `definicion`

**Definición** Un operador combina o transforma sus operandos dentro de una expresión. Algunas expresiones también producen efectos, como cambiar el valor de un objeto.
**Búsqueda** operadores, expresiones, operador, operando, expression, operandos
**Para recordar** Separa los cálculos de las actualizaciones cuando quieras dejar claro en qué orden ocurren los efectos.

#### Calcular una expresión y usar su resultado

**Clave** `evaluar-expresion`
**Perfil** `c17-hosted`
**Objetivo** Calcula un precio multiplicado por cantidad y aplica un descuento.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int precio = 5;
    int cantidad = 3;
    int descuento = 2;
    int total = precio * cantidad - descuento;
    printf("%d\n", total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"13\n","stderr":"","status":0}

### Aritméticos

**Clave** `aritmeticos`

**Definición** Los operadores +, -, *, / y % permiten sumar, restar, multiplicar, dividir y obtener el resto entero.
**Búsqueda** aritméticos, +, -, * multiplicación, /, %, suma, resta, producto, multiplicar
**Para recordar** Con enteros, verifica el rango del resultado y usa un divisor distinto de cero. El operador % solo admite operandos enteros.

#### Comparar suma, resta y producto

**Clave** `calcular-operaciones`
**Perfil** `c17-hosted`
**Objetivo** Opera con los mismos dos enteros y comprueba cada resultado.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int a = 7;
    int b = 2;
    printf("%d %d %d\n", a + b, a - b, a * b);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9 5 14\n","stderr":"","status":0}

### División entera y resto

**Clave** `division-resto`

**Definición** La división de enteros trunca el cociente hacia cero. El resto satisface (a / b) * b + a % b == a cuando el cociente es representable.
**Búsqueda** división entera, resto, módulo, / entero, %, truncar, cociente
**Para recordar** El resto distinto de cero tiene el signo del dividendo. Evita dividir por cero y verifica que el cociente quepa en su tipo.

#### Dividir un entero negativo

**Clave** `dividir-entero-negativo`
**Perfil** `c17-hosted`
**Objetivo** Compara el cociente y el resto de dividir -7 entre 3.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int a = -7;
    int b = 3;
    printf("%d %d\n", a / b, a % b);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-2 -1\n","stderr":"","status":0}

### Incremento y decremento

**Clave** `incremento-decremento`

**Definición** ++ incrementa un objeto modificable y -- lo decrementa. En prefijo la expresión usa el valor actualizado. En posfijo usa el valor anterior.
**Búsqueda** ++, --, incremento, decremento, prefijo, posfijo, i++, ++i
**Para recordar** Pon las actualizaciones en sentencias separadas si también necesitas leer la variable. Así dejas clara la secuencia.

#### Comparar los valores antes y después

**Clave** `comparar-prefijo-posfijo`
**Perfil** `c17-hosted`
**Objetivo** Guarda los resultados de un incremento posfijo y de un decremento prefijo en variables separadas.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int i = 4;
    int antes = i++;
    int despues = --i;
    printf("%d %d %d\n", antes, despues, i);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 4 4\n","stderr":"","status":0}

### Asignación compuesta

**Clave** `asignacion-compuesta`

**Definición** Operadores como += y *= calculan un valor y lo almacenan en el operando izquierdo. La expresión que identifica el destino se evalúa una vez.
**Búsqueda** +=, -=, *=, /=, %=, <<=, >>=, &=, ^=, asignación compuesta, compound assignment
**Para recordar** Para una variable simple, n += 2 actualiza n como lo haría n = n + 2.

#### Actualizar un valor en dos pasos

**Clave** `ajustar-inventario`
**Perfil** `c17-hosted`
**Objetivo** Agrega unidades y multiplica el acumulado. Comprueba el estado final.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int stock = 5;
    stock += 2;
    stock *= 3;
    printf("%d\n", stock);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"21\n","stderr":"","status":0}

### Comparación

**Clave** `comparacion`

**Definición** Los operadores relacionales y de igualdad comparan valores. El resultado tiene tipo `int` y vale 1 cuando la comparación es verdadera y 0 cuando es falsa.
**Búsqueda** ==, !=, <, <=, >, >=, comparación, igualdad, distinto, relacional
**Para recordar** Para comprobar un intervalo combina dos comparaciones con &&, como 0 <= x && x < 10.
**Ver también** `operadores/logicos`

#### Comparar enteros con cuatro operadores

**Clave** `comparar-cantidades`
**Perfil** `c17-hosted`
**Objetivo** Comprueba igualdad, desigualdad y orden sin cambiar el valor de los operandos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int a = 3;
    int b = 8;
    printf("%d %d %d %d\n", a == b, a != b, a < b, b >= a);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 1 1 1\n","stderr":"","status":0}

### Lógicos y cortocircuito

**Clave** `logicos`

**Definición** && y || combinan condiciones y pueden omitir su operando derecho. ! invierte la condición. Los tres dan un `int`, 0 o 1.
**Búsqueda** &&, ||, !, and, or, not, operadores lógicos, cortocircuito, short circuit
**Para recordar** En && se evalúa el lado derecho solo si el izquierdo es verdadero. En || se evalúa solo si el izquierdo es falso.

#### Proteger una división con &&

**Clave** `evitar-division-cero`
**Perfil** `c17-hosted`
**Objetivo** Usa la condición izquierda para omitir la división cuando el divisor vale cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int divisor = 0;
    int util = divisor != 0 && 12 / divisor > 2;
    printf("%d\n", util);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n","stderr":"","status":0}

### Operador condicional `?:`

**Clave** `condicional`

**Definición** La expresión condición ? a : b evalúa la condición y elige uno de los otros dos operandos. Solo evalúa el operando elegido.
**Búsqueda** ?:, ? :, ternario, operador condicional, conditional operator
**Para recordar** Úsalo para seleccionar un valor cuando ambas alternativas se entienden de un vistazo.
**Ver también** `control-flujo/if-else`

#### Elegir el menor valor

**Clave** `elegir-menor`
**Perfil** `c17-hosted`
**Objetivo** Usa el operador condicional para guardar e imprimir el menor de dos enteros.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int a = 9;
    int b = 4;
    int menor = a < b ? a : b;
    printf("%d\n", menor);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Operadores bit a bit

**Clave** `bit-a-bit`

**Definición** &, | y ^ combinan bits correspondientes. ~ complementa los bits. Sus operandos son enteros y las promociones pueden cambiar el tipo de la operación.
**Búsqueda** &, |, ^, ~, bit a bit, bitwise, máscara, XOR
**Para recordar** Usa tipos `unsigned` para máscaras y combina & para comprobar, | para encender y ^ para alternar bits.

#### Seleccionar y combinar bits

**Clave** `manipular-mascara`
**Perfil** `c17-hosted`
**Objetivo** Aplica las tres operaciones binarias a las mismas máscaras. Usa %x para ver los resultados en hexadecimal.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    unsigned int a = 0xAu;
    unsigned int b = 0xCu;
    printf("%x %x %x\n", a & b, a | b, a ^ b);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 e 6\n","stderr":"","status":0}

### Desplazamientos

**Clave** `desplazamientos`

**Definición** << desplaza bits a la izquierda y >> a la derecha. La cuenta debe ser no negativa y menor que el ancho del operando izquierdo tras promoverlo.
**Búsqueda** <<, >>, desplazamiento, shift, desplazar bits, unsigned
**Para recordar** Usa operandos sin signo para desplazamientos de bits. El desplazamiento a la derecha de un entero negativo con signo depende de la implementación en C17.

#### Desplazar una máscara en ambas direcciones

**Clave** `desplazar-bandera`
**Perfil** `c17-hosted`
**Objetivo** Mueve un bit a la cuarta posición desde la derecha y desplázalo dos posiciones de vuelta.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    unsigned int bandera = 1u << 3;
    printf("%u %u\n", bandera, bandera >> 2);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 2\n","stderr":"","status":0}

### Operador coma

**Clave** `coma`

**Definición** El operador coma evalúa la expresión izquierda, completa sus efectos y luego evalúa la derecha. El resultado es el valor de la expresión derecha.
**Búsqueda** operador coma, comma operator, secuencia, expresión coma
**Para recordar** La coma que separa argumentos de una función es un separador. Por sí sola, no establece un orden de evaluación entre esos argumentos.

#### Evaluar dos expresiones en orden

**Clave** `secuenciar-con-coma`
**Perfil** `c17-hosted`
**Objetivo** Usa paréntesis para distinguir la coma operadora y calcula el resultado después de incrementar i.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int i = 2;
    int valor = (++i, i * 3);
    printf("%d %d\n", i, valor);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 9\n","stderr":"","status":0}

### Precedencia y asociatividad

**Clave** `precedencia`

**Definición** La precedencia decide qué operadores se agrupan primero. La asociatividad resuelve el agrupamiento de operadores del mismo nivel.
**Búsqueda** precedencia, asociatividad, priority, paréntesis, agrupar operadores
**Para recordar** La multiplicación se agrupa antes que la suma. Los paréntesis pueden cambiar ese agrupamiento y aclarar la intención.

#### Cambiar un cálculo con paréntesis

**Clave** `comparar-agrupamientos`
**Perfil** `c17-hosted`
**Objetivo** Compara dos agrupamientos de suma y multiplicación y cómo se agrupa una cadena de restas.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("%d %d %d\n", 2 + 3 * 4, (2 + 3) * 4, 9 - 3 - 1);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14 20 5\n","stderr":"","status":0}

### Orden de evaluación y secuenciación

**Clave** `orden-evaluacion`

**Definición** El orden en que se evalúan muchos operandos y argumentos no está fijado por C. Dos efectos incompatibles sobre el mismo objeto sin secuenciar pueden causar comportamiento indefinido.
**Búsqueda** orden de evaluación, secuenciación, sequence point, evaluation order, comportamiento indefinido, UB
**Para recordar** Si necesitas pasar dos incrementos de una misma variable, hazlos en sentencias previas separadas. Los paréntesis no fijan el orden de los argumentos.
**Ver también** `operadores/coma`, `operadores/precedencia`

#### Hacer explícito el orden de dos incrementos

**Clave** `ordenar-incrementos`
**Perfil** `c17-hosted`
**Objetivo** Incrementa la variable en dos sentencias y pasa los dos resultados ya guardados.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int i = 1;
    int primero = ++i;
    int segundo = ++i;
    printf("%d %d\n", primero, segundo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 3\n","stderr":"","status":0}

## Salida estándar

**Clave** `salida-estandar`

### Definición

**Clave** `definicion`

**Definición** La salida estándar, stdout, es un flujo que recibe los resultados del programa. En un uso interactivo suele estar conectado a la terminal.
**Búsqueda** salida estándar, standard output, stdout, consola, imprimir, flujo
**Para recordar** Escribe los resultados normales en stdout y reserva stderr para avisos y errores.

#### Imprimir un resumen de inventario

**Clave** `mostrar-resumen`
**Perfil** `c17-hosted`
**Objetivo** Genera dos líneas de salida estándar con funciones de <stdio.h>.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    puts("Inventario");
    printf("%d unidades\n", 7);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inventario\n7 unidades\n","stderr":"","status":0}

### `printf`

**Clave** `printf`

**Definición** `printf` escribe en stdout usando una cadena de formato. Cada especificador consume un argumento del tipo correspondiente.
**Búsqueda** printf, imprimir con formato, formato, formatear salida, stdio.h
**Para recordar** Usa una cadena de formato fija para mostrar datos de texto. Pasa el texto como argumento de `%s`.
**Ver también** `salida-estandar/formatos`, `salida-estandar/escapes`

#### Formatear nombre, cantidad y precio

**Clave** `ajustar-decimales`
**Perfil** `c17-hosted`
**Objetivo** Combina una cadena, un entero y un double con dos posiciones decimales.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("%s: %d a %.2f\n", "Cuaderno", 3, 2.5);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cuaderno: 3 a 2.50\n","stderr":"","status":0}

### Especificadores de formato

**Clave** `formatos`

**Definición** Los especificadores indican el tipo esperado por `printf` y cómo se presenta. `%d` muestra un `int`, `%u` un `unsigned` `int`, `%s` una cadena y `%%` un signo de porcentaje.
**Búsqueda** %d, %i, %u, %c, %x, %s, %f, %ld, %zu, %p, %%, especificadores de formato
**Para recordar** El argumento de `%f` llega como `double` y el de `%zu` como `size_t`. Un tipo incompatible con el formato puede causar comportamiento indefinido.

#### Imprimir con formatos compatibles

**Clave** `combinar-formatos`
**Perfil** `c17-hosted`
**Objetivo** Muestra un entero negativo, un número sin signo, una longitud y el signo de porcentaje.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("%d %u %zu 100%%\n", -3, 12u, sizeof "abc");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-3 12 4 100%\n","stderr":"","status":0}

### Secuencias de escape

**Clave** `escapes`

**Definición** Una secuencia de escape representa un carácter especial dentro de un literal. `\n` indica salto de línea, `\t` tabulador y `\\` una barra inversa.
**Búsqueda** escapes, \n, \t, \\, salto de línea, tabulador, comillas, escape sequences
**Para recordar** Una barra inversa dentro de una cadena puede iniciar un escape. Para imprimir esa barra escribe dos en el código.

#### Imprimir separadores y comillas

**Clave** `mostrar-escapes`
**Perfil** `c17-hosted`
**Objetivo** La salida tiene un tabulador, dos líneas, comillas y una barra inversa literal.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("Nombre\tCantidad\n\"Lápiz\"\\3\n");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Nombre\tCantidad\n\"Lápiz\"\\3\n","stderr":"","status":0}

### `puts`

**Clave** `puts`

**Definición** `puts` escribe una cadena en stdout y añade un salto de línea al final.
**Búsqueda** puts, cadena, imprimir texto, salida con salto, stdio.h
**Para recordar** Pasa una cadena terminada en nulo. `puts` añade su propio salto de línea.

#### Escribir dos líneas de texto

**Clave** `escribir-lineas`
**Perfil** `c17-hosted`
**Objetivo** Comprueba el salto agregado tras cada llamada.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    puts("primera");
    puts("segunda");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"primera\nsegunda\n","stderr":"","status":0}

### `putchar`

**Clave** `putchar`

**Definición** `putchar` escribe un carácter en stdout. La función recibe un `int`, lo convierte a `unsigned` `char` para la salida y devuelve `EOF` si ocurre un error.
**Búsqueda** putchar, carácter, salida de carácter, EOF, stdio.h
**Para recordar** Pasa un carácter como 'A'. Para terminar la línea, escribe también '`\n`'.

#### Escribir una marca de tres caracteres

**Clave** `escribir-marcas`
**Perfil** `c17-hosted`
**Objetivo** Emite los caracteres por separado y termina con el salto de línea.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    putchar('[');
    putchar('x');
    putchar(']');
    putchar('\n');
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"[x]\n","stderr":"","status":0}

### `stdout` y `stderr`

**Clave** `flujos-salida`

**Definición** stdout y stderr son flujos de texto predefinidos. Es posible redirigirlos a destinos distintos desde una terminal.
**Búsqueda** stdout, stderr, flujos, streams, redirección, 2>, errores
**Para recordar** La combinación de los dos flujos no garantiza el orden visible que sugieren las llamadas, porque su almacenamiento en búfer puede diferir.
**Ver también** `salida-estandar/fprintf-stderr`

#### Separar resultados y avisos

**Clave** `escribir-en-ambos-flujos`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta el programa y compara los textos esperados de cada flujo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    fprintf(stdout, "resultado: %d\n", 7);
    fputs("aviso: datos de muestra\n", stderr);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"resultado: 7\n","stderr":"aviso: datos de muestra\n","status":0}

### `fprintf` a `stderr`

**Clave** `fprintf-stderr`

**Definición** `fprintf` escribe texto con formato al flujo indicado. Con stderr permite comunicar un problema sin mezclarlo con los resultados de stdout.
**Búsqueda** fprintf, fprintf stderr, stderr, error estándar, EXIT_FAILURE, código de salida
**Para recordar** Cuando el programa detecte un error, describe la causa en stderr y devuelve un estado de fallo adecuado.

#### Informar una cantidad inválida

**Clave** `notificar-cantidad`
**Perfil** `c17-hosted`
**Objetivo** Detecta una cantidad negativa, escribe el diagnóstico de ejecución y devuelve 2 en esta receta.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = -2;
    if (cantidad < 0) {
        fprintf(stderr, "Cantidad inválida: %d\n", cantidad);
        return 2;
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"","stderr":"Cantidad inválida: -2\n","status":2}

## Control de flujo

**Clave** `control-flujo`

### Definición

**Clave** `definicion`

**Definición** El control de flujo determina qué sentencias se ejecutan y en qué secuencia. Las decisiones, los bucles y los saltos pueden cambiar el recorrido.
**Búsqueda** control de flujo, control flow, flujo, condiciones, bucles, decisiones
**Para recordar** Mantén las condiciones cerca de lo que controlan y usa llaves para que el alcance del cuerpo sea claro.

#### Elegir qué mensaje se ejecuta

**Clave** `decidir-por-umbral`
**Perfil** `c17-hosted`
**Objetivo** Comprueba el saldo disponible antes de escribir el mensaje.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int saldo = 3;
    if (saldo < 5) {
        puts("recarga necesaria");
    } else {
        puts("saldo suficiente");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"recarga necesaria\n","stderr":"","status":0}

### `if` y `else`

**Clave** `if-else`

**Definición** `if` ejecuta su cuerpo cuando la condición escalar es distinta de cero. `else`, cuando existe, ejecuta su cuerpo si la condición es cero.
**Búsqueda** if, else, else if, si, condición, condicional, decisión
**Para recordar** Usa llaves para que se vea qué bloque pertenece a cada decisión. Puedes encadenar condiciones con `else if`.

#### Clasificar una temperatura

**Clave** `clasificar-temperatura`
**Perfil** `c17-hosted`
**Objetivo** Recorre una cadena if, else if y else con una temperatura intermedia.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int temperatura = 19;
    if (temperatura < 10) {
        puts("frío");
    } else if (temperatura < 25) {
        puts("templado");
    } else {
        puts("caliente");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"templado\n","stderr":"","status":0}

### `switch`, `case`, `default`

**Clave** `switch`

**Definición** `switch` selecciona una etiqueta según una expresión entera. Cada `case` usa un valor entero constante y `default` cubre los valores restantes.
**Búsqueda** switch, case, default, selección múltiple, fallthrough
**Para recordar** Usa `break` para terminar un caso. Si omites `break`, la ejecución puede continuar en el caso siguiente.
**Ver también** `variables-constantes/constantes-simbolicas`, `control-flujo/break`

#### Elegir una acción por código

**Clave** `elegir-accion`
**Perfil** `c17-hosted`
**Objetivo** Prueba primero el valor 2. Sustitúyelo por 0 y recompila para recorrer default.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int opcion = 2;
    switch (opcion) {
        case 1:
            puts("consultar");
            break;
        case 2:
            puts("exportar");
            break;
        default:
            puts("sin acción");
            break;
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"exportar\n","stderr":"","status":0}

### `while`

**Clave** `while`

**Definición** `while` comprueba su condición antes de cada iteración y repite su cuerpo mientras la condición sea verdadera.
**Búsqueda** while, mientras, bucle condicional, bucle previo, ciclo
**Para recordar** Una condición falsa al inicio hace que el cuerpo se ejecute cero veces.
**Ver también** `control-flujo/do-while`

#### Completar una cuenta regresiva

**Clave** `contar-regresivamente`
**Perfil** `c17-hosted`
**Objetivo** Usa la condición del bucle para detener la cuenta al llegar a cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int faltan = 3;
    while (faltan > 0) {
        printf("%d ", faltan);
        --faltan;
    }
    puts("fin");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 2 1 fin\n","stderr":"","status":0}

### `do...while`

**Clave** `do-while`

**Definición** do...`while` comprueba la condición después de ejecutar el cuerpo. El cuerpo se ejecuta al menos una vez.
**Búsqueda** do while, do...while, repetir, hacer mientras, condición al final
**Para recordar** Escribe un punto y coma después de la condición final. Usa esta estructura si necesitas hacer un intento antes de comprobar.

#### Comprobar la condición después del primer intento

**Clave** `realizar-primer-intento`
**Perfil** `c17-hosted`
**Objetivo** La condición es falsa desde el inicio, pero el cuerpo se ejecuta una vez.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int intentos = 0;
    do {
        puts("intento");
        ++intentos;
    } while (intentos < 0);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"intento\n","stderr":"","status":0}

### `for`

**Clave** `for`

**Definición** `for` reúne la inicialización, la condición y el paso de un bucle. La inicialización ocurre una vez y el paso normalmente sigue a cada iteración.
**Búsqueda** for, bucle for, para, contador, iteración, ciclo
**Para recordar** Con límites conocidos, expresa inicio, tope y cambio junto a la cabecera del bucle.
**Ver también** `control-flujo/continue`, `control-flujo/bucles-anidados`

#### Sumar del 1 al 4

**Clave** `sumar-primeros-enteros`
**Perfil** `c17-hosted`
**Objetivo** Acumula la suma con un contador local y observa el total.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int suma = 0;
    for (int i = 1; i <= 4; ++i) {
        suma += i;
    }
    printf("%d\n", suma);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

### `break`

**Clave** `break`

**Definición** `break` termina el bucle o el `switch` más interno que lo contiene y continúa después de su cierre.
**Búsqueda** break, salir del bucle, romper, detener, switch
**Para recordar** En un `switch` dentro de un bucle, un `break` dentro del `switch` sale del `switch`.

#### Detener un bucle en un valor

**Clave** `detener-cuenta`
**Perfil** `c17-hosted`
**Objetivo** Comprueba la condición antes de imprimir. El valor 3 y los posteriores quedan sin mostrar.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; ++i) {
        if (i == 3) {
            break;
        }
        printf("%d ", i);
    }
    puts("fin");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 2 fin\n","stderr":"","status":0}

### `continue`

**Clave** `continue`

**Definición** `continue` omite lo que queda de la iteración actual del bucle más interno. En un `for`, el control pasa a la expresión de paso.
**Búsqueda** continue, continuar, siguiente iteración, omitir, skip
**Para recordar** En un `while`, actualiza lo necesario antes de saltar a la condición para que el bucle pueda avanzar.

#### Sumar solo números impares

**Clave** `omitir-pares`
**Perfil** `c17-hosted`
**Objetivo** Salta los pares y suma los valores 1, 3 y 5.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int suma = 0;
    for (int i = 1; i <= 5; ++i) {
        if (i % 2 == 0) {
            continue;
        }
        suma += i;
    }
    printf("%d\n", suma);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

### Bucles anidados

**Clave** `bucles-anidados`

**Definición** Un bucle puede contener otro. Si el interno recorre su rango completo en cada vuelta externa, se visitan todas las combinaciones de ambos rangos.
**Búsqueda** bucles anidados, nested loops, dos bucles, filas y columnas, iteraciones
**Para recordar** Usa contadores distintos para distinguir fila y columna. El bucle interno vuelve a inicializar su contador en cada fila.

#### Recorrer una cuadrícula de 2 por 3

**Clave** `recorrer-coordenadas`
**Perfil** `c17-hosted`
**Objetivo** Enumera las seis coordenadas en orden de fila y columna.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    for (int fila = 1; fila <= 2; ++fila) {
        for (int columna = 1; columna <= 3; ++columna) {
            printf("(%d,%d)%c", fila, columna, columna == 3 ? '\n' : ' ');
        }
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"(1,1) (1,2) (1,3)\n(2,1) (2,2) (2,3)\n","stderr":"","status":0}

### `goto` y etiquetas

**Clave** `goto`

**Definición** `goto` transfiere el control a una etiqueta de la misma función. En C17 una etiqueta precede a una sentencia.
**Búsqueda** goto, etiquetas, label, salto, salida común, control de flujo
**Para recordar** En C, un salto hacia una salida común puede ayudar a concentrar la limpieza de recursos de varias ramas. Para decisiones y bucles corrientes usa sus estructuras directas.

#### Llegar a una salida común

**Clave** `compartir-salida`
**Perfil** `c17-hosted`
**Objetivo** Haz que la rama de error salte a la etiqueta final y conserve el estado 2.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = -1;
    int estado = 0;
    if (cantidad < 0) {
        estado = 2;
        goto fin;
    }
    printf("Cantidad: %d\n", cantidad);
fin:
    puts("fin");
    return estado;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"fin\n","stderr":"","status":2}

## Funciones

**Clave** `funciones`

### Definición

**Clave** `definicion`

**Definición** Una función reúne instrucciones que se pueden invocar por nombre. Su interfaz indica los tipos de los parámetros y del resultado.
**Búsqueda** funciones, function, llamada, parámetros, modularidad, reutilizar
**Para recordar** Nombra la función por lo que hace. Mantén los resultados y efectos visibles en su contrato.
**Ver también** `funciones/prototipos`, `funciones/definicion-llamada`

#### Reutilizar el cálculo de un subtotal

**Clave** `calcular-subtotales`
**Perfil** `c17-hosted`
**Objetivo** Llama dos veces a la misma función con cantidades y precios distintos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}

int main(void) {
    printf("%d %d\n", subtotal(3, 5), subtotal(2, 7));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"15 14\n","stderr":"","status":0}

### Prototipos

**Clave** `prototipos`

**Definición** Un prototipo declara una función con su tipo de retorno y los tipos de sus parámetros. Puede aparecer antes del cuerpo de la función.
**Búsqueda** prototipo, prototype, declaración de función, firma, (void)
**Para recordar** Escribe f(`void`) cuando la función no recibe argumentos. En C17, una declaración f() no especifica los tipos ni la cantidad de argumentos.

#### Llamar mediante una declaración previa

**Clave** `llamar-antes-de-definir`
**Perfil** `c17-hosted`
**Objetivo** Declara la función antes de main y conserva su definición después del punto de llamada.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int triplicar(int valor);

int main(void) {
    printf("%d\n", triplicar(6));
    return 0;
}

static int triplicar(int valor) {
    return valor * 3;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18\n","stderr":"","status":0}

### Definición y llamada

**Clave** `definicion-llamada`

**Definición** La definición incluye el cuerpo de una función. En una llamada se evalúan los argumentos y cada parámetro recibe el valor correspondiente.
**Búsqueda** definición de función, llamada, function call, argumentos, cuerpo
**Para recordar** Coloca una declaración compatible antes de la primera llamada. El orden de evaluación de los argumentos no está fijado.

#### Usar el resultado de una llamada en otra

**Clave** `llamar-y-usar-resultado`
**Perfil** `c17-hosted`
**Objetivo** Calcula el precio final con dos llamadas y guarda cada paso.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int cobrar(int unidades, int precio) {
    return unidades * precio;
}

static int descontar(int total, int descuento) {
    return total - descuento;
}

int main(void) {
    int bruto = cobrar(3, 5);
    printf("%d\n", descontar(bruto, 3));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Parámetros por valor

**Clave** `parametros-valor`

**Definición** C pasa los argumentos por valor. Asignar un valor a un parámetro cambia la copia que pertenece a esa llamada.
**Búsqueda** paso por valor, pass by value, parámetro, copia, argumento
**Para recordar** Devuelve el valor calculado cuando el llamador deba guardarlo. Para modificar su objeto con un puntero, pasa su dirección.
**Ver también** `punteros/parametros-puntero`

#### Comparar un parámetro con el argumento original

**Clave** `conservar-argumento`
**Perfil** `c17-hosted`
**Objetivo** Llama a sumar_uno e imprime el argumento junto con el valor devuelto.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int sumar_uno(int valor) {
    ++valor;
    return valor;
}

int main(void) {
    int original = 5;
    int actualizado = sumar_uno(original);
    printf("%d %d\n", original, actualizado);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 6\n","stderr":"","status":0}

### `return` y `void`

**Clave** `return`

**Definición** `return` termina la llamada actual. Una función con resultado devuelve un valor mediante `return` expresión. Una función `void` puede terminar con `return` sin expresión.
**Búsqueda** return, void, retorno, valor devuelto, retorno temprano
**Para recordar** Usa el retorno temprano para manejar un caso sencillo antes del cálculo principal.

#### Salir de una función void antes de imprimir

**Clave** `retorno-temprano`
**Perfil** `c17-hosted`
**Objetivo** Haz una llamada que no emite texto y otra que muestra un número positivo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static void mostrar_positivo(int valor) {
    if (valor <= 0) {
        return;
    }
    printf("%d\n", valor);
}

int main(void) {
    mostrar_positivo(-3);
    mostrar_positivo(4);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Recursión

**Clave** `recursion`

**Definición** Una función recursiva puede volver a llamarse antes de terminar. Cada llamada conserva su propio estado local.
**Búsqueda** recursión, recursion, caso base, llamada recursiva, límite
**Para recordar** Define un caso base y comprueba que cada llamada se acerque a él. Usa entradas acotadas para controlar profundidad y rango.
**Ver también** `funciones/pila-llamadas`

#### Sumar recursivamente del 1 al 4

**Clave** `sumar-descendiendo`
**Perfil** `c17-hosted`
**Objetivo** La entrada es 4 y el caso base es 0. Cambia el argumento a 0 para probar el caso base.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static unsigned sumar_hasta(unsigned n) {
    if (n == 0) {
        return 0;
    }
    return n + sumar_hasta(n - 1);
}

int main(void) {
    printf("%u\n", sumar_hasta(4));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

### `inline`

**Clave** `inline`

**Definición** `inline` permite que la implementación sustituya una llamada por el cuerpo de la función. La decisión concreta pertenece al compilador.
**Búsqueda** inline, static inline, función pequeña, sustitución, optimización
**Para recordar** Para una función auxiliar pequeña en un archivo usa `static` `inline` si corresponde. La salida del ejemplo es independiente de la decisión del compilador.

#### Calcular con una función static inline

**Clave** `usar-auxiliar-inline`
**Perfil** `c17-hosted`
**Objetivo** Comprueba el contrato de la función con el valor 6.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static inline int cuadrado(int valor) {
    return valor * valor;
}

int main(void) {
    printf("%d\n", cuadrado(6));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"36\n","stderr":"","status":0}

### `main` con argumentos

**Clave** `argc-argv`

**Definición** En `int` `main`(`int` `argc`, `char` *`argv`[]), `argc` cuenta los argumentos disponibles y `argv` referencia cadenas. `argv`[`argc`] es un puntero nulo.
**Búsqueda** argc, argv, argumentos de línea de comandos, main, argumentos posicionales
**Para recordar** Comprueba `argc` antes de leer `argv`[1]. Las comillas de la terminal conservan espacios dentro de un argumento.
**Ver también** `arrays/arrays-punteros-elementos`, `entrada-estandar/strtol-strtoul`

#### Leer un nombre de la terminal

**Clave** `leer-argumento`
**Perfil** `c17-hosted`
**Objetivo** Pasa un nombre como argumento. Al omitirlo, el programa muestra la forma de uso y termina con estado 1.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["cuaderno"]

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    if (argc != 2) {
        fputs("Uso: programa NOMBRE\n", stderr);
        return 1;
    }
    printf("Nombre: %s\n", argv[1]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa cuaderno
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Nombre: cuaderno\n","stderr":"","status":0}

### Pila de llamadas

**Clave** `pila-llamadas`

**Definición** La pila de llamadas es un modelo para seguir llamadas pendientes y retornos. Cada invocación activa tiene sus parámetros y objetos automáticos.
**Búsqueda** pila de llamadas, call stack, marco, stack frame, retornos
**Para recordar** Sigue las llamadas al entrar y deshaz el recorrido en orden inverso al retornar. La implementación puede optimizar la representación.

#### Seguir el orden de llamada y retorno

**Clave** `seguir-llamadas`
**Perfil** `c17-hosted`
**Objetivo** Observa cómo se alternan las marcas al entrar y salir de dos funciones.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static void interior(void) {
    puts("interior");
}

static void exterior(void) {
    puts("exterior entra");
    interior();
    puts("exterior sale");
}

int main(void) {
    exterior();
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"exterior entra\ninterior\nexterior sale\n","stderr":"","status":0}

## Punteros

**Clave** `punteros`

### Definición

**Clave** `definicion`

**Definición** Un puntero tiene un tipo que indica qué clase de objeto o función puede designar. Un puntero nulo no designa ninguno.
**Búsqueda** puntero, apuntador, pointer, dirección de memoria, NULL
**Para recordar** Usa `&` para obtener la dirección de un objeto y conserva su vida útil mientras necesites acceder a él mediante el puntero.
**Ver también** `punteros/indireccion`

#### Leer un entero por su dirección

**Clave** `leer-entero`
**Perfil** `c17-hosted`
**Objetivo** Obtener la dirección de un entero y leer su valor mediante un puntero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = 4;
    int *referencia = &cantidad;
    printf("%d\n", *referencia);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Dirección `&`

**Clave** `direccion`

**Definición** El operador unario & obtiene la dirección de un objeto designado por su operando. Para un objeto `int` produce un puntero de tipo `int` *.
**Búsqueda** &, operador dirección, dirección de memoria, address of
**Para recordar** Compara punteros para verificar identidad. Al imprimir una dirección de objeto con %p, conviértela a `void` * y espera una representación propia del entorno.
**Ver también** `punteros/indireccion`

#### Identificar el mismo objeto

**Clave** `comparar-direcciones`
**Perfil** `c17-hosted`
**Objetivo** Comprueba que dos expresiones de dirección designan el mismo entero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int primero = 5;
    int segundo = 5;
    int *referencia = &primero;
    printf("%d %d\n", referencia == &primero, referencia == &segundo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 0\n","stderr":"","status":0}

### Indirección `*`

**Clave** `indireccion`

**Definición** El operador unario `*` accede al objeto designado por un puntero válido. En una declaración como `int *p`, el asterisco indica que `p` es un puntero a `int`.
**Búsqueda** *, indirección, desreferencia, dereference, puntero, modificar el objeto apuntado
**Para recordar** Una asignación a `*p` cambia el objeto designado. Una asignación a `p` cambia la dirección que guarda el puntero.
**Nota** Si pasas un puntero como argumento, la función recibe una copia de ese puntero y puede alcanzar el mismo objeto.
**Ver también** `punteros/definicion`

#### Modificar un entero a través de un puntero

**Clave** `modificar-entero`
**Perfil** `c17-hosted`
**Objetivo** Comprobar que la asignación indirecta cambia el entero original. Cambia `3` a `5` y vuelve a compilar para obtener `9`.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int cantidad = 4;
    int *p = &cantidad;
    *p += 3;
    printf("%d\n", cantidad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

### `NULL`

**Clave** `null`

**Definición** `NULL` expresa una constante de puntero nulo mediante una macro de la biblioteca estándar. Un puntero nulo se compara distinto de la dirección de cualquier objeto o función.
**Búsqueda** NULL, null pointer, puntero nulo, comprobar puntero
**Para recordar** Comprueba que el puntero designa un objeto antes de usar *. La prueba != `NULL` cubre el caso nulo y la validez depende también de la vida del objeto.
**Ver también** `punteros/validez-puntero`

#### Comprobar antes de leer

**Clave** `comprobar-referencia`
**Perfil** `c17-hosted`
**Objetivo** La referencia empieza nula. Después apunta a un entero vivo y se puede desreferenciar.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int *referencia = NULL;
    if (referencia == NULL) {
        puts("sin dato");
    }
    int dato = 8;
    referencia = &dato;
    printf("%d\n", *referencia);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sin dato\n8\n","stderr":"","status":0}

### `void *`

**Clave** `void-pointer`

**Definición** `void` * es un puntero genérico para objetos. Convertir un puntero a objeto a `void` * y regresarlo a su tipo original conserva la dirección.
**Búsqueda** void *, void pointer, puntero genérico, conversiones de puntero
**Para recordar** Recupera el tipo del objeto antes de leerlo. En C17, `void` * no ofrece un tamaño de elemento para hacer aritmética.

#### Transportar una dirección genérica

**Clave** `recuperar-tipo`
**Perfil** `c17-hosted`
**Objetivo** Pasa la dirección de un int por un puntero genérico y recupera su tipo antes de acceder.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int dato = 19;
    void *generico = &dato;
    int *recuperado = generico;
    printf("%d\n", *recuperado);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19\n","stderr":"","status":0}

### Punteros y `const`

**Clave** `punteros-const`

**Definición** `const` `int` * protege el objeto del acceso de escritura a través del puntero. `int` *`const` fija el valor de la propia variable puntero.
**Búsqueda** punteros const, const int *, int *const, const pointer, pointer to const
**Para recordar** Lee el declarador alrededor del nombre. `int` `const` * y `const` `int` * expresan lo mismo.

#### Distinguir el objeto y la dirección

**Clave** `distinguir-proteccion`
**Perfil** `c17-hosted`
**Objetivo** Reasigna la referencia de lectura y usa la dirección fija para actualizar el primer entero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int a = 3;
    int b = 8;
    const int *lectura = &a;
    int *const fija = &a;
    lectura = &b;
    *fija = 5;
    printf("%d %d\n", a, *lectura);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 8\n","stderr":"","status":0}

### Punteros como argumentos

**Clave** `parametros-puntero`

**Definición** Un parámetro puntero recibe una copia de una dirección. La función puede operar sobre el objeto del llamador si la dirección es válida y el acceso está permitido.
**Búsqueda** puntero como argumento, pasar dirección, modificar objeto, paso por referencia
**Para recordar** Usa un puntero a `const` si la función solo lee el objeto. Documenta cuándo admite `NULL`.
**Ver también** `funciones/parametros-valor`, `punteros/doble-puntero`

#### Intercambiar dos valores del llamador

**Clave** `intercambiar-enteros`
**Perfil** `c17-hosted`
**Objetivo** Pasa ambas direcciones a una función y verifica que los objetos originales cambian de valor.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static void intercambiar(int *a, int *b) {
    int temporal = *a;
    *a = *b;
    *b = temporal;
}

int main(void) {
    int primero = 2;
    int segundo = 9;
    intercambiar(&primero, &segundo);
    printf("%d %d\n", primero, segundo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9 2\n","stderr":"","status":0}

### Punteros como retorno

**Clave** `retorno-puntero`

**Definición** Una función puede devolver una dirección. El objeto designado debe seguir vivo cuando quien llama utilice esa dirección.
**Búsqueda** retorno de puntero, devolver dirección, puntero a objeto, retorno seguro
**Para recordar** Devuelve una dirección recibida del llamador cuando su vida útil sea suficiente. Un objeto automático de la función deja de existir al finalizar la llamada.
**Ver también** `punteros/validez-puntero`

#### Devolver una de dos direcciones vigentes

**Clave** `elegir-referencia`
**Perfil** `c17-hosted`
**Objetivo** Elige el entero mayor y usa la dirección devuelta para modificar únicamente ese objeto.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int *elegir_mayor(int *a, int *b) {
    return *a >= *b ? a : b;
}

int main(void) {
    int primero = 4;
    int segundo = 7;
    int *elegido = elegir_mayor(&primero, &segundo);
    ++*elegido;
    printf("%d %d\n", primero, segundo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 8\n","stderr":"","status":0}

### Punteros a punteros

**Clave** `doble-puntero`

**Definición** Un puntero de tipo `int` ** puede designar una variable de tipo `int` *. Una desreferencia accede al puntero y dos acceden al entero designado.
**Búsqueda** int **, doble puntero, puntero a puntero, pointer to pointer
**Para recordar** Pasa &p a una función si esta debe cambiar la dirección guardada en p.

#### Cambiar la dirección almacenada

**Clave** `redireccionar-puntero`
**Perfil** `c17-hosted`
**Objetivo** Redirige el puntero original y lee el valor de su nuevo objeto.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static void redirigir(int **destino, int *nuevo) {
    *destino = nuevo;
}

int main(void) {
    int primero = 3;
    int segundo = 12;
    int *seleccion = &primero;
    redirigir(&seleccion, &segundo);
    printf("%d\n", *seleccion);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Punteros a funciones

**Clave** `punteros-funciones`

**Definición** Un puntero a función almacena una referencia a una función con firma compatible. Se puede usar para escoger qué operación invocar.
**Búsqueda** puntero a función, function pointer, callback, función por parámetro
**Para recordar** En `int` (*op)(`int`, `int`), los paréntesis agrupan *op como puntero a función. Llama con op(a, b).

#### Invocar una función elegida por su firma

**Clave** `elegir-operacion`
**Perfil** `c17-hosted`
**Objetivo** Selecciona una función de suma y úsala a través de un puntero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int sumar(int a, int b) {
    return a + b;
}

int main(void) {
    int (*operacion)(int, int) = sumar;
    printf("%d\n", operacion(4, 5));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

### `restrict`

**Clave** `restrict`

**Definición** `restrict` expresa un compromiso sobre el acceso a objetos a través de un puntero. Si se modifica un objeto bajo ese contrato, los accesos a ese objeto deben respetar las reglas de alias de `restrict`.
**Búsqueda** restrict, alias, aliasing, punteros restringidos, contrato
**Para recordar** Para esta función, utiliza una salida que no se superponga a los dos orígenes. El compilador puede aprovechar ese compromiso al optimizar.

#### Sumar dos arrays en un destino separado

**Clave** `sumar-buffers`
**Perfil** `c17-hosted`
**Objetivo** Las entradas y la salida son arrays distintos. Comprueba los tres resultados.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <stddef.h>

static void sumar(size_t n, int *restrict salida, const int *a, const int *b) {
    for (size_t i = 0; i < n; ++i) {
        salida[i] = a[i] + b[i];
    }
}

int main(void) {
    const int a[] = {1, 2, 3};
    const int b[] = {4, 5, 6};
    int salida[3];
    sumar(3, salida, a, b);
    printf("%d %d %d\n", salida[0], salida[1], salida[2]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 7 9\n","stderr":"","status":0}

### Validez y vida del objeto apuntado

**Clave** `validez-puntero`

**Definición** Un acceso mediante puntero requiere un objeto vivo, un tipo compatible y una dirección dentro del objeto. La posición justo después de un array sirve como límite de recorrido.
**Búsqueda** vida útil, puntero válido, dangling pointer, puntero colgante, one past, límites
**Para recordar** Usa el puntero antes de que termine la vida del objeto. Compara con el límite del array antes de desreferenciar.

#### Recorrer hasta el límite sin leerlo

**Clave** `recorrer-hasta-limite`
**Perfil** `c17-hosted`
**Objetivo** Reúne las dos lecturas válidas. El puntero de final se usa solo en la comparación.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int valores[] = {4, 6};
    int total = 0;
    for (int *p = valores; p != valores + 2; ++p) {
        total += *p;
    }
    printf("%d\n", total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

## Arrays

**Clave** `arrays`

### Definición

**Clave** `definicion`

**Definición** Un array agrupa elementos contiguos de un mismo tipo. Un array declarado con longitud fija tiene un número determinado de elementos.
**Búsqueda** array, arreglo, vector, elementos contiguos, longitud fija
**Para recordar** Empieza en el índice 0 y conserva la longitud para recorrer el array con un límite explícito.

#### Leer el primero y el último elemento

**Clave** `leer-extremos`
**Perfil** `c17-hosted`
**Objetivo** Lee el primer elemento y calcula el índice del último a partir de la cantidad declarada.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int valores[] = {4, 7, 9};
    size_t cantidad = sizeof valores / sizeof valores[0];
    printf("%d %d\n", valores[0], valores[cantidad - 1]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 9\n","stderr":"","status":0}

### Declaración e inicialización

**Clave** `declaracion-inicializacion`

**Definición** Una declaración de array combina el tipo de elemento y su número de elementos. Una lista inicializa los elementos en orden y los restantes reciben el valor cero del tipo.
**Búsqueda** declaración de array, inicialización de arreglo, inicializador, lista, ceros
**Para recordar** Puedes omitir la longitud cuando se infiere de la lista inicial. Para una longitud mayor, los elementos que queden sin inicializador explícito se inicializan a cero.

#### Inicializar dos elementos de cuatro

**Clave** `inicializar-parcialmente`
**Perfil** `c17-hosted`
**Objetivo** Muestra la longitud declarada y los dos ceros finales.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int datos[4] = {6, 8};
    printf("%d %d %d %d\n", datos[0], datos[1], datos[2], datos[3]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6 8 0 0\n","stderr":"","status":0}

### Índices y recorrido

**Clave** `indices-recorrido`

**Definición** El índice selecciona un elemento del array. Los índices válidos van de cero a uno menos que la longitud.
**Búsqueda** índices, recorrido, índices válidos, bounds, índice fuera de rango, for
**Para recordar** Usa i < longitud antes de leer. C deja a cargo del programa la verificación de los límites.
**Ver también** `arrays/longitud`, `punteros/validez-puntero`

#### Leer los elementos y detectar un índice fuera del array

**Clave** `limitar-indice`
**Perfil** `c17-hosted`
**Objetivo** Recorre tres elementos y comprueba el índice 3 antes de intentar leerlo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int datos[] = {3, 5, 7};
    size_t longitud = sizeof datos / sizeof datos[0];
    for (size_t i = 0; i < longitud; ++i) {
        printf("%d%c", datos[i], i + 1 == longitud ? '\n' : ' ');
    }
    size_t intento = 3;
    if (intento < longitud) {
        printf("%d\n", datos[intento]);
    } else {
        puts("índice fuera de rango");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 5 7\níndice fuera de rango\n","stderr":"","status":0}

### Longitud y `sizeof`

**Clave** `longitud`

**Definición** En el ámbito donde una expresión conserva el tipo de array, divide su tamaño en bytes por el tamaño de un elemento para obtener la cantidad.
**Búsqueda** longitud de array, sizeof array, contar elementos, cantidad de elementos, size_t
**Para recordar** La fórmula depende de que el operando sea un array. Un parámetro escrito como array se ajusta a puntero.
**Ver también** `tipos-datos/sizeof`, `arrays/parametros-array`

#### Contar elementos de un array local

**Clave** `contar-con-sizeof`
**Perfil** `c17-hosted`
**Objetivo** Comprueba la cantidad sin depender del tamaño de int en tu plataforma.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int datos[] = {8, 4, 7, 2};
    size_t longitud = sizeof datos / sizeof datos[0];
    printf("%zu\n", longitud);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### Arrays y punteros

**Clave** `arrays-punteros`

**Definición** En muchas expresiones, un array se convierte en un puntero a su primer elemento. `sizeof` y el operador unario & son excepciones habituales.
**Búsqueda** arrays y punteros, array decay, conversión a puntero, primer elemento
**Para recordar** Una vez convertido a puntero, el valor ya no contiene la longitud. Conserva la longitud si necesitas recorrerlo.
**Ver también** `arrays/aritmetica-punteros`

#### Comprobar la conversión a puntero

**Clave** `comparar-primer-elemento`
**Perfil** `c17-hosted`
**Objetivo** Verifica que el puntero inicial designa el primer elemento y lee el segundo por índice.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int datos[] = {3, 6};
    int *p = datos;
    printf("%d %d\n", p == &datos[0], p[1]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 6\n","stderr":"","status":0}

### Aritmética y comparación de punteros

**Clave** `aritmetica-punteros`

**Definición** La suma o resta de un entero a un puntero avanza por elementos del mismo array. El límite justo después del array también es válido para comparar o restar.
**Búsqueda** aritmética de punteros, ptrdiff_t, %td, puntero final, comparación de punteros
**Para recordar** Resta punteros al mismo array si la diferencia cabe en `ptrdiff_t`. Las comparaciones de orden del ejemplo se hacen dentro de ese mismo array.

#### Calcular la distancia entre posiciones del array

**Clave** `distancia-en-array`
**Perfil** `c17-hosted`
**Objetivo** Calcula la distancia desde el segundo elemento al límite y compara ambas posiciones.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <stddef.h>

int main(void) {
    int valores[] = {2, 4, 6, 8};
    int *segundo = &valores[1];
    int *fin = valores + 4;
    ptrdiff_t distancia = fin - segundo;
    printf("%td %d\n", distancia, segundo < fin);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 1\n","stderr":"","status":0}

### Arrays como parámetros

**Clave** `parametros-array`

**Definición** Un parámetro escrito como `const` `int` datos[] se ajusta a un puntero a `const` `int`. La función necesita que el llamador indique cuántos elementos puede acceder.
**Búsqueda** parámetro array, array parameter, pasar longitud, tamaño del array, const int[]
**Para recordar** Pasa longitud y datos juntos. El valor cero permite representar un recorrido vacío.

#### Sumar un array y un rango vacío

**Clave** `sumar-con-longitud`
**Perfil** `c17-hosted`
**Objetivo** Pasa la cantidad desde el llamador. Ejecuta una segunda llamada con longitud cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int sumar(const int datos[], size_t cantidad) {
    int total = 0;
    for (size_t i = 0; i < cantidad; ++i) {
        total += datos[i];
    }
    return total;
}

int main(void) {
    int datos[] = {4, 5, 7};
    size_t cantidad = sizeof datos / sizeof datos[0];
    printf("%d %d\n", sumar(datos, cantidad), sumar(datos, 0));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"16 0\n","stderr":"","status":0}

### Arrays multidimensionales

**Clave** `multidimensionales`

**Definición** Un array multidimensional es un array cuyos elementos también son arrays. En `int` datos[2][3], cada una de las dos filas contiene tres enteros.
**Búsqueda** array multidimensional, matriz, filas, columnas, row-major, int [2][3]
**Para recordar** Usa un límite por dimensión. En un parámetro de matriz con segunda dimensión fija, indica ese ancho para recorrer correctamente las filas.

#### Sumar dos filas de tres columnas

**Clave** `sumar-filas`
**Perfil** `c17-hosted`
**Objetivo** Recorre filas y columnas con índices independientes.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int datos[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (size_t fila = 0; fila < 2; ++fila) {
        int total = 0;
        for (size_t columna = 0; columna < 3; ++columna) {
            total += datos[fila][columna];
        }
        printf("%d%c", total, fila == 1 ? '\n' : ' ');
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6 15\n","stderr":"","status":0}

### Arrays de punteros

**Clave** `arrays-punteros-elementos`

**Definición** Un array de punteros contiene direcciones como elementos. Cada dirección puede designar un objeto distinto.
**Búsqueda** array de punteros, pointer array, array de cadenas, punteros como elementos
**Para recordar** En `const` `char` *nombres[], cada elemento designa el comienzo de una cadena. El tamaño de la cadena puede variar entre elementos.
**Ver también** `funciones/argc-argv`

#### Recorrer tres cadenas de longitudes distintas

**Clave** `recorrer-nombres`
**Perfil** `c17-hosted`
**Objetivo** Usa un array de punteros y la longitud del array para mostrar sus nombres.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    const char *nombres[] = {"sol", "luna", "estrella"};
    size_t cantidad = sizeof nombres / sizeof nombres[0];
    for (size_t i = 0; i < cantidad; ++i) {
        puts(nombres[i]);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sol\nluna\nestrella\n","stderr":"","status":0}

### VLA

**Clave** `vla`

**Definición** Un VLA es un array de longitud variable. Su longitud se evalúa durante la ejecución al pasar por su declaración. C17 permite implementaciones sin VLA.
**Búsqueda** VLA, variable length array, longitud variable, __STDC_NO_VLA__, tamaño dinámico
**Para recordar** Valida una longitud positiva y acotada. Comprueba `__STDC_NO_VLA__` para ofrecer un camino alternativo en compiladores que declaran carecer de soporte.

#### Crear un array acotado y sumar sus valores

**Clave** `crear-buffer-acotado`
**Perfil** `c17-hosted`
**Objetivo** El compilador con VLA reserva la longitud calculada. La rama alternativa usa un array fijo con la misma capacidad máxima.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    size_t n = 3;
    if (n == 0 || n > 8) {
        return 1;
    }
#if defined(__STDC_NO_VLA__) && __STDC_NO_VLA__
    int datos[8];
#else
    int datos[n];
#endif
    int total = 0;
    for (size_t i = 0; i < n; ++i) {
        datos[i] = (int)i + 1;
        total += datos[i];
    }
    printf("%d\n", total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Inicializadores designados

**Clave** `inicializadores-designados`

**Definición** Un inicializador de la forma [índice] = valor indica qué elemento se va a inicializar. C permite combinar posiciones explícitas y elementos en orden.
**Búsqueda** inicializador designado, designated initializer, asignar índice, corchetes, estructura dispersa
**Para recordar** Los índices designados deben ser expresiones constantes enteras. Las posiciones omitidas se inicializan a cero.

#### Inicializar dos posiciones de un array

**Clave** `inicializar-posiciones`
**Perfil** `c17-hosted`
**Objetivo** Coloca valores en los índices 1 y 3 y comprueba los huecos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    int datos[4] = {[1] = 9, [3] = 4};
    printf("%d %d %d %d\n", datos[0], datos[1], datos[2], datos[3]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 9 0 4\n","stderr":"","status":0}

## Cadenas de caracteres

**Clave** `cadenas`

### Definición

**Clave** `definicion`

**Definición** Una cadena C es una secuencia de caracteres seguida por un carácter nulo. Puede almacenarse en un array de `char`.
**Búsqueda** cadena, string, texto, char, terminador nulo, C string
**Para recordar** Reserva un byte para el terminador y pásale a las funciones de cadena un buffer que lo contenga.
**Ver también** `cadenas/terminador-capacidad`

#### Escribir una cadena con terminación nula

**Clave** `mostrar-cadena`
**Perfil** `c17-hosted`
**Objetivo** Declara el texto en un array y permite que puts lo recorra hasta el terminador.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    char palabra[] = {'s', 'o', 'l', '\0'};
    puts(palabra);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sol\n","stderr":"","status":0}

### Terminador `\0` y capacidad

**Clave** `terminador-capacidad`

**Definición** La longitud de una cadena cuenta bytes hasta el primer carácter nulo. La capacidad es el total de bytes disponibles en el array.
**Búsqueda** \0, nulo, NUL, terminador, capacidad, null terminated, string length
**Para recordar** Una capacidad de ocho permite hasta siete bytes de texto más el terminador. El contenido puede ser más corto que todo el array.
**Ver también** `cadenas/strlen`

#### Medir longitud y capacidad por separado

**Clave** `medir-espacio-y-texto`
**Perfil** `c17-hosted`
**Objetivo** El array incluye un terminador en la tercera posición y bytes que quedan fuera de la cadena.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[8] = {'s', 'i', '\0', 'x'};
    printf("%zu %zu\n", strlen(texto), sizeof texto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 8\n","stderr":"","status":0}

### Literales y arrays de `char`

**Clave** `literales-arrays`

**Definición** Un literal como "luna" tiene duración estática e incluye un terminador. Usarlo para inicializar un array `char` crea un objeto modificable con una copia de sus bytes.
**Búsqueda** literal de cadena, string literal, char[], const char *, copiar literal
**Para recordar** Usa `const` `char` * para leer un literal mediante un puntero y `char`[] para hacer una copia que se pueda editar.

#### Editar la copia de un literal

**Clave** `editar-copia`
**Perfil** `c17-hosted`
**Objetivo** Cambia la letra inicial de la copia y muestra ambas cadenas.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    char copia[] = "luna";
    const char *literal = "luna";
    copia[0] = 'L';
    printf("%s %s\n", copia, literal);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Luna luna\n","stderr":"","status":0}

### `strlen`

**Clave** `strlen`

**Definición** `strlen` cuenta los bytes de una cadena hasta el primer terminador nulo. Devuelve `size_t`.
**Búsqueda** strlen, longitud de cadena, %zu, bytes, UTF-8, string.h
**Para recordar** `strlen` necesita una cadena terminada. En UTF-8 cuenta bytes, así que una letra acentuada puede ocupar más de uno.

#### Contar los bytes de un texto UTF-8

**Clave** `contar-bytes-utf8`
**Perfil** `c17-hosted`
**Objetivo** El literal contiene los bytes C3 A9 del carácter é y un terminador agregado por C.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    const char texto[] = "\xC3\xA9";
    printf("%zu %zu\n", strlen(texto), sizeof texto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 3\n","stderr":"","status":0}

### `strcpy` y `strncpy`

**Clave** `strcpy-strncpy`

**Definición** `strcpy` copia una cadena con su terminador. `strncpy` escribe la cantidad indicada y rellena con ceros si el origen es más corto.
**Búsqueda** strcpy, strncpy, copiar cadena, copia truncada, string.h, terminador
**Para recordar** Para `strncpy`, escribe un terminador explícito si el origen puede llenar todo el rango de copia. Comprueba la capacidad del destino antes de copiar.
**Ver también** `cadenas/terminador-capacidad`

#### Copiar una cadena y construir un prefijo terminado

**Clave** `copiar-con-limite`
**Perfil** `c17-hosted`
**Objetivo** Copia la cadena conocida a un buffer de tamaño suficiente y limita la segunda copia a cuatro bytes útiles.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char completo[12];
    char prefijo[5];
    const char origen[] = "luna luce";
    strcpy(completo, origen);
    strncpy(prefijo, origen, sizeof prefijo - 1);
    prefijo[sizeof prefijo - 1] = '\0';
    printf("%s %s\n", completo, prefijo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"luna luce luna\n","stderr":"","status":0}

### `strcat` y `strncat`

**Clave** `strcat-strncat`

**Definición** `strcat` añade una cadena completa al final del destino. `strncat` limita cuántos bytes toma del origen y añade un terminador.
**Búsqueda** strcat, strncat, concatenar, concatenación segura, capacidad, string.h
**Para recordar** La cuenta de `strncat` se refiere al origen. Calcula los bytes libres después del texto existente y reserva uno para el terminador.
**Ver también** `cadenas/terminador-capacidad`

#### Anexar texto hasta el espacio disponible

**Clave** `anexar-con-capacidad`
**Perfil** `c17-hosted`
**Objetivo** El destino ya contiene cuatro bytes. Calcula cuánto falta para usar su capacidad y concatena solo los bytes que caben.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[8] = "sol ";
    size_t libres = sizeof texto - strlen(texto) - 1;
    strncat(texto, "y luna", libres);
    puts(texto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sol y l\n","stderr":"","status":0}

### `strcmp` y `strncmp`

**Clave** `strcmp-strncmp`

**Definición** `strcmp` compara dos cadenas por sus bytes interpretados como `unsigned char`. `strncmp` compara como máximo la cantidad indicada.
**Búsqueda** strcmp, strncmp, comparar cadenas, prefijo, igualdad, orden lexicográfico
**Para recordar** Usa el signo del valor devuelto y el cero para igualdad. La magnitud exacta del resultado depende de la biblioteca.

#### Comparar igualdad completa y un prefijo

**Clave** `comparar-prefijo`
**Perfil** `c17-hosted`
**Objetivo** Comprueba que solar comparte tres bytes con sol, aunque la cadena completa sea distinta.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    printf("%d %d\n", strcmp("solar", "sol") != 0, strncmp("solar", "sol", 3) == 0);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1\n","stderr":"","status":0}

### `strchr` y `strrchr`

**Clave** `strchr-strrchr`

**Definición** `strchr` busca la primera aparición de un carácter en una cadena y `strrchr` la última. Si no lo encuentran devuelven `NULL`.
**Búsqueda** strchr, strrchr, buscar carácter, primera aparición, última aparición
**Para recordar** Comprueba ambas referencias antes de restarlas del inicio. El terminador también se puede buscar.

#### Encontrar la primera y la última letra repetida

**Clave** `encontrar-posiciones`
**Perfil** `c17-hosted`
**Objetivo** Busca el carácter a en banana y muestra sus posiciones desde cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    const char texto[] = "banana";
    const char *primera = strchr(texto, 'a');
    const char *ultima = strrchr(texto, 'a');
    if (primera && ultima) {
        printf("%td %td\n", primera - texto, ultima - texto);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 5\n","stderr":"","status":0}

### `strstr`

**Clave** `strstr`

**Definición** `strstr` busca la primera aparición de una subcadena dentro de otra. Devuelve una dirección en el texto original o `NULL`.
**Búsqueda** strstr, buscar subcadena, substring, buscar texto, coincidencia
**Para recordar** Comprueba el resultado antes de usarlo. Una subcadena vacía coincide al principio.

#### Buscar una palabra y tratar la ausencia

**Clave** `buscar-ciudad`
**Perfil** `c17-hosted`
**Objetivo** Localiza sur en el texto y luego comprueba que norte no aparece.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    const char texto[] = "zona sur";
    const char *hallazgo = strstr(texto, "sur");
    if (hallazgo) {
        printf("%td\n", hallazgo - texto);
    }
    if (!strstr(texto, "norte")) {
        puts("no encontrada");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\nno encontrada\n","stderr":"","status":0}

### `strtok`

**Clave** `strtok`

**Definición** `strtok` divide una cadena modificable en tokens. Sustituye algunos delimitadores por caracteres nulos y guarda el estado para la siguiente llamada.
**Búsqueda** strtok, separar texto, tokenizar, delimitador, string.h
**Para recordar** Pasa el buffer en la primera llamada y `NULL` en las siguientes. Los delimitadores consecutivos se saltan, por lo que no producen campos vacíos.

#### Separar tres palabras de un buffer

**Clave** `separar-palabras`
**Perfil** `c17-hosted`
**Objetivo** Observa que dos comas seguidas se tratan como separadores y solo salen tres tokens.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[] = "sol,,luna,mar";
    for (char *parte = strtok(texto, ","); parte; parte = strtok(NULL, ",")) {
        puts(parte);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sol\nluna\nmar\n","stderr":"","status":0}

### `snprintf` y `sprintf`

**Clave** `snprintf-sprintf`

**Definición** Las dos funciones escriben texto formateado en un buffer. `snprintf` recibe su capacidad y devuelve la longitud que habría escrito sin incluir el terminador.
**Búsqueda** snprintf, sprintf, formato en memoria, truncamiento, tamaño del buffer
**Para recordar** Comprueba primero si la función devolvió un valor negativo. Si el resultado es mayor o igual a la capacidad, hubo truncamiento.

#### Comprobar formato limitado por la capacidad

**Clave** `comprobar-truncamiento`
**Perfil** `c17-hosted`
**Objetivo** Pasa Sol: 123 como un solo argumento. Sus ocho bytes requieren nueve con el terminador. Observa el prefijo guardado y prueba después con Sol.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["Sol: 123"]

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 1;
    }
    char buffer[5];
    int escritos = snprintf(buffer, sizeof buffer, "%s", argv[1]);
    if (escritos < 0) {
        return 1;
    }
    printf("%s · %d · %s\n", buffer, escritos,
           (size_t)escritos >= sizeof buffer ? "truncado" : "completo");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa 'Sol: 123'
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sol: · 8 · truncado\n","stderr":"","status":0}

### `memcpy`

**Clave** `memcpy`

**Definición** `memcpy` copia una cantidad de bytes entre regiones que no se superponen. La cuenta describe bytes y puede incluir terminadores.
**Búsqueda** memcpy, copiar bytes, copy memory, sin solapamiento, string.h
**Para recordar** Para copiar una cadena completa como bloque, incluye su terminador. En regiones superpuestas usa `memmove`.
**Ver también** `cadenas/memmove`

#### Copiar una cadena con su terminador

**Clave** `copiar-bloque`
**Perfil** `c17-hosted`
**Objetivo** Usa el tamaño del array de origen para copiar exactamente todo el bloque.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    const char origen[] = "raíz";
    char copia[sizeof origen];
    memcpy(copia, origen, sizeof origen);
    puts(copia);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"raíz\n","stderr":"","status":0}

### `memmove`

**Clave** `memmove`

**Definición** `memmove` copia bytes y permite que origen y destino se superpongan. Su resultado se comporta como si hubiera usado almacenamiento temporal.
**Búsqueda** memmove, copiar con solapamiento, mover bytes, mover regiones, string.h
**Para recordar** Calcula los rangos antes de copiar, incluido el terminador si trasladas una cadena.

#### Eliminar el primer byte desplazando la cadena

**Clave** `mover-dentro-del-buffer`
**Perfil** `c17-hosted`
**Objetivo** Mueve el resto de la cadena hacia su inicio e incluye el terminador en la copia.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[] = "sol";
    memmove(texto, texto + 1, sizeof texto - 1);
    puts(texto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ol\n","stderr":"","status":0}

### `memset`

**Clave** `memset`

**Definición** `memset` escribe el mismo valor de byte en una región. Convierte ese valor a `unsigned char` antes de repetirlo.
**Búsqueda** memset, rellenar bytes, inicializar buffer, set memory, string.h
**Para recordar** Usa la longitud real de la región. Rellenar todos los bytes con un valor distinto de cero no equivale a asignar ese número a cada entero.

#### Rellenar cuatro caracteres y conservar el terminador

**Clave** `rellenar-prefijo`
**Perfil** `c17-hosted`
**Objetivo** Rellena el array salvo el último byte, que queda nulo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[5] = {0};
    memset(texto, '*', sizeof texto - 1);
    puts(texto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"****\n","stderr":"","status":0}

### `memcmp`

**Clave** `memcmp`

**Definición** `memcmp` compara los primeros n bytes de dos regiones como `unsigned char`. Los bytes nulos también cuentan en la comparación.
**Búsqueda** memcmp, comparar bytes, buffer binario, byte nulo, string.h
**Para recordar** Usa una cuenta que sea válida para las dos regiones. Para igualdad comprueba si el resultado es cero.
**Ver también** `cadenas/strcmp-strncmp`

#### Comparar bloques que tienen un byte nulo en medio

**Clave** `comparar-despues-de-nul`
**Perfil** `c17-hosted`
**Objetivo** Los dos primeros bytes coinciden. La comparación de los tres encuentra un byte distinto.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    const unsigned char a[] = {1, 0, 4};
    const unsigned char b[] = {1, 0, 5};
    printf("%d %d\n", memcmp(a, b, 2) == 0, memcmp(a, b, sizeof a) < 0);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1\n","stderr":"","status":0}

### `<ctype.h>`

**Clave** `ctype`

**Definición** ctype.h declara funciones para clasificar y convertir caracteres según la configuración regional. Su argumento debe ser `EOF` o un valor representable como `unsigned char`.
**Búsqueda** ctype.h, isdigit, isalpha, toupper, tolower, clasificar caracteres
**Para recordar** Convierte `char` a `unsigned char` antes de llamar. Una clasificación verdadera se reconoce por un resultado distinto de cero.

#### Clasificar un dígito y convertir una letra

**Clave** `clasificar-y-convertir`
**Perfil** `c17-hosted`
**Objetivo** Las entradas son caracteres básicos y el programa usa la configuración C inicial.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <ctype.h>

int main(void) {
    char digito = '7';
    char letra = 'a';
    printf("%d %c\n", isdigit((unsigned char)digito) != 0, toupper((unsigned char)letra));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 A\n","stderr":"","status":0}

## Entrada y validación

**Clave** `entrada-estandar`

### Definición

**Clave** `definicion`

**Definición** La entrada estándar es el flujo `stdin`. Un programa puede recibir texto de la terminal, un archivo redirigido o la salida de otro comando.
**Búsqueda** entrada estándar, entrada y validación, stdin, lectura, input, tubería
**Para recordar** Lee primero y comprueba el estado de la operación antes de utilizar el dato.
**Ver también** `entrada-estandar/stdin-eof`, `entrada-estandar/validacion`

#### Leer una opción de un carácter

**Clave** `leer-opcion`
**Perfil** `c17-hosted`
**Objetivo** Pasa una letra mediante la tubería. El programa comprueba que recibió un carácter antes de mostrarlo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "A\n"

```c
#include <stdio.h>

int main(void) {
    int opcion = getchar();
    if (opcion == EOF) {
        fputs("Falta una opción\n", stderr);
        return 1;
    }
    printf("Opción: %c\n", opcion);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s\n' A | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Opción: A\n","stderr":"","status":0}

### `stdin` y `EOF`

**Clave** `stdin-eof`

**Definición** `stdin` es el flujo de entrada predefinido. Las lecturas como `getchar` devuelven `EOF` para indicar fin de archivo o fallo de lectura.
**Búsqueda** stdin, EOF, fin de archivo, end of file, feof, ferror, contar bytes
**Para recordar** Guarda el resultado de `getchar` en `int`. Tras recibir `EOF`, usa `ferror` si necesitas distinguir un fallo del fin normal.

#### Contar bytes hasta que termina la entrada

**Clave** `contar-bytes`
**Perfil** `c17-hosted`
**Objetivo** La tubería envía abc sin salto de línea y después cierra el flujo. Prueba también con /dev/null para observar un total de cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "abc"

```c
#include <stdio.h>

int main(void) {
    size_t cantidad = 0;
    while (getchar() != EOF) {
        ++cantidad;
    }
    if (ferror(stdin)) {
        fputs("Error de lectura\n", stderr);
        return 1;
    }
    printf("Bytes: %zu\n", cantidad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s' abc | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Bytes: 3\n","stderr":"","status":0}

### `scanf`

**Clave** `scanf`

**Definición** `scanf` intenta leer de `stdin` los campos que describe un formato. Devuelve la cantidad de asignaciones hechas o `EOF` si falla la entrada antes de completar la primera conversión.
**Búsqueda** scanf, leer con formato, entrada numérica, retorno scanf, %d, ancho de campo
**Para recordar** Revisa cuántas asignaciones se realizaron. Para texto numérico arbitrario, lee una línea y convierte con `strtol` para comprobar rango y sobrantes.
**Ver también** `entrada-estandar/validacion`

#### Comprobar si se asignó un entero corto

**Clave** `leer-cantidad-corta`
**Perfil** `c17-hosted`
**Objetivo** El ancho 3 acota el campo numérico de esta demostración. Cambia la entrada a abc o redirígela desde /dev/null para ver los dos estados de fallo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "27\n"

```c
#include <stdio.h>

int main(void) {
    int cantidad;
    int asignadas = scanf("%3d", &cantidad);
    if (asignadas != 1) {
        fputs(asignadas == EOF ? "Entrada finalizada\n" : "Se esperaba un entero corto\n", stderr);
        return 1;
    }
    printf("Cantidad: %d\n", cantidad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s\n' 27 | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cantidad: 27\n","stderr":"","status":0}

### `getchar`

**Clave** `getchar`

**Definición** `getchar` lee el siguiente carácter de `stdin`. Su retorno permite distinguir un valor de carácter de `EOF`.
**Búsqueda** getchar, leer un carácter, leer byte, EOF, unsigned char, entrada estándar
**Para recordar** Conserva el retorno en `int` hasta comprobar `EOF`. Después puedes analizar o imprimir el carácter.

#### Leer el primer carácter y conservar su valor

**Clave** `leer-primer-caracter`
**Perfil** `c17-hosted`
**Objetivo** La entrada empieza por z. La segunda letra queda pendiente de lectura.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "zq"

```c
#include <stdio.h>

int main(void) {
    int leido = getchar();
    if (leido == EOF) {
        fputs("No llegó un carácter\n", stderr);
        return 1;
    }
    printf("Primero: %c\n", leido);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s' zq | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Primero: z\n","stderr":"","status":0}

### `fgets`

**Clave** `fgets`

**Definición** `fgets` lee hasta capacidad menos uno, un salto de línea o el fin de archivo. Si leyó correctamente, termina el buffer con un byte nulo.
**Búsqueda** fgets, leer línea, leer texto, capacidad, eliminar salto de línea, stdin
**Para recordar** Comprueba el retorno antes de leer el buffer. Si el salto de línea cabe, `fgets` lo conserva. Para detectar líneas demasiado largas, comprueba el límite por separado.
**Ver también** `entrada-estandar/entrada-truncada`

#### Leer una línea corta y quitar su salto

**Clave** `leer-linea`
**Perfil** `c17-hosted`
**Objetivo** Prueba con hola seguido de un salto, con hola seguido directamente de EOF y con un flujo vacío.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "hola\n"

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[32];
    if (!fgets(texto, sizeof texto, stdin)) {
        fputs(ferror(stdin) ? "Error de lectura\n" : "Falta una línea\n", stderr);
        return 1;
    }
    texto[strcspn(texto, "\n")] = '\0';
    printf("Línea: %s\n", texto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s\n' hola | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Línea: hola\n","stderr":"","status":0}

### `sscanf`

**Clave** `sscanf`

**Definición** `sscanf` aplica un formato a una cadena que ya está en memoria. Devuelve el número de asignaciones efectivas.
**Búsqueda** sscanf, analizar cadena, parsear texto con formato, campos de una cadena, retorno sscanf
**Para recordar** Acota el ancho de los campos y comprueba sus asignaciones. Para números con rango arbitrario, usa conversiones que permitan detectar desbordamiento.

#### Leer un número corto y comprobar que no sobren caracteres

**Clave** `leer-campo-en-memoria`
**Perfil** `c17-hosted`
**Objetivo** Lee un entero corto ya almacenado como texto. La segunda conversión detecta si queda algún carácter distinto de espacio en blanco.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    const char texto[] = "42";
    int valor;
    char extra;
    if (sscanf(texto, "%3d %c", &valor, &extra) != 1) {
        fputs("Campo inválido\n", stderr);
        return 1;
    }
    printf("Valor: %d\n", valor);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Valor: 42\n","stderr":"","status":0}

### `strtol` y `strtoul`

**Clave** `strtol-strtoul`

**Definición** `strtol` convierte texto a long y `strtoul` a unsigned long. `endptr` localiza el primer carácter que quedó sin convertir.
**Búsqueda** strtol, strtoul, convertir a entero, endptr, errno, ERANGE, desbordamiento
**Para recordar** Pon `errno` en cero antes de convertir y valida que se leyó algún dígito, que el resto de la entrada sea coherente y que el valor quepa. `strtoul` admite signo, así que rechaza el menos si buscas una cantidad no negativa.

#### Convertir un argumento con signo y otro sin signo

**Clave** `convertir-enteros`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta con -12 y 25. Prueba también caracteres sobrantes, un signo menos en el segundo argumento y números demasiado grandes.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["-12","25"]

```c
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    if (argc != 3) {
        fputs("Enteros inválidos\n", stderr);
        return 1;
    }

    char *fin;
    errno = 0;
    long firmado = strtol(argv[1], &fin, 10);
    if (fin == argv[1] || *fin != '\0' || errno == ERANGE ||
        argv[2][0] < '0' || argv[2][0] > '9') {
        fputs("Enteros inválidos\n", stderr);
        return 1;
    }

    errno = 0;
    unsigned long sin_signo = strtoul(argv[2], &fin, 10);
    if (fin == argv[2] || *fin != '\0' || errno == ERANGE) {
        fputs("Enteros inválidos\n", stderr);
        return 1;
    }
    printf("%ld %lu\n", firmado, sin_signo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa -12 25
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-12 25\n","stderr":"","status":0}

### `strtod`

**Clave** `strtod`

**Definición** `strtod` convierte texto a `double` y devuelve en `endptr` la posición donde terminó. Según la entrada puede reconocer exponentes, infinito y NaN.
**Búsqueda** strtod, convertir decimal, double, NaN, infinito, isfinite, endptr, errno
**Para recordar** Comprueba que consumió un número completo y verifica el rango. Si la aplicación exige medidas finitas, comprueba `isfinite`.

#### Leer una medida finita

**Clave** `leer-medida`
**Perfil** `c17-hosted`
**Objetivo** El programa acepta 2.5. Prueba nan o 1e99999 para observar el rechazo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["2.5"]

```c
#include <errno.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    if (argc != 2) {
        fputs("Medida inválida\n", stderr);
        return 1;
    }

    char *fin;
    errno = 0;
    double valor = strtod(argv[1], &fin);
    if (fin == argv[1] || *fin != '\0' || errno == ERANGE || !isfinite(valor)) {
        fputs("Medida inválida\n", stderr);
        return 1;
    }
    printf("Medida: %.1f\n", valor);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa 2.5
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Medida: 2.5\n","stderr":"","status":0}

### `atoi` y limitaciones

**Clave** `atoi`

**Definición** `atoi` convierte una cadena a `int` sin ofrecer un puntero al final ni un mecanismo fiable para detectar errores.
**Búsqueda** atoi, limitaciones de atoi, convertir cadenas, validación numérica, stdlib.h
**Para recordar** Usa `atoi` solo con un valor conocido y representable. Para datos de usuario, usa `strtol` y comprueba que el resultado cabe en `int`.
**Ver también** `entrada-estandar/strtol-strtoul`

#### Convertir un literal decimal conocido

**Clave** `convertir-constante`
**Perfil** `c17-hosted`
**Objetivo** La cadena contiene un entero válido que cabe en int.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#include <stdlib.h>

int main(void) {
    int valor = atoi("42");
    printf("%d\n", valor);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"42\n","stderr":"","status":0}

### Validar rangos y errores de lectura

**Clave** `validacion`

**Definición** Validar una cantidad implica comprobar la lectura, la sintaxis consumida y el rango permitido por la aplicación.
**Búsqueda** validar rango, entrada inválida, comprobar datos, errno, ERANGE, endptr, ferror
**Para recordar** Comprueba cada condición antes de usar el número. Maneja el fin de archivo y el error de lectura antes de convertir.
**Ver también** `entrada-estandar/fgets`, `entrada-estandar/strtol-strtoul`

#### Aceptar una cantidad entre 1 y 100

**Clave** `validar-unidades`
**Perfil** `c17-hosted`
**Objetivo** Introduce un entero de una línea. Prueba 1 y 100 como límites válidos, luego 101 y 12x para comprobar el rechazo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "25\n"

```c
#include <stdio.h>

#include <errno.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char linea[32];
    if (!fgets(linea, sizeof linea, stdin)) {
        fputs(ferror(stdin) ? "Error de lectura\n" : "Falta una cantidad\n", stderr);
        return 1;
    }
    char *salto = strchr(linea, '\n');
    if (salto) {
        *salto = '\0';
    } else if (!feof(stdin)) {
        fputs("Unidades inválidas\n", stderr);
        return 1;
    }

    char *fin;
    errno = 0;
    long unidades = strtol(linea, &fin, 10);
    if (fin == linea || *fin != '\0' || errno == ERANGE || unidades < 1 || unidades > 100) {
        fputs("Unidades inválidas\n", stderr);
        return 1;
    }
    printf("Unidades: %ld\n", unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s\n' 25 | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Unidades: 25\n","stderr":"","status":0}

### Entrada truncada y limpieza de línea

**Clave** `entrada-truncada`

**Definición** Cuando `fgets` llena el buffer sin guardar un salto, pueden quedar bytes de la misma línea en `stdin`. Leer el siguiente carácter distingue el salto pendiente, `EOF` y el inicio de un excedente.
**Búsqueda** entrada truncada, limpiar línea, truncamiento, descartar sobrantes, capacidad, fgets
**Para recordar** Descarta los bytes restantes hasta el salto o `EOF` antes de leer otra línea. Conserva el retorno de `getchar` en `int` para comprobar `EOF`.

#### Descartar una línea larga sin perder la siguiente

**Clave** `descartar-excedente`
**Perfil** `c17-hosted`
**Objetivo** El buffer guarda hasta siete bytes útiles. Prueba una primera línea de exactamente siete, con o sin salto final, y otra más larga seguida por ok.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "123456789\nok\n"

```c
#include <stdio.h>

#include <string.h>

int main(void) {
    char texto[8];
    if (!fgets(texto, sizeof texto, stdin)) {
        fputs(ferror(stdin) ? "Error de lectura\n" : "Sin entrada\n", stderr);
        return 1;
    }

    char *salto = strchr(texto, '\n');
    int truncada = 0;
    if (salto) {
        *salto = '\0';
    } else {
        int siguiente = getchar();
        truncada = siguiente != '\n' && siguiente != EOF;
        while (siguiente != '\n' && siguiente != EOF) {
            siguiente = getchar();
        }
        if (ferror(stdin)) {
            fputs("Error de lectura\n", stderr);
            return 1;
        }
    }

    printf("Primera: %s\n", truncada ? "demasiado larga" : texto);
    if (fgets(texto, sizeof texto, stdin)) {
        texto[strcspn(texto, "\n")] = '\0';
        printf("Segunda: %s\n", texto);
    }
    if (ferror(stdin)) {
        fputs("Error de lectura\n", stderr);
        return 1;
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s\n' 123456789 ok | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Primera: demasiado larga\nSegunda: ok\n","stderr":"","status":0}

### `gets` (histórico)

**Clave** `gets-historico`

**Definición** `gets` fue una función de versiones antiguas de C que leía una línea sin recibir la capacidad del buffer. C11 retiró esa función de la biblioteca estándar.
**Búsqueda** gets, gets histórico, obsoleto, reemplazo de gets, fgets, lectura acotada
**Para recordar** Para leer texto en C17 usa `fgets` con la capacidad del buffer y comprueba su retorno. Si necesitas la línea completa, trata el posible truncamiento.
**Ver también** `entrada-estandar/fgets`, `entrada-estandar/entrada-truncada`

#### Leer con la alternativa acotada

**Clave** `sustituir-lectura-historica`
**Perfil** `c17-hosted`
**Objetivo** Pasa un texto corto a fgets. El código actual usa la capacidad real del buffer y distingue una lectura ausente.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Entrada** "sol\n"

```c
#include <stdio.h>

int main(void) {
    char texto[8];
    if (!fgets(texto, sizeof texto, stdin)) {
        fputs("No se pudo leer texto\n", stderr);
        return 1;
    }
    fputs(texto, stdout);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    printf '%s\n' sol | ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sol\n","stderr":"","status":0}

## Tipos agregados

**Clave** `tipos-agregados`

### Definición

**Clave** `definicion`

**Definición** Un tipo agregado reúne varios valores en un objeto. Las estructuras agrupan miembros con nombre y los arrays agrupan elementos del mismo tipo.
**Búsqueda** tipos agregados, registros, datos compuestos, producto
**Para recordar** Una estructura puede contener un array. Define un registro por producto y usa un array de registros cuando tengas varios productos.
**Ver también** `tipos-agregados/struct`, `tipos-agregados/arrays-struct`

#### Sumar las unidades de dos registros

**Clave** `sumar-existencias`
**Perfil** `c17-hosted`
**Objetivo** Cada registro conserva su ID y cantidad.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Producto {
    int id;
    int unidades;
};

int main(void) {
    struct Producto inventario[] = {{103, 12}, {101, 4}};
    printf("Unidades: %d\n", inventario[0].unidades + inventario[1].unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Unidades: 16\n","stderr":"","status":0}

### `struct`

**Clave** `struct`

**Definición** Una declaración de `struct` define miembros con nombre y tipo. Cada objeto de ese tipo almacena sus propios miembros.
**Búsqueda** struct, registros, miembros, inicializadores designados
**Para recordar** Los inicializadores designados permiten indicar cada miembro por nombre. Los miembros omitidos reciben la inicialización a cero correspondiente a su tipo.
**Ver también** `tipos-agregados/acceso-miembros`, `arrays/inicializadores-designados`

#### Crear un producto con inicialización designada

**Clave** `crear-producto`
**Perfil** `c17-hosted`
**Objetivo** Omite las unidades en el inicializador y observa su valor.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Producto {
    int id;
    char nombre[32];
    int unidades;
};

int main(void) {
    struct Producto producto = {.nombre = "Goma", .id = 105};
    printf("%d %s %d\n", producto.id, producto.nombre, producto.unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"105 Goma 0\n","stderr":"","status":0}

### Acceso `.` y `->`

**Clave** `acceso-miembros`

**Definición** `.` accede a un miembro desde un objeto. `->` accede al mismo miembro desde un puntero válido a ese objeto.
**Búsqueda** acceso a miembros, ., ->, selector, puntero a estructura
**Para recordar** `p->unidades` equivale a `(*p).unidades`. Escribir en el miembro a través del puntero modifica el objeto original.
**Ver también** `tipos-agregados/struct`, `punteros/indireccion`

#### Actualizar el registro original

**Clave** `actualizar-unidades`
**Perfil** `c17-hosted`
**Objetivo** La función recibe la dirección del producto y cambia sus unidades.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Producto { int id; int unidades; };

static void agregar(struct Producto *producto) {
    producto->unidades += 3;
}

int main(void) {
    struct Producto producto = {102, 7};
    agregar(&producto);
    printf("%d: %d\n", producto.id, producto.unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"102: 10\n","stderr":"","status":0}

### Arrays de estructuras

**Clave** `arrays-struct`

**Definición** Un array de estructuras contiene registros consecutivos del mismo tipo y permite recorrerlos por posición.
**Búsqueda** array de estructuras, registros, inventario, recorrido
**Para recordar** Calcula la longitud donde el array está declarado y pásala junto con el puntero si delegas el recorrido.
**Ver también** `arrays/longitud`, `tipos-agregados/struct`

#### Resumir el inventario de cinco productos

**Clave** `resumir-inventario`
**Perfil** `c17-hosted`
**Objetivo** Cuenta unidades, valor en centavos y registros agotados.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Producto { int id; int unidades; long precio_centavos; };

int main(void) {
    const struct Producto productos[] = {
        {103, 12, 500}, {101, 4, 2500}, {105, 0, 300},
        {102, 7, 1200}, {104, 12, 800}
    };
    int unidades = 0;
    long long total = 0;
    size_t agotados = 0;
    for (size_t i = 0; i < sizeof productos / sizeof productos[0]; ++i) {
        unidades += productos[i].unidades;
        total += (long long)productos[i].unidades * productos[i].precio_centavos;
        agotados += productos[i].unidades == 0;
    }
    printf("unidades=%d\ntotal_centavos=%lld\nagotados=%zu\n", unidades, total, agotados);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"unidades=35\ntotal_centavos=34000\nagotados=1\n","stderr":"","status":0}

### Estructuras anidadas

**Clave** `struct-anidadas`

**Definición** Una estructura puede guardar otra estructura como miembro. El objeto interior forma parte del registro exterior.
**Búsqueda** estructura anidada, struct anidado, miembros compuestos
**Para recordar** Encadena los accesos de izquierda a derecha. `producto.ubicacion.fila` selecciona primero la ubicación y después su fila.
**Ver también** `tipos-agregados/acceso-miembros`

#### Consultar una ubicación anidada

**Clave** `ubicar-producto`
**Perfil** `c17-hosted`
**Objetivo** El campo de ubicación guarda fila y estante.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Ubicacion { int fila; int estante; };
struct Producto { int id; struct Ubicacion ubicacion; };

int main(void) {
    struct Producto producto = {.id = 101, .ubicacion = {.fila = 2, .estante = 4}};
    printf("Ubicación: %d-%d\n", producto.ubicacion.fila, producto.ubicacion.estante);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ubicación: 2-4\n","stderr":"","status":0}

### Copia y paso de estructuras

**Clave** `copia-struct`

**Definición** Asignar una estructura copia los valores de sus miembros, incluidos los elementos de un array miembro. Pasarla a una función por valor crea un parámetro independiente.
**Búsqueda** copiar struct, paso por valor, copia superficial, miembro puntero
**Para recordar** Un miembro puntero copia la dirección. Si dos copias apuntan al mismo objeto, ambas siguen compartiendo ese objeto.
**Ver también** `funciones/parametros-valor`, `memoria-dinamica/propiedad`

#### Cambiar una copia del registro

**Clave** `editar-copia`
**Perfil** `c17-hosted`
**Objetivo** La función devuelve otro registro y conserva el original.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Producto { char nombre[8]; int unidades; };

static struct Producto reservar_una(struct Producto copia) {
    --copia.unidades;
    copia.nombre[0] = 'B';
    return copia;
}

int main(void) {
    struct Producto original = {"Lote", 4};
    struct Producto copia = reservar_una(original);
    printf("%s %d / %s %d\n", original.nombre, original.unidades, copia.nombre, copia.unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lote 4 / Bote 3\n","stderr":"","status":0}

### `enum`

**Clave** `enum`

**Definición** Una enumeración da nombres a constantes enteras relacionadas. Se pueden asignar sus valores explícitamente.
**Búsqueda** enum, enumeración, enumeradores, estados
**Para recordar** Usa `switch` para definir una acción por estado y trata los valores inesperados al leer datos externos.
**Ver también** `control-flujo/switch`

#### Interpretar el estado del inventario

**Clave** `describir-estado`
**Perfil** `c17-hosted`
**Objetivo** Elige un texto a partir de un enumerador.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

enum Estado { AGOTADO, DISPONIBLE, EN_REPOSICION };

static const char *nombre(enum Estado estado) {
    switch (estado) {
        case AGOTADO: return "agotado";
        case DISPONIBLE: return "disponible";
        case EN_REPOSICION: return "en reposición";
    }
    return "estado desconocido";
}

int main(void) {
    puts(nombre(EN_REPOSICION));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"en reposición\n","stderr":"","status":0}

### `union`

**Clave** `union`

**Definición** Los miembros de una unión comparten espacio. Una etiqueta separada permite saber qué miembro se escribió y debe consultarse.
**Búsqueda** union, unión etiquetada, tagged union, miembro activo
**Para recordar** Actualiza la etiqueta junto con el dato. Interpretar el mismo almacenamiento como otro tipo depende de su representación y puede producir valores inválidos.
**Ver también** `tipos-agregados/enum`, `tipos-agregados/struct`

#### Leer una unión según su etiqueta

**Clave** `representar-medida`
**Perfil** `c17-hosted`
**Objetivo** El registro identifica si guarda un entero o un valor real.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Medida {
    enum { UNIDADES, PESO } tipo;
    union { int unidades; double kg; } dato;
};

static void mostrar(struct Medida medida) {
    if (medida.tipo == UNIDADES) {
        printf("%d unidades\n", medida.dato.unidades);
    } else {
        printf("%.2f kg\n", medida.dato.kg);
    }
}

int main(void) {
    mostrar((struct Medida){.tipo = UNIDADES, .dato.unidades = 7});
    mostrar((struct Medida){.tipo = PESO, .dato.kg = 1.25});
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 unidades\n1.25 kg\n","stderr":"","status":0}

### `typedef`

**Clave** `typedef`

**Definición** `typedef` declara otro nombre para un tipo existente. Permite usar ese nombre en declaraciones de variables y parámetros.
**Búsqueda** typedef, alias de tipo, nombre de tipo, struct
**Para recordar** Un alias mantiene las reglas y el comportamiento del tipo original. Conviene nombrar el concepto que representa.
**Ver también** `tipos-agregados/struct`

#### Nombrar el tipo de un registro

**Clave** `nombrar-registro`
**Perfil** `c17-hosted`
**Objetivo** Usa Producto como alias de struct Producto.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

typedef struct Producto { int id; int unidades; } Producto;

int main(void) {
    Producto producto = {103, 12};
    printf("ID %d\n", producto.id);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ID 103\n","stderr":"","status":0}

### Campos de bits

**Clave** `campos-bits`

**Definición** Un miembro con ancho en bits limita los valores que se pueden representar en él. El orden de los bits y su distribución en memoria dependen de la implementación.
**Búsqueda** campos de bits, bit field, ancho en bits, unsigned
**Para recordar** Usa un tipo explícito como `unsigned int`. Para guardar el valor en un archivo define un formato de bytes aparte.
**Ver también** `operadores/bit-a-bit`, `archivos/serializacion`

#### Guardar indicadores y una prioridad

**Clave** `guardar-indicadores`
**Perfil** `c17-hosted`
**Objetivo** Reserva un bit para activo y dos para prioridad.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Estado {
    unsigned int activo : 1;
    unsigned int prioridad : 2;
};

int main(void) {
    struct Estado estado = {.activo = 1, .prioridad = 3};
    printf("%u %u\n", (unsigned int)estado.activo, (unsigned int)estado.prioridad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 3\n","stderr":"","status":0}

### Alineación y padding

**Clave** `alineacion-padding`

**Definición** La alineación restringe las direcciones válidas de un objeto. Una estructura puede incluir bytes de relleno entre sus miembros y al final.
**Búsqueda** alineación, padding, relleno, ABI, alineamiento
**Para recordar** Usa `sizeof` para reservar el registro completo. Compara valores miembro a miembro y define un formato portable al guardar.
**Ver también** `tipos-agregados/offsetof-alignof`, `archivos/serializacion`

#### Comprobar la disposición sin fijar tamaños

**Clave** `comprobar-disposicion`
**Perfil** `c17-hosted`
**Objetivo** Verifica que el miembro está alineado y cabe dentro de la estructura.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

struct Registro { char etiqueta; long valor; };

int main(void) {
    size_t inicio = offsetof(struct Registro, valor);
    int cabe = inicio + sizeof(long) <= sizeof(struct Registro);
    int alineado = inicio % _Alignof(long) == 0;
    puts(cabe && alineado ? "disposición válida" : "disposición inesperada");
    return !(cabe && alineado);
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"disposición válida\n","stderr":"","status":0}

### `offsetof` y `_Alignof`

**Clave** `offsetof-alignof`

**Definición** `offsetof` de `<stddef.h>` mide el desplazamiento de un miembro en bytes. `_Alignof(T)` indica la alineación requerida por el tipo completo `T`.
**Búsqueda** offsetof, _Alignof, stddef.h, desplazamiento de miembro, alineación
**Para recordar** Ambos resultados tienen tipo `size_t`. Con `offsetof` elige un miembro direccionable y evita asumir un desplazamiento concreto entre plataformas.
**Ver también** `tipos-agregados/alineacion-padding`, `tipos-datos/sizeof`

#### Verificar el primer miembro y la alineación

**Clave** `medir-desplazamiento`
**Perfil** `c17-hosted`
**Objetivo** Comprueba dos propiedades portables del registro.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

struct Medida { char unidad; double valor; };

int main(void) {
    printf("primero=%zu\n", offsetof(struct Medida, unidad));
    puts(_Alignof(struct Medida) >= _Alignof(double) ? "alineación suficiente" : "error");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"primero=0\nalineación suficiente\n","stderr":"","status":0}

### Tipos incompletos y miembros flexibles

**Clave** `tipos-incompletos`

**Definición** Una declaración adelantada permite usar un puntero a una estructura antes de conocer sus miembros. Un miembro de array flexible va al final de una estructura con otro miembro con nombre.
**Búsqueda** tipo incompleto, forward declaration, flexible array member, miembro flexible
**Para recordar** El tamaño de la estructura cubre su parte fija. Suma la capacidad adicional con un cálculo verificado y libera con el puntero que devolvió la reserva.
**Ver también** `memoria-dinamica/fallo-reserva`, `tipos-agregados/struct`

#### Reservar un lote con capacidad variable

**Clave** `reservar-lote-flexible`
**Perfil** `c17-hosted`
**Objetivo** La reserva combina la parte fija y tres enteros.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

struct Lote;
static struct Lote *crear(size_t cantidad);

struct Lote {
    size_t cantidad;
    int datos[];
};

static struct Lote *crear(size_t cantidad) {
    if (cantidad > (SIZE_MAX - sizeof(struct Lote)) / sizeof(int)) {
        return NULL;
    }
    struct Lote *lote = malloc(sizeof *lote + cantidad * sizeof lote->datos[0]);
    if (lote) {
        lote->cantidad = cantidad;
    }
    return lote;
}

int main(void) {
    struct Lote *lote = crear(3);
    if (!lote) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    for (size_t i = 0; i < lote->cantidad; ++i) {
        lote->datos[i] = (int)i + 1;
    }
    printf("%zu elementos, último %d\n", lote->cantidad, lote->datos[2]);
    free(lote);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 elementos, último 3\n","stderr":"","status":0}

## Memoria dinámica

**Clave** `memoria-dinamica`

### Definición

**Clave** `definicion`

**Definición** La memoria dinámica permite elegir en ejecución el espacio necesario para un objeto. La duración de ese espacio termina al liberarlo.
**Búsqueda** memoria dinámica, heap, asignación dinámica, reserva
**Para recordar** Comprueba la reserva antes de usarla. Identifica quién debe liberar el bloque y qué referencias dejarán de ser válidas.
**Ver también** `memoria-dinamica/malloc`, `memoria-dinamica/propiedad`

#### Reservar una cantidad elegida al ejecutar

**Clave** `reservar-segun-tamano`
**Perfil** `c17-hosted`
**Objetivo** Se guardan tres valores en el bloque reservado.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

static int mostrar(size_t cantidad) {
    int *datos = calloc(cantidad, sizeof *datos);
    if (!datos) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    datos[cantidad - 1] = 12;
    printf("Último: %d\n", datos[cantidad - 1]);
    free(datos);
    return 0;
}

int main(void) {
    return mostrar(3);
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Último: 12\n","stderr":"","status":0}

### Almacenamiento automático, estático y asignado

**Clave** `almacenamiento`

**Definición** La duración automática suele corresponder al bloque que declara una variable. La estática abarca todo el programa. La asignada empieza al reservar el objeto y termina al liberarlo.
**Búsqueda** almacenamiento automático, estático, asignado, duración, vida del objeto
**Para recordar** Una variable local puede guardar el puntero a un bloque que sigue vivo tras salir de la función. Pasar ese puntero transfiere o presta el acceso según el contrato.
**Ver también** `variables-constantes/duracion`, `punteros/retorno-puntero`

#### Observar las tres duraciones

**Clave** `contrastar-duraciones`
**Perfil** `c17-hosted`
**Objetivo** La variable local se reinicia mientras el contador y el bloque conservan su valor.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

static void actualizar(int *asignado) {
    int automatico = 1;
    static int acumulado;
    printf("%d %d %d\n", automatico, ++acumulado, ++*asignado);
}

int main(void) {
    int *asignado = malloc(sizeof *asignado);
    if (!asignado) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    *asignado = 5;
    actualizar(asignado);
    actualizar(asignado);
    free(asignado);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1 6\n1 2 7\n","stderr":"","status":0}

### `malloc`

**Clave** `malloc`

**Definición** `malloc(bytes)` devuelve un puntero al espacio reservado o `NULL` si falla. El contenido inicial es indeterminado.
**Búsqueda** malloc, reservar memoria, stdlib.h, inicialización
**Para recordar** Expresa el tamaño con `sizeof *puntero`, escribe los miembros o elementos antes de leerlos y libera cuando termine su uso.
**Ver también** `memoria-dinamica/free`, `memoria-dinamica/fallo-reserva`

#### Inicializar un registro reservado

**Clave** `reservar-registro`
**Perfil** `c17-hosted`
**Objetivo** Asigna el registro completo antes de consultarlo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

struct Producto { int id; int unidades; };

int main(void) {
    struct Producto *producto = malloc(sizeof *producto);
    if (producto == NULL) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    *producto = (struct Producto){102, 7};
    printf("%d %d\n", producto->id, producto->unidades);
    free(producto);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"102 7\n","stderr":"","status":0}

### `calloc`

**Clave** `calloc`

**Definición** `calloc(cantidad, tamaño)` reserva espacio para los elementos y establece todos sus bits a cero. El puntero nulo indica un fallo de la reserva.
**Búsqueda** calloc, inicialización a cero, bits a cero, contadores
**Para recordar** Ese patrón de bits representa cero para los enteros. Las representaciones de punteros y números en coma flotante merecen su propia inicialización de tipo.
**Ver también** `memoria-dinamica/malloc`, `memoria-dinamica/fallo-reserva`

#### Crear tres contadores desde cero

**Clave** `contar-por-categoria`
**Perfil** `c17-hosted`
**Objetivo** Dos incrementos en la misma posición dejan los otros contadores en cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    unsigned int *conteos = calloc(3, sizeof *conteos);
    if (conteos == NULL) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    ++conteos[1];
    ++conteos[1];
    printf("%u %u %u\n", conteos[0], conteos[1], conteos[2]);
    free(conteos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 2 0\n","stderr":"","status":0}

### `realloc`

**Clave** `realloc`

**Definición** `realloc` cambia el tamaño del objeto reservado y puede moverlo. Si falla con un tamaño positivo, el bloque anterior sigue válido.
**Búsqueda** realloc, redimensionar, crecer, puntero temporal, asignación fallida
**Para recordar** Guarda el retorno en un puntero temporal. Tras el éxito usa el nuevo puntero, aunque la dirección coincida, e inicializa los elementos añadidos. Libera explícitamente para reducir a cero.
**Ver también** `memoria-dinamica/fallo-reserva`, `memoria-dinamica/propiedad`

#### Ampliar un bloque y conservarlo ante un fallo

**Clave** `crecer-con-puntero-temporal`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta con el argumento fallo para probar la recuperación sin agotar la memoria.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void *rechazar(void *anterior, size_t bytes) {
    (void)anterior;
    (void)bytes;
    return NULL;
}

static int ampliar(int **datos, size_t capacidad, void *(*reserva)(void *, size_t)) {
    if (!capacidad || capacidad > SIZE_MAX / sizeof **datos) {
        return 0;
    }
    int *nuevo = reserva(*datos, capacidad * sizeof **datos);
    if (!nuevo) {
        return 0;
    }
    *datos = nuevo;
    return 1;
}

int main(int argc, char **argv) {
    int *datos = malloc(sizeof *datos);
    if (!datos) {
        fputs("Reserva inicial fallida\n", stderr);
        return 1;
    }
    datos[0] = 7;
    void *(*reserva)(void *, size_t) = argc == 2 && strcmp(argv[1], "fallo") == 0 ? rechazar : realloc;
    if (!ampliar(&datos, 2, reserva)) {
        fprintf(stderr, "Se conserva %d\n", datos[0]);
        free(datos);
        return 1;
    }
    datos[1] = 12;
    printf("%d %d\n", datos[0], datos[1]);
    free(datos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 12\n","stderr":"","status":0}

### `free`

**Clave** `free`

**Definición** `free` termina la vida de un bloque reservado al recibir el puntero original. Llamarla con `NULL` es válido.
**Búsqueda** free, liberar memoria, liberar NULL, limpieza
**Para recordar** Al vaciar un propietario reutilizable puedes dejar su puntero en `NULL`. Las copias de la dirección requieren su propio control de vida.
**Ver también** `memoria-dinamica/propiedad`, `memoria-dinamica/errores-memoria`

#### Vaciar dos veces un propietario

**Clave** `vaciar-propietario`
**Perfil** `c17-hosted`
**Objetivo** La segunda llamada recibe el puntero nulo que dejó la primera.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

static void vaciar(int **datos) {
    free(*datos);
    *datos = NULL;
}

int main(void) {
    int *datos = malloc(sizeof *datos);
    if (!datos) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    vaciar(&datos);
    vaciar(&datos);
    puts(datos == NULL ? "vacío" : "ocupado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"vacío\n","stderr":"","status":0}

### Propiedad y responsabilidad de liberar

**Clave** `propiedad`

**Definición** La propiedad es un contrato del programa que asigna a una parte del código la obligación de liberar un bloque. Un préstamo permite acceder al objeto mientras vive.
**Búsqueda** propiedad, dueño, préstamo, transferencia, ownership
**Para recordar** Declara en la interfaz si el retorno entrega la propiedad. Un puntero prestado debe dejar de usarse antes de que su dueño libere o redimensione el bloque.
**Ver también** `punteros/retorno-puntero`, `memoria-dinamica/free`

#### Recibir, prestar y liberar un entero

**Clave** `transferir-propiedad`
**Perfil** `c17-hosted`
**Objetivo** crear devuelve la propiedad a main y mostrar recibe un préstamo de solo lectura.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

static int *crear(int valor) {
    int *dato = malloc(sizeof *dato);
    if (dato) {
        *dato = valor;
    }
    return dato;
}

static void mostrar(const int *prestado) {
    printf("Valor: %d\n", *prestado);
}

int main(void) {
    int *dueno = crear(101);
    if (!dueno) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    mostrar(dueno);
    free(dueno);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Valor: 101\n","stderr":"","status":0}

### Fallos de reserva y cálculo de tamaño

**Clave** `fallo-reserva`

**Definición** Multiplicar elementos por tamaño puede desbordar `size_t` antes de reservar. Un bloque demasiado pequeño deja el recorrido fuera de sus límites.
**Búsqueda** SIZE_MAX, desbordamiento de tamaño, overflow, fallo de malloc, tamaño de reserva
**Para recordar** Comprueba `cantidad <= SIZE_MAX / tamaño` con tamaño positivo y valida después el retorno de la reserva.
**Ver también** `memoria-dinamica/malloc`, `memoria-dinamica/realloc`

#### Detectar un tamaño excesivo antes de reservar

**Clave** `rechazar-desbordamiento`
**Perfil** `c17-hosted`
**Objetivo** La segunda llamada usa un tamaño que desbordaría sin el control.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdint.h>
#include <stdio.h>

static int bytes_necesarios(size_t cantidad, size_t tamano, size_t *bytes) {
    if (!tamano || cantidad > SIZE_MAX / tamano) {
        return 0;
    }
    *bytes = cantidad * tamano;
    return 1;
}

int main(void) {
    size_t bytes;
    if (bytes_necesarios(3, 2, &bytes)) {
        printf("Válido: %zu\n", bytes);
    }
    if (!bytes_necesarios(SIZE_MAX, 2, &bytes)) {
        puts("Tamaño rechazado");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Válido: 6\nTamaño rechazado\n","stderr":"","status":0}

### Arrays y cadenas dinámicos

**Clave** `arrays-dinamicos`

**Definición** Un bloque puede alojar un array cuyo tamaño se decide durante la ejecución. Para copiar una cadena reserva también el byte nulo final.
**Búsqueda** array dinámico, cadena dinámica, malloc, duplicar cadena
**Para recordar** Mantén la longitud y la capacidad separadas. Si copias una cadena C completa con `memcpy`, incluye su terminador.
**Ver también** `cadenas/terminador-capacidad`, `cadenas/memcpy`

#### Copiar el texto de un argumento

**Clave** `copiar-texto-dinamico`
**Perfil** `c17-hosted`
**Objetivo** La copia mantiene los espacios y funciona con un argumento vacío.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["dos cajas"]

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char **argv) {
    if (argc != 2) {
        fputs("Falta un texto\n", stderr);
        return 1;
    }
    size_t bytes = strlen(argv[1]) + 1;
    char *copia = malloc(bytes);
    if (!copia) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    memcpy(copia, argv[1], bytes);
    printf("[%s] %zu bytes\n", copia, bytes);
    free(copia);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa 'dos cajas'
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"[dos cajas] 10 bytes\n","stderr":"","status":0}

### Matrices dinámicas

**Clave** `matrices-dinamicas`

**Definición** Un bloque contiguo puede representar filas y columnas con el índice `fila * columnas + columna`. Su capacidad total depende de ambos tamaños.
**Búsqueda** matriz dinámica, almacenamiento contiguo, row major, filas, columnas
**Para recordar** Valida el producto antes de usarlo para reservar. Comprueba ambos índices antes de acceder y libera el bloque una vez.
**Ver también** `arrays/multidimensionales`, `memoria-dinamica/fallo-reserva`

#### Recorrer una matriz contigua por filas

**Clave** `sumar-matriz-contigua`
**Perfil** `c17-hosted`
**Objetivo** La memoria contiene primero las tres celdas de la primera fila y luego las de la segunda.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static int mostrar(size_t filas, size_t columnas) {
    if (!columnas || !filas || filas > SIZE_MAX / sizeof(int) / columnas) {
        fputs("Dimensiones inválidas\n", stderr);
        return 1;
    }
    size_t cantidad = filas * columnas;
    int *datos = calloc(cantidad, sizeof *datos);
    if (!datos) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    for (size_t i = 0; i < cantidad; ++i) {
        datos[i] = (int)(i % 10) + 1;
    }
    for (size_t fila = 0; fila < filas; ++fila) {
        unsigned long long suma = 0;
        for (size_t columna = 0; columna < columnas; ++columna) {
            suma += (unsigned int)datos[fila * columnas + columna];
        }
        printf("Fila %zu: %llu\n", fila, suma);
    }
    free(datos);
    return 0;
}

int main(void) {
    return mostrar(2, 3);
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Fila 0: 6\nFila 1: 15\n","stderr":"","status":0}

### Fugas, doble liberación y punteros colgantes

**Clave** `errores-memoria`

**Definición** Una fuga deja memoria reservada sin posibilidad de liberarla. Una segunda liberación del mismo bloque o usarlo tras liberarlo produce comportamiento indefinido.
**Búsqueda** fuga de memoria, double free, use-after-free, puntero colgante, ASan
**Para recordar** Organiza una sola ruta de limpieza y comprueba el ejemplo con sanitizadores cuando el compilador los ofrezca.
**Ver también** `memoria-dinamica/free`, `punteros/validez-puntero`

#### Liberar el bloque también cuando se rechaza un valor

**Clave** `limpiar-tras-validar`
**Perfil** `c17-hosted`
**Objetivo** Prueba el argumento error para activar la ruta de limpieza tras el rechazo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int procesar(int valor) {
    int *dato = malloc(sizeof *dato);
    if (!dato) {
        fputs("Reserva fallida\n", stderr);
        return 1;
    }
    int estado = 0;
    if (valor < 0) {
        fputs("Valor inválido\n", stderr);
        estado = 1;
    } else {
        *dato = valor;
        printf("%d\n", *dato);
    }
    free(dato);
    return estado;
}

int main(int argc, char **argv) {
    return procesar(argc == 2 && strcmp(argv[1], "error") == 0 ? -1 : 12);
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

## Archivos

**Clave** `archivos`

### Definición

**Clave** `definicion`

**Definición** Un archivo permite guardar datos fuera de la memoria del programa. La biblioteca de C ofrece flujos para leerlos o escribirlos.
**Búsqueda** archivos, ficheros, persistencia, lectura, escritura
**Para recordar** Abre el archivo en el modo adecuado, procesa los datos mientras la lectura tenga éxito y comprueba el cierre.
**Ver también** `archivos/fopen`, `archivos/estado-flujo`

#### Contar los saltos de línea de un archivo

**Clave** `contar-lineas-de-archivo`
**Perfil** `c17-hosted`
**Objetivo** El archivo de palabras tiene dos líneas acabadas en LF.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/palabras.txt"]

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = fopen("datos/palabras.txt", "r");
    if (!archivo) {
        fputs("No se pudo abrir palabras.txt\n", stderr);
        return 1;
    }
    size_t saltos = 0;
    int byte;
    while ((byte = fgetc(archivo)) != EOF) {
        saltos += byte == '\n';
    }
    int correcto = !ferror(archivo);
    if (fclose(archivo) != 0 || !correcto) {
        fputs("Lectura o cierre fallido\n", stderr);
        return 1;
    }
    printf("Saltos: %zu\n", saltos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Saltos: 2\n","stderr":"","status":0}

### `FILE *`

**Clave** `file`

**Definición** `FILE *` identifica un flujo administrado por `<stdio.h>` con su posición e indicadores de error y fin.
**Búsqueda** FILE *, stdio.h, flujo de archivo, stream
**Para recordar** Pasa el puntero a funciones que trabajan sobre el mismo flujo. Después de cerrarlo, deja de usarlo.
**Ver también** `archivos/fopen`, `archivos/fclose`

#### Pasar un flujo abierto a una función

**Clave** `leer-con-flujo`
**Perfil** `c17-hosted`
**Objetivo** La función toma prestado el flujo y main lo cierra.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/inventario.txt"]

```c
#include <stdio.h>

static int mostrar_primera(FILE *archivo) {
    char linea[64];
    return fgets(linea, sizeof linea, archivo) != NULL && fputs(linea, stdout) != EOF;
}

int main(void) {
    FILE *archivo = fopen("datos/inventario.txt", "r");
    if (!archivo) {
        fputs("Inventario inaccesible\n", stderr);
        return 1;
    }
    int correcto = mostrar_primera(archivo);
    if (fclose(archivo) != 0 || !correcto) {
        fputs("Lectura o cierre fallido\n", stderr);
        return 1;
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"103;Lapiz;12;500\n","stderr":"","status":0}

### `fopen` y modos

**Clave** `fopen`

**Definición** `fopen` devuelve el flujo abierto o `NULL`. `r` abre para lectura, `w` crea o trunca, `a` agrega, `+` habilita actualización y `b` pide modo binario.
**Búsqueda** fopen, modos de archivo, r, w, a, rb, wx, creación exclusiva
**Para recordar** Desde C11, el sufijo `x` sobre un modo de escritura pide creación exclusiva. Para conservar un archivo existente evita abrirlo con `w`.
**Ver también** `archivos/definicion`, `archivos/serializacion`

#### Crear un archivo exclusivamente

**Clave** `crear-sin-sobrescribir`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta dos veces en la misma carpeta para comprobar que la segunda conserva el archivo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos esperados** {"nuevo.txt":"inventario\n"}

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = fopen("nuevo.txt", "wx");
    if (!archivo) {
        fputs("No se pudo crear nuevo.txt\n", stderr);
        return 1;
    }
    int correcto = fputs("inventario\n", archivo) != EOF;
    if (fclose(archivo) != 0 || !correcto) {
        fputs("Escritura o cierre fallido\n", stderr);
        return 1;
    }
    puts("Archivo creado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Archivo creado\n","stderr":"","status":0}

### `fclose`

**Clave** `fclose`

**Definición** `fclose` vacía los datos pendientes de escritura y cierra el flujo. Devuelve cero si tiene éxito y `EOF` si detecta un error.
**Búsqueda** fclose, cerrar archivo, escritura diferida, error de cierre
**Para recordar** Comprueba el cierre incluso después de una escritura exitosa. La llamada termina el uso del flujo, también si informa un error.
**Ver también** `archivos/fflush`, `archivos/file`

#### Confirmar escritura y cierre

**Clave** `comprobar-cierre`
**Perfil** `c17-hosted`
**Objetivo** El archivo contiene un registro y el mensaje aparece después de comprobar ambos retornos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos esperados** {"registro.txt":"ID 102\n"}

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = fopen("registro.txt", "wx");
    if (!archivo) {
        fputs("Registro inaccesible\n", stderr);
        return 1;
    }
    int escrito = fprintf(archivo, "ID %d\n", 102);
    int cerrado = fclose(archivo);
    if (escrito < 0 || cerrado != 0) {
        fputs("Registro incompleto\n", stderr);
        return 1;
    }
    puts("Registro cerrado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Registro cerrado\n","stderr":"","status":0}

### `fgetc` y `fputc`

**Clave** `fgetc-fputc`

**Definición** `fgetc` entrega el siguiente carácter como `unsigned char` convertido a `int` o devuelve `EOF`. `fputc` escribe el carácter o devuelve `EOF` si falla.
**Búsqueda** fgetc, fputc, copiar archivo, carácter, EOF
**Para recordar** Conserva el retorno de `fgetc` en un `int` y distingue fin de archivo de error con `ferror`.
**Ver también** `entrada-estandar/stdin-eof`, `archivos/estado-flujo`

#### Copiar caracteres sin perder EOF

**Clave** `copiar-caracteres`
**Perfil** `c17-hosted`
**Objetivo** El resultado es un archivo idéntico al de entrada.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/palabras.txt"]
**Archivos esperados** {"copia.txt":"c memoria c\narray memoria\n"}

```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("datos/palabras.txt", "rb");
    if (!entrada) {
        fputs("Entrada inaccesible\n", stderr);
        return 1;
    }
    FILE *salida = fopen("copia.txt", "wbx");
    int correcto = salida != NULL;
    if (salida) {
        int c;
        while ((c = fgetc(entrada)) != EOF) {
            if (fputc(c, salida) == EOF) {
                correcto = 0;
                break;
            }
        }
        correcto = correcto && !ferror(entrada);
        if (fclose(salida) != 0) correcto = 0;
    }
    if (fclose(entrada) != 0 || !correcto) {
        fputs("Copia incompleta\n", stderr);
        return 1;
    }
    puts("Copia completa");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Copia completa\n","stderr":"","status":0}

### `fgets` y `fputs` en archivos

**Clave** `texto-lineas`

**Definición** `fgets` lee un fragmento terminado en nulo y puede incluir el salto de línea. `fputs` envía la cadena sin añadir un salto extra.
**Búsqueda** fgets archivo, fputs archivo, copiar líneas, texto, buffer
**Para recordar** Si la línea supera el buffer, sigue leyendo el fragmento siguiente o detecta el truncamiento cuando tu formato exija una línea completa.
**Ver también** `entrada-estandar/fgets`, `entrada-estandar/entrada-truncada`

#### Copiar texto en fragmentos pequeños

**Clave** `copiar-fragmentos-de-texto`
**Perfil** `c17-hosted`
**Objetivo** Un buffer de ocho bytes divide las líneas y conserva su contenido al reunir los fragmentos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/palabras.txt"]

```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("datos/palabras.txt", "r");
    if (!entrada) {
        fputs("Entrada inaccesible\n", stderr);
        return 1;
    }
    char fragmento[8];
    int correcto = 1;
    while (fgets(fragmento, sizeof fragmento, entrada)) {
        if (fputs(fragmento, stdout) == EOF) {
            correcto = 0;
            break;
        }
    }
    correcto = correcto && !ferror(entrada);
    if (fclose(entrada) != 0 || !correcto) {
        fputs("Lectura o escritura fallida\n", stderr);
        return 1;
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"c memoria c\narray memoria\n","stderr":"","status":0}

### `fprintf` y `fscanf`

**Clave** `archivo-formato`

**Definición** `fprintf` escribe texto con formato en un flujo. `fscanf` convierte datos del flujo y devuelve la cantidad de asignaciones realizadas o `EOF` ante un fallo de entrada temprano.
**Búsqueda** fprintf archivo, fscanf, archivo con formato, número de asignaciones
**Para recordar** Limita la anchura de los campos de texto y comprueba todas las conversiones. Para enteros de entrada arbitraria conviene una cadena acotada y `strtol` con validación.
**Ver también** `entrada-estandar/validacion`, `archivos/posicionamiento`

#### Escribir y leer un registro en un flujo temporal

**Clave** `leer-registro-de-texto`
**Perfil** `c17-hosted`
**Objetivo** La lectura usa límites coherentes con cada buffer.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = tmpfile();
    if (!archivo) {
        fputs("Temporal inaccesible\n", stderr);
        return 1;
    }
    char nombre[16];
    char unidades[6];
    int correcto = fprintf(archivo, "%s %d\n", "Regla", 7) >= 0
        && fseek(archivo, 0, SEEK_SET) == 0
        && fscanf(archivo, "%15s %5[0-9]", nombre, unidades) == 2;
    if (fclose(archivo) != 0 || !correcto) {
        fputs("Registro inválido\n", stderr);
        return 1;
    }
    printf("%s %s\n", nombre, unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Regla 7\n","stderr":"","status":0}

### `fread` y `fwrite`

**Clave** `fread-fwrite`

**Definición** `fread` y `fwrite` transfieren grupos de bytes y devuelven cuántos elementos completos procesaron.
**Búsqueda** fread, fwrite, lectura binaria, escritura binaria, lectura corta
**Para recordar** Usa elementos de un byte cuando quieras contar bytes. Una lectura corta requiere tratar el fin o error antes de interpretar los datos.
**Ver también** `archivos/estado-flujo`, `archivos/serializacion`

#### Copiar un registro binario de cuatro bytes

**Clave** `copiar-medidas`
**Perfil** `c17-hosted`
**Objetivo** Se acepta el archivo de cuatro bytes exactos. Un archivo corto jamás abre el destino.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/medidas.bin"]
**Archivos esperados** {"copia.bin":[0,15,1,44]}

```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("datos/medidas.bin", "rb");
    if (!entrada) {
        fputs("Medidas inaccesibles\n", stderr);
        return 1;
    }
    unsigned char bytes[4];
    size_t leidos = fread(bytes, 1, sizeof bytes, entrada);
    int correcto = leidos == sizeof bytes && fgetc(entrada) == EOF && !ferror(entrada);
    if (fclose(entrada) != 0 || !correcto) {
        fputs("Se requieren cuatro bytes\n", stderr);
        return 1;
    }
    FILE *salida = fopen("copia.bin", "wbx");
    if (!salida) {
        fputs("Destino inaccesible\n", stderr);
        return 1;
    }
    size_t escritos = fwrite(bytes, 1, leidos, salida);
    if (fclose(salida) != 0 || escritos != leidos) {
        fputs("Copia binaria incompleta\n", stderr);
        return 1;
    }
    printf("Copiados: %zu\n", escritos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Copiados: 4\n","stderr":"","status":0}

### `feof`, `ferror`, `clearerr`

**Clave** `estado-flujo`

**Definición** `feof` y `ferror` consultan indicadores del flujo tras una operación. `clearerr` borra ambos indicadores.
**Búsqueda** feof, ferror, clearerr, indicador de error, fin de archivo
**Para recordar** Prueba el retorno de la lectura primero. Borrar los indicadores mantiene la posición y la siguiente lectura puede volver a marcar el fin.
**Ver también** `archivos/fgetc-fputc`, `entrada-estandar/validacion`

#### Observar EOF y limpiar los indicadores

**Clave** `consultar-indicadores-de-flujo`
**Perfil** `c17-hosted`
**Objetivo** Lee un archivo temporal vacío y observa cuándo se enciende EOF.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = tmpfile();
    if (!archivo) {
        fputs("Temporal inaccesible\n", stderr);
        return 1;
    }
    int lectura = fgetc(archivo);
    int fin = feof(archivo) != 0;
    int error = ferror(archivo) != 0;
    clearerr(archivo);
    int limpio = !feof(archivo) && !ferror(archivo);
    if (fclose(archivo) != 0 || lectura != EOF || error) {
        fputs("Lectura o cierre fallido\n", stderr);
        return 1;
    }
    printf("EOF=%d error=%d limpio=%d\n", fin, error, limpio);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"EOF=1 error=0 limpio=1\n","stderr":"","status":0}

### `fseek`, `ftell`, `rewind`

**Clave** `posicionamiento`

**Definición** `fseek` cambia la posición, `ftell` la consulta y `rewind` vuelve al inicio y borra el indicador de error.
**Búsqueda** fseek, ftell, rewind, SEEK_SET, posición de archivo
**Para recordar** En texto usa desplazamiento cero o la posición devuelta por `ftell` con `SEEK_SET`. Para saltos de bytes explícitos abre un flujo binario.
**Ver también** `archivos/fopen`, `archivos/estado-flujo`

#### Saltar al tercer byte y volver al inicio

**Clave** `mover-posicion-binaria`
**Perfil** `c17-hosted`
**Objetivo** Comprueba la posición del flujo antes y después de volver al comienzo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/medidas.bin"]

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = fopen("datos/medidas.bin", "rb");
    if (!archivo) {
        fputs("Medidas inaccesibles\n", stderr);
        return 1;
    }
    int tercero = fseek(archivo, 2, SEEK_SET) == 0 ? fgetc(archivo) : EOF;
    long posicion = ftell(archivo);
    rewind(archivo);
    long inicio = ftell(archivo);
    int primero = fgetc(archivo);
    if (fclose(archivo) != 0 || tercero == EOF || primero == EOF || posicion < 0 || inicio != 0) {
        fputs("Posición o lectura inválida\n", stderr);
        return 1;
    }
    printf("Tercero: %d, posición: %ld, primero: %d\n", tercero, posicion, primero);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tercero: 1, posición: 3, primero: 0\n","stderr":"","status":0}

### `fflush`

**Clave** `fflush`

**Definición** `fflush` entrega al entorno los datos pendientes de un flujo de salida. Su retorno permite detectar un error antes de cerrar.
**Búsqueda** fflush, buffer de salida, vaciar buffer, sincronización
**Para recordar** Distingue vaciar el buffer de C de sincronizar un disco. En C17 usa `fflush` para flujos de salida o de actualización cuya última operación fue de salida.
**Ver también** `archivos/fclose`, `salida-estandar/flujos-salida`

#### Vaciar el buffer tras escribir una línea

**Clave** `vaciar-buffer`
**Perfil** `c17-hosted`
**Objetivo** Se comprueban escritura, vaciado y cierre.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos esperados** {"avance.txt":"listo\n"}

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = fopen("avance.txt", "wx");
    if (!archivo) {
        fputs("Avance inaccesible\n", stderr);
        return 1;
    }
    int escrito = fputs("listo\n", archivo);
    int vaciado = fflush(archivo);
    int cerrado = fclose(archivo);
    if (escrito == EOF || vaciado != 0 || cerrado != 0) {
        fputs("Avance incompleto\n", stderr);
        return 1;
    }
    puts("Buffer vaciado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Buffer vaciado\n","stderr":"","status":0}

### `remove` y `rename`

**Clave** `remove-rename`

**Definición** `remove` elimina un nombre de archivo y `rename` cambia el nombre. C17 deja detalles de archivos abiertos y destinos existentes a la implementación.
**Búsqueda** remove, rename, borrar archivo, renombrar, mover archivo
**Para recordar** Trabaja en una carpeta de prueba y comprueba los retornos. Cierra el flujo antes de cambiar el nombre.
**Ver también** `archivos/fclose`, `biblioteca-estandar/errno-perror`

#### Renombrar y eliminar un archivo de prueba

**Clave** `renombrar-y-limpiar`
**Perfil** `c17-hosted`
**Objetivo** En POSIX, reserva ambos nombres con modo exclusivo antes de renombrar. Un nombre ocupado se conserva.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos esperados** {"c-temporal.txt":null,"c-renombrado.txt":null}

```c
#include <stdio.h>

int main(void) {
    FILE *archivo = fopen("c-temporal.txt", "wx");
    if (!archivo) {
        fputs("Temporal inaccesible\n", stderr);
        return 1;
    }
    int cerrado = fclose(archivo);
    if (cerrado != 0) {
        fputs("Cierre fallido\n", stderr);
        return 1;
    }
    FILE *destino = fopen("c-renombrado.txt", "wx");
    if (!destino) {
        if (remove("c-temporal.txt") != 0) {
            fputs("Limpieza fallida\n", stderr);
            return 1;
        }
        fputs("Destino inaccesible\n", stderr);
        return 1;
    }
    if (fclose(destino) != 0 || rename("c-temporal.txt", "c-renombrado.txt") != 0) {
        fputs("Cambio de nombre fallido\n", stderr);
        return 1;
    }
    if (remove("c-renombrado.txt") != 0) {
        fputs("Limpieza fallida\n", stderr);
        return 1;
    }
    puts("Temporal eliminado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Temporal eliminado\n","stderr":"","status":0}

### Texto, binario y serialización portable

**Clave** `serializacion`

**Definición** Un formato portable define el orden de los bytes, el ancho de cada dato y cómo reconocer registros incompletos. El formato de texto define una codificación y delimitadores.
**Búsqueda** serialización portable, endian, big endian, binario, formato de archivo
**Para recordar** Codifica campo por campo. Un volcado de una estructura puede incluir padding y el orden de bytes de la máquina.
**Ver también** `archivos/fread-fwrite`, `tipos-agregados/alineacion-padding`

#### Escribir dos enteros como bytes big endian

**Clave** `codificar-dos-medidas`
**Perfil** `c17-hosted`
**Objetivo** La salida guarda primero el byte alto de cada entero de 16 bits.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos esperados** {"medidas-codificadas.bin":[0,15,1,44]}

```c
#include <limits.h>
#include <stdio.h>

_Static_assert(CHAR_BIT == 8, "La receta requiere octetos");

static void codificar(unsigned int valor, unsigned char bytes[2]) {
    bytes[0] = (unsigned char)(valor / 256u);
    bytes[1] = (unsigned char)(valor % 256u);
}

int main(void) {
    unsigned char bytes[4];
    codificar(15, bytes);
    codificar(300, bytes + 2);
    FILE *archivo = fopen("medidas-codificadas.bin", "wbx");
    if (!archivo) {
        fputs("Salida inaccesible\n", stderr);
        return 1;
    }
    size_t escritos = fwrite(bytes, 1, sizeof bytes, archivo);
    if (fclose(archivo) != 0 || escritos != sizeof bytes) {
        fputs("Salida binaria incompleta\n", stderr);
        return 1;
    }
    printf("Medidas: %zu\n", escritos / 2);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Medidas: 2\n","stderr":"","status":0}

## Biblioteca estándar

**Clave** `biblioteca-estandar`

### Definición

**Clave** `definicion`

**Definición** La biblioteca estándar de C ofrece interfaces para entrada y salida, memoria, cadenas, matemáticas y otras operaciones comunes.
**Búsqueda** biblioteca estándar, libc, cabeceras, funciones estándar
**Para recordar** Incluye la cabecera que declara cada interfaz y consulta el contrato de sus argumentos, retorno y errores.
**Ver también** `introduccion/cabeceras-biblioteca`, `biblioteca-estandar/indice-cabeceras`

#### Combinar cadenas y salida de texto

**Clave** `combinar-cabeceras`
**Perfil** `c17-hosted`
**Objetivo** Usa strlen de string.h y printf de stdio.h.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char nombre[] = "Regla";
    printf("%s: %zu bytes\n", nombre, strlen(nombre));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Regla: 5 bytes\n","stderr":"","status":0}

### `<math.h>` y `sqrt`, `pow`, `floor`, `ceil`

**Clave** `math`

**Definición** `<math.h>` declara funciones matemáticas. `sqrt` calcula la raíz, `pow` eleva a una potencia, `floor` redondea hacia abajo y `ceil` hacia arriba.
**Búsqueda** math.h, sqrt, pow, floor, ceil, -lm, raíz, redondeo
**Para recordar** Comprueba el dominio de tus entradas. En compiladores y sistemas que separan la biblioteca matemática, enlaza con `-lm` después de la fuente.
**Ver también** `biblioteca-estandar/valor-absoluto`, `biblioteca-estandar/errno-perror`

#### Calcular raíces, potencias y dos redondeos

**Clave** `calcular-y-redondear`
**Perfil** `c17-hosted`
**Objetivo** Compara floor y ceil para un valor negativo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Bibliotecas** ["m"]

```c
#include <math.h>
#include <stdio.h>

int main(void) {
    volatile double valor = 9.0;
    volatile double negativo = -2.25;
    printf("Raíz: %.0f, cuadrado: %.0f\n", sqrt(valor), pow(valor, 2.0));
    printf("Piso: %.0f, techo: %.0f\n", floor(negativo), ceil(negativo));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -lm -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Raíz: 3, cuadrado: 81\nPiso: -3, techo: -2\n","stderr":"","status":0}

### `abs`, `labs`, `fabs`

**Clave** `valor-absoluto`

**Definición** `abs` y `labs` operan sobre `int` y `long` en `<stdlib.h>`. Para `double` usa `fabs` de `<math.h>`.
**Búsqueda** abs, labs, fabs, valor absoluto, INT_MIN, LONG_MIN
**Para recordar** Para enteros, comprueba que el valor positivo sea representable. En plataformas con rango asimétrico, el mínimo del tipo no cumple esa condición.
**Ver también** `tipos-datos/limites`, `biblioteca-estandar/math`

#### Elegir un valor absoluto por tipo

**Clave** `comparar-valores-absolutos`
**Perfil** `c17-hosted`
**Objetivo** Usa un entero corto, un entero largo y un número real.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Bibliotecas** ["m"]

```c
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    printf("%d %ld %.2f\n", abs(-7), labs(-25L), fabs(-2.5));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -lm -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 25 2.50\n","stderr":"","status":0}

### `rand` y `srand`

**Clave** `rand-srand`

**Definición** `rand` devuelve un entero seudoaleatorio entre cero y `RAND_MAX`. Volver a inicializar `srand` con la misma semilla reproduce la secuencia de esa implementación.
**Búsqueda** rand, srand, semilla, RAND_MAX, seudoaleatorio
**Para recordar** Comprueba propiedades de la secuencia, como el rango. Para seguridad criptográfica elige un generador diseñado para ello.
**Ver también** `biblioteca-estandar/time`, `biblioteca-estandar/indice-cabeceras`

#### Verificar rango y repetición con la misma semilla

**Clave** `comprobar-semilla-y-rango`
**Perfil** `c17-hosted`
**Objetivo** El resultado comprueba propiedades y evita fijar un valor concreto de libc.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    srand(7u);
    int primero = rand();
    srand(7u);
    int repetido = rand();
    int valido = primero >= 0 && primero <= RAND_MAX && primero == repetido;
    puts(valido ? "Rango y semilla verificados" : "Comprobación fallida");
    return !valido;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Rango y semilla verificados\n","stderr":"","status":0}

### `<time.h>`

**Clave** `time`

**Definición** `<time.h>` incluye `time` para la hora de calendario, `difftime` para la diferencia en segundos y `clock` para el tiempo de procesador consumido.
**Búsqueda** time.h, time, time_t, difftime, clock, segundos
**Para recordar** Usa `difftime(fin, inicio)` con valores de calendario válidos. Comprueba el retorno de cada función que pueda indicar indisponibilidad.
**Ver también** `biblioteca-estandar/indice-cabeceras`

#### Calcular un intervalo de calendario

**Clave** `medir-intervalo`
**Perfil** `c17-hosted`
**Objetivo** En POSIX, time_t representa segundos desde la época. El resultado usa dos instantes fijos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <time.h>

int main(void) {
    time_t inicio = 15;
    time_t fin = 75;
    printf("Intervalo: %.0f s\n", difftime(fin, inicio));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Intervalo: 60 s\n","stderr":"","status":0}

### `errno` y `perror`

**Clave** `errno-perror`

**Definición** `errno` conserva un código de error para operaciones que documentan su uso. `perror` escribe en `stderr` una descripción dependiente del entorno.
**Búsqueda** errno, perror, ERANGE, strerror, error de biblioteca
**Para recordar** Comprueba primero el resultado de la función. Antes de una conversión con `strtol` inicializa `errno` a cero y valida el puntero final.
**Ver también** `entrada-estandar/strtol-strtoul`, `archivos/estado-flujo`

#### Detectar una conversión fuera de rango

**Clave** `detectar-entero-fuera-de-rango`
**Perfil** `c17-hosted`
**Objetivo** Añade un cero a LONG_MAX. Con el argumento detalle también se imprime la descripción del sistema en stderr.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <errno.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char **argv) {
    char texto[sizeof(long) * CHAR_BIT + 3];
    int escritos = snprintf(texto, sizeof texto, "%ld0", LONG_MAX);
    if (escritos < 0 || (size_t)escritos >= sizeof texto) {
        fputs("Texto fuera del buffer\n", stderr);
        return 1;
    }
    errno = 0;
    char *fin;
    long valor = strtol(texto, &fin, 10);
    if (valor != LONG_MAX || fin == texto || *fin != '\0' || errno != ERANGE) {
        fputs("Conversión inesperada\n", stderr);
        return 1;
    }
    if (argc == 2 && strcmp(argv[1], "detalle") == 0) {
        perror("strtol");
    }
    puts("ERANGE confirmado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ERANGE confirmado\n","stderr":"","status":0}

### `assert`

**Clave** `assert`

**Definición** `assert` comprueba una condición durante el desarrollo. Si está activa y falla, escribe un diagnóstico y llama a `abort`.
**Búsqueda** assert, assert.h, NDEBUG, aserción, precondición
**Para recordar** Una compilación con `NDEBUG` elimina la comprobación. Mantén los efectos del programa y la validación de entrada fuera de la aserción.
**Ver también** `entrada-estandar/validacion`, `biblioteca-estandar/exit`

#### Comprobar una condición interna

**Clave** `comprobar-invariante`
**Perfil** `c17-hosted`
**Objetivo** La escritura de datos y su validación se conservan aunque se compile con NDEBUG.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <assert.h>
#include <stdio.h>

int main(void) {
    int existencias = 7;
    if (existencias < 0) {
        fputs("Existencias inválidas\n", stderr);
        return 1;
    }
    int nueva_cantidad = existencias + 1;
    assert(nueva_cantidad > existencias);
    printf("Inventario válido: %d\n", nueva_cantidad);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inventario válido: 8\n","stderr":"","status":0}

### `exit`, `EXIT_SUCCESS`, `EXIT_FAILURE`, `atexit`

**Clave** `exit`

**Definición** `exit` termina normalmente el programa. `EXIT_SUCCESS` y `EXIT_FAILURE` comunican su estado al entorno y `atexit` registra funciones de finalización.
**Búsqueda** exit, EXIT_SUCCESS, EXIT_FAILURE, atexit, terminación, orden inverso
**Para recordar** Las funciones registradas se ejecutan en orden inverso. Comprueba cada registro y conserva la responsabilidad sobre los errores de cierre de los archivos propios.
**Ver también** `introduccion/main`, `archivos/fclose`

#### Observar el orden de las tareas de finalización

**Clave** `observar-finalizacion`
**Perfil** `c17-hosted`
**Objetivo** La última función registrada se ejecuta primero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

static void despedir(void) {
    puts("Fin");
}

static void cerrar(void) {
    puts("Cierre");
}

int main(void) {
    if (atexit(despedir) != 0 || atexit(cerrar) != 0) {
        fputs("No se pudo registrar la finalización\n", stderr);
        return EXIT_FAILURE;
    }
    puts("Proceso");
    exit(EXIT_SUCCESS);
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Proceso\nCierre\nFin\n","stderr":"","status":0}

### `qsort`

**Clave** `qsort`

**Definición** `qsort` ordena un array en el lugar usando un comparador que devuelve un valor negativo, cero o positivo según el orden de dos elementos.
**Búsqueda** qsort, ordenar en C, comparador, callback, orden estable, desempate
**Para recordar** Compara con relaciones cuando restar podría desbordar. Agrega un criterio de desempate si necesitas un orden reproducible, ya que `qsort` no garantiza estabilidad.
**Ver también** `punteros/punteros-funciones`, `biblioteca-estandar/bsearch`

#### Ordenar por unidades y desempatar por ID

**Clave** `ordenar-inventario`
**Perfil** `c17-hosted`
**Objetivo** Los productos 103 y 104 tienen las mismas unidades. Con el argumento vacio se procesa una colección de longitud cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Producto { int id; int unidades; };

static int comparar(const void *izquierda, const void *derecha) {
    const struct Producto *a = izquierda;
    const struct Producto *b = derecha;
    if (a->unidades != b->unidades) {
        return (a->unidades > b->unidades) - (a->unidades < b->unidades);
    }
    return (a->id > b->id) - (a->id < b->id);
}

int main(int argc, char **argv) {
    struct Producto datos[] = {{103, 12}, {101, 4}, {105, 0}, {102, 7}, {104, 12}};
    size_t cantidad = argc == 2 && strcmp(argv[1], "vacio") == 0 ? 0 : sizeof datos / sizeof datos[0];
    qsort(datos, cantidad, sizeof datos[0], comparar);
    if (!cantidad) {
        puts("Sin productos");
    }
    for (size_t i = 0; i < cantidad; ++i) {
        printf("%d %d\n", datos[i].id, datos[i].unidades);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"105 0\n101 4\n102 7\n103 12\n104 12\n","stderr":"","status":0}

### `bsearch`

**Clave** `bsearch`

**Definición** `bsearch` busca una clave en un array ordenado. El comparador recibe primero la clave y después un elemento.
**Búsqueda** bsearch, búsqueda binaria, clave, arreglo ordenado, encontrado
**Para recordar** Usa el mismo criterio con el que ordenaste el array. Comprueba el retorno nulo antes de usar el elemento encontrado.
**Ver también** `biblioteca-estandar/qsort`, `arrays/longitud`

#### Encontrar un ID y reconocer uno ausente

**Clave** `buscar-id-ordenado`
**Perfil** `c17-hosted`
**Objetivo** Busca 102 y 999 en un array ordenado por ID.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <stdlib.h>

struct Producto { int id; const char *nombre; };

static int comparar_id(const void *clave, const void *elemento) {
    int id = *(const int *)clave;
    int candidato = ((const struct Producto *)elemento)->id;
    return (id > candidato) - (id < candidato);
}

int main(void) {
    const struct Producto datos[] = {{101, "Cuaderno"}, {102, "Regla"}, {103, "Lapiz"}};
    const int consultas[] = {102, 999};
    for (size_t i = 0; i < sizeof consultas / sizeof consultas[0]; ++i) {
        const struct Producto *hallado = bsearch(&consultas[i], datos,
            sizeof datos / sizeof datos[0], sizeof datos[0], comparar_id);
        printf("%d: %s\n", consultas[i], hallado ? hallado->nombre : "ausente");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"102: Regla\n999: ausente\n","stderr":"","status":0}

### `<stdarg.h>` y funciones variádicas

**Clave** `stdarg`

**Definición** `va_list` permite recorrer los argumentos variádicos con `va_start`, `va_arg` y `va_end`. El contrato de la función indica el número y tipo de argumentos.
**Búsqueda** stdarg.h, va_list, va_arg, va_start, va_end, va_copy, variádica
**Para recordar** Respeta las promociones por defecto, como `float` a `double`. Para recorrer una lista en paralelo usa `va_copy` y finaliza las dos listas.
**Ver también** `funciones/prototipos`, `salida-estandar/printf`

#### Sumar un número declarado de argumentos

**Clave** `sumar-argumentos-reales`
**Perfil** `c17-hosted`
**Objetivo** El argumento float llega a la parte variádica como double.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdarg.h>
#include <stdio.h>

static double sumar(int cantidad, ...) {
    double total = 0.0;
    va_list argumentos;
    va_start(argumentos, cantidad);
    for (int i = 0; i < cantidad; ++i) {
        total += va_arg(argumentos, double);
    }
    va_end(argumentos);
    return total;
}

int main(void) {
    printf("Total: %.2f\n", sumar(3, 1.5f, 2.0, 3.25));
    printf("Vacío: %.2f\n", sumar(0));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Total: 6.75\nVacío: 0.00\n","stderr":"","status":0}

### `<complex.h>` y `<tgmath.h>`

**Clave** `complex-tgmath`

**Definición** `<complex.h>` define interfaces para números complejos. Las macros de `<tgmath.h>` eligen una función matemática según el tipo de los argumentos.
**Búsqueda** complex.h, tgmath.h, complex, I, creal, cimag, sqrt complejo
**Para recordar** Consulta el soporte de complejos del compilador C17. La macro `sqrt` deriva al caso complejo cuando su argumento es complejo.
**Ver también** `biblioteca-estandar/math`

#### Calcular la raíz real y la compleja

**Clave** `calcular-raiz-compleja`
**Perfil** `c17-hosted`
**Objetivo** Requiere soporte de complejos de C17. La parte real e imaginaria del resultado se muestran por separado.
**Requisitos** Compilador C17 con soporte de números complejos, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Bibliotecas** ["m"]

```c
#include <complex.h>
#include <stdio.h>
#include <tgmath.h>

int main(void) {
    double complex z = -7.0 + 24.0 * I;
    double complex raiz = sqrt(z);
    printf("Real: %.2f\n", sqrt(9.0));
    printf("Compleja: %.2f + %.2fi\n", creal(raiz), cimag(raiz));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -lm -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Real: 3.00\nCompleja: 3.00 + 4.00i\n","stderr":"","status":0}

### `<locale.h>`, `<wchar.h>`, `<uchar.h>`

**Clave** `texto-localizacion`

**Definición** `<locale.h>` selecciona convenciones de localización. `<wchar.h>` y `<uchar.h>` ofrecen conversiones multibyte y tipos adecuados para representar unidades de texto.
**Búsqueda** locale.h, wchar.h, uchar.h, setlocale, mbstate_t, mbrtowc, mbrtoc16
**Para recordar** Una conversión puede fallar o necesitar más bytes. Conserva el estado `mbstate_t` por flujo y fija la configuración regional de los ejemplos reproducibles.
**Ver también** `cadenas/strlen`, `cadenas/ctype`

#### Convertir un carácter en configuración regional C

**Clave** `convertir-caracter-en-locale-c`
**Perfil** `c17-hosted`
**Objetivo** Convierte A a carácter ancho. Si tu biblioteca ofrece `<uchar.h>`, añade `-DCON_UCHAR` al comando para verificar también la unidad `char16_t`.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <locale.h>
#include <stdio.h>
#include <wchar.h>

#ifdef CON_UCHAR
#include <uchar.h>
#endif

int main(void) {
    if (!setlocale(LC_CTYPE, "C")) {
        fputs("Configuración regional indisponible\n", stderr);
        return 1;
    }
    mbstate_t estado_ancho = {0};
    wchar_t ancho;
    if (mbrtowc(&ancho, "A", 1, &estado_ancho) != 1 || ancho != L'A') {
        fputs("Conversión ancha fallida\n", stderr);
        return 1;
    }
#ifdef CON_UCHAR
    mbstate_t estado_16 = {0};
    char16_t unidad;
    if (mbrtoc16(&unidad, "A", 1, &estado_16) != 1 || unidad != u'A') {
        fputs("Conversión a char16_t fallida\n", stderr);
        return 1;
    }
#endif
    puts("Conversión válida");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Conversión válida\n","stderr":"","status":0}

### Índice de cabeceras

**Clave** `indice-cabeceras`

**Definición** Consulta la cabecera según la operación. `<stdio.h>` agrupa flujos, `<stdlib.h>` utilidades y memoria, `<string.h>` cadenas y bytes, y `<math.h>` matemáticas.
**Búsqueda** índice de cabeceras, headers, stdlib.h, stdio.h, string.h, math.h, stddef.h
**Para recordar** `<stddef.h>` declara tipos como `size_t` y macros como `offsetof`. Las fichas relacionadas muestran la cabecera y el contrato de cada interfaz.
**Ver también** `archivos/file`, `memoria-dinamica/malloc`, `cadenas/strlen`, `biblioteca-estandar/math`, `tipos-agregados/offsetof-alignof`

#### Elegir las cabeceras para abrir y leer texto

**Clave** `elegir-cabeceras`
**Perfil** `c17-hosted`
**Objetivo** stdio.h aporta FILE y las funciones de flujo, y string.h mide la cadena puesta en el flujo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char texto[] = "datos";
    FILE *archivo = tmpfile();
    if (!archivo) {
        fputs("Temporal inaccesible\n", stderr);
        return 1;
    }
    size_t bytes = strlen(texto);
    size_t escritos = fwrite(texto, 1, bytes, archivo);
    if (fclose(archivo) != 0 || escritos != bytes) {
        fputs("Escritura incompleta\n", stderr);
        return 1;
    }
    printf("Bytes escritos: %zu\n", escritos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Bytes escritos: 5\n","stderr":"","status":0}

## Preprocesador

**Clave** `preprocesador`

### Definición

**Clave** `definicion`

**Definición** El preprocesador transforma el texto fuente antes de que el compilador analice sus declaraciones y expresiones. Incluye cabeceras, expande macros y selecciona secciones según directivas.
**Búsqueda** preprocesador C, preprocesamiento, directivas, expansión de macros, cc -E
**Para recordar** Una macro reemplaza secuencias de tokens. El resultado de esa sustitución pasa al compilador.
**Ver también** `preprocesador/define`, `compilacion-proyectos/fases-traduccion`

#### Expandir una constante de inventario

**Clave** `expandir-unidades`
**Perfil** `c17-hosted`
**Objetivo** Usa una macro para representar la cantidad por caja. El programa calcula cuántas unidades hay en tres cajas.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define POR_CAJA 8

int main(void) {
    printf("Unidades: %d\n", 3 * POR_CAJA);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Unidades: 24\n","stderr":"","status":0}

### #include

**Clave** `include`

**Definición** La directiva incorpora el contenido de una cabecera a la unidad de traducción. Las formas con comillas y con ángulos usan reglas de búsqueda que dependen del compilador.
**Búsqueda** #include, include path, cabecera local, header, comillas, -I
**Para recordar** Las comillas se usan habitualmente para cabeceras del proyecto y los ángulos para las del sistema.
**Ver también** `preprocesador/include-guards`, `compilacion-proyectos/headers-fuentes`

#### Leer un ajuste desde una cabecera

**Clave** `leer-cabecera-local`
**Perfil** `c17-hosted`
**Objetivo** Cambia UNIDADES_POR_PAQUETE en ajustes.h y vuelve a compilar para cambiar la cantidad calculada.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "ajustes.h"

int main(void) {
    printf("Unidades: %d\n", 4 * UNIDADES_POR_PAQUETE);
    return 0;
}
```

```c ajustes.h
#ifndef AJUSTES_H
#define AJUSTES_H

#define UNIDADES_POR_PAQUETE 5

#endif
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Unidades: 20\n","stderr":"","status":0}

### #define

**Clave** `define`

**Definición** Un #define de objeto asocia un nombre con los tokens que lo sustituyen al preprocesar.
**Búsqueda** #define, macro de objeto, macro constante, reemplazo de tokens
**Para recordar** La definición se escribe sin signo de igualdad. El tipo de la expresión resultante se comprueba después de expandirla.
**Ver también** `preprocesador/macros-argumentos`, `variables-constantes/const`

#### Sumar la reserva configurada

**Clave** `aplicar-reserva`
**Perfil** `c17-hosted`
**Objetivo** Cambia RESERVA y recompila. Observa que se puede usar la macro dentro de una expresión.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define RESERVA 3

int main(void) {
    printf("%d\n", 7 + RESERVA);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

### Macros con argumentos

**Clave** `macros-argumentos`

**Definición** Una macro de función recibe argumentos en forma de tokens. Una expansión puede insertar un argumento varias veces.
**Búsqueda** macro de función, macro con parámetros, precedencia, efectos laterales, paréntesis
**Para recordar** Protege los argumentos y el resultado con paréntesis. Usa una función cuando los argumentos deban evaluarse una sola vez.
**Ver también** `preprocesador/define`, `operadores/incremento-decremento`

#### Elevar al cuadrado una expresión

**Clave** `elevar-expresion`
**Perfil** `c17-hosted`
**Objetivo** Pasa una suma a CUADRADO. Los paréntesis conservan la suma como operando de cada multiplicación.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define CUADRADO(x) ((x) * (x))

int main(void) {
    printf("%d\n", CUADRADO(2 + 3));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"25\n","stderr":"","status":0}

### Macros variádicas

**Clave** `macros-variadicas`

**Definición** Una macro cuyo parámetro final se escribe con puntos suspensivos puede reenviar sus argumentos con __VA_ARGS__.
**Búsqueda** macro variádica, __VA_ARGS__, preprocesador, registro
**Para recordar** Incluir el formato en los argumentos reenviados permite usar la misma macro con un mensaje simple o con valores adicionales.
**Ver también** `preprocesador/macros-argumentos`, `biblioteca-estandar/stdarg`

#### Reenviar un formato y sus argumentos

**Clave** `registrar-dos-mensajes`
**Perfil** `c17-hosted`
**Objetivo** Usa REGISTRO con una cadena sola y con un formato que recibe un entero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define REGISTRO(...) fprintf(stdout, __VA_ARGS__)

int main(void) {
    REGISTRO("Inventario\n");
    REGISTRO("Unidades: %d\n", 12);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inventario\nUnidades: 12\n","stderr":"","status":0}

### # y ##

**Clave** `stringify-concat`

**Definición** Dentro de una macro de función, # convierte los tokens de un argumento en un literal de cadena y ## pega tokens para formar uno nuevo.
**Búsqueda** stringification, token pasting, stringify, concatenación de tokens, operador ##
**Para recordar** Un argumento junto a # o ## se usa sin expandir primero. Una macro envolvente permite expandirlo antes de convertirlo o pegarlo.
**Ver también** `preprocesador/macros-argumentos`, `cadenas/definicion`

#### Convertir y combinar el nombre de una columna

**Clave** `nombrar-columna`
**Perfil** `c17-hosted`
**Objetivo** Usa la misma macro NOMBRE para construir el nombre de una variable y su etiqueta.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define NOMBRE unidades
#define TEXTO_LITERAL(x) #x
#define TEXTO(x) TEXTO_LITERAL(x)
#define PEGAR(a, b) a ## b
#define UNIR(a, b) PEGAR(a, b)

int main(void) {
    int UNIR(col_, NOMBRE) = 12;
    printf("%s: %d\n", TEXTO(NOMBRE), col_unidades);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"unidades: 12\n","stderr":"","status":0}

### #undef

**Clave** `undef`

**Definición** La directiva #undef borra la definición de una macro a partir del punto en que aparece.
**Búsqueda** #undef, redefinir macro, quitar definición, redefinición
**Para recordar** El preprocesador trabaja en orden. Las expansiones anteriores conservan los tokens que ya produjeron.
**Ver también** `preprocesador/define`, `preprocesador/condicional`

#### Cambiar una macro después de usarla

**Clave** `cambiar-configuracion`
**Perfil** `c17-hosted`
**Objetivo** Declara dos valores a partir de la misma macro, antes y después de redefinirla.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#define LIMITE 4
static int anterior = LIMITE;
#undef LIMITE
#define LIMITE 9
static int nuevo = LIMITE;

int main(void) {
    printf("%d -> %d\n", anterior, nuevo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 -> 9\n","stderr":"","status":0}

### #if, #ifdef, #ifndef, #elif, #else, #endif

**Clave** `condicional`

**Definición** Estas directivas eligen qué partes del archivo llegan al compilador. #if evalúa una expresión entera del preprocesador y #ifdef comprueba si existe una macro.
**Búsqueda** #if, #ifdef, #ifndef, #elif, #else, #endif, defined, compilación condicional, -D
**Para recordar** Usa defined o #ifdef para distinguir una macro ausente de una definida con valor cero.
**Ver también** `preprocesador/otras-directivas`, `preprocesador/macros-predefinidas`

#### Seleccionar la configuración desde el compilador

**Clave** `seleccionar-perfil`
**Perfil** `c17-hosted`
**Objetivo** Compila con NIVEL igual a 2. Repite con NIVEL igual a 1 para seleccionar la ruta de resumen.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

#if defined(NIVEL) && NIVEL == 2
#define MODO "detalle"
#elif defined(NIVEL) && NIVEL == 1
#define MODO "resumen"
#else
#define MODO "normal"
#endif

int main(void) {
    puts(MODO);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -DNIVEL=2 main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"detalle\n","stderr":"","status":0}

### Guardas de inclusión

**Clave** `include-guards`

**Definición** Una guarda usa una macro para procesar el cuerpo de la cabecera una sola vez por unidad de traducción.
**Búsqueda** guardas de inclusión, include guard, #ifndef, doble inclusión, header guard
**Para recordar** Escoge un nombre de guarda propio del proyecto para evitar colisiones entre cabeceras.
**Ver también** `preprocesador/include`, `compilacion-proyectos/unidades-traduccion`

#### Incluir la misma estructura dos veces

**Clave** `incluir-dos-veces`
**Perfil** `c17-hosted`
**Objetivo** Incluye linea.h por duplicado. La guarda hace que se analice una única definición del tipo Linea.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "linea.h"
#include "linea.h"

int main(void) {
    Linea fila = {8};
    printf("%d\n", fila.cantidad);
    return 0;
}
```

```c linea.h
#ifndef INVENTARIO_LINEA_H
#define INVENTARIO_LINEA_H

typedef struct { int cantidad; } Linea;

#endif
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n","stderr":"","status":0}

### Macros predefinidas

**Clave** `macros-predefinidas`

**Definición** El compilador define macros estándar para consultar datos como la edición del lenguaje, el archivo de origen o la línea actual.
**Búsqueda** __STDC_VERSION__, __FILE__, __LINE__, macros estándar, C17
**Para recordar** __STDC_VERSION__ vale 201710L en C17. La grafía de __FILE__ puede cambiar si se pasa otra ruta al compilador.
**Ver también** `introduccion/estandares`, `preprocesador/otras-directivas`

#### Consultar la edición y el archivo

**Clave** `mostrar-contexto`
**Perfil** `c17-hosted`
**Objetivo** Compila pasando main.c como nombre relativo para reproducir el nombre mostrado.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("Edición: %ld\nArchivo: %s\n", __STDC_VERSION__, __FILE__);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Edición: 201710\nArchivo: main.c\n","stderr":"","status":0}

### #error, #line, #pragma

**Clave** `otras-directivas`

**Definición** #error solicita un diagnóstico, #line reasigna la línea o el nombre de archivo que se informa y #pragma comunica directivas estándar o específicas de la implementación.
**Búsqueda** #error, #line, #pragma, diagnóstico de preprocesador, extensión de compilador
**Para recordar** Reserva #error para configuraciones incompatibles. Consulta el compilador para saber qué pragmas reconoce.
**Ver también** `preprocesador/condicional`, `depuracion/errores-compilacion`

#### Detener una configuración incompleta

**Clave** `exigir-configuracion`
**Perfil** `c17-hosted`
**Objetivo** Compila sin APP_CONFIG. El diagnóstico aparece en la línea de #error. Repite con -DAPP_CONFIG=1 para permitir la compilación.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#ifndef APP_CONFIG
#error Falta APP_CONFIG
#endif
int main(void) { return 0; }
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":2,"fragment":"Falta APP_CONFIG"}

## Compilación y proyectos

**Clave** `compilacion-proyectos`

### Definición

**Clave** `definicion`

**Definición** Un proyecto C reúne fuentes, cabeceras y comandos de construcción. El compilador produce objetos y el enlazador reúne los objetos y las bibliotecas en el producto final.
**Búsqueda** proyecto C, toolchain, compilador, enlazador, archivo objeto
**Para recordar** Una declaración permite llamar a una función. Para completar el enlace debe existir una definición compatible.
**Ver también** `compilacion-proyectos/headers-fuentes`, `compilacion-proyectos/compilacion-separada`

#### Construir un proyecto de tres archivos

**Clave** `construir-subtotal`
**Perfil** `c17-hosted`
**Objetivo** Compila main.c y subtotal.c juntos. La cabecera compartida declara la interfaz que usa main.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c subtotal.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### Fases de traducción

**Clave** `fases-traduccion`

**Definición** El estándar describe fases conceptuales de traducción. En GCC y Clang, el controlador permite conservar intermediarios del preprocesamiento, la generación de ensamblador y el ensamblado en un objeto.
**Búsqueda** fases de traducción C, -E, -S, -c, .i, .s, .o, preprocesar, ensamblar, enlazar
**Para recordar** Usa -E para obtener texto preprocesado, -S para obtener ensamblador y -c para producir un objeto. El controlador también puede invocar el enlace.
**Ver también** `preprocesador/definicion`, `compilacion-proyectos/compilacion-separada`

#### Generar los archivos intermedios

**Clave** `conservar-intermedios`
**Perfil** `c17-hosted`
**Objetivo** Conserva el texto preprocesado, el ensamblador y el objeto. Observa cómo se expande `ESTADO` en `main.i`. La opción `-P` omite los marcadores de línea. La terminal confirma el resultado cuando el ejecutable termina con estado cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#define ESTADO 0

int main(void) {
    return ESTADO;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -E -P main.c -o main.i &&
    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -S main.i -o main.s &&
    cc -c main.s -o main.o &&
    cc main.o -o programa &&
    ./programa &&
    printf '%s\n' 'Programa enlazado'
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Programa enlazado\n","stderr":"","status":0}

### Unidades de traducción

**Clave** `unidades-traduccion`

**Definición** Una unidad de traducción comprende un archivo fuente después de procesar sus inclusiones y directivas.
**Búsqueda** unidad de traducción, translation unit, enlace interno, static, archivo fuente
**Para recordar** Un nombre con enlace interno puede repetirse en unidades distintas. Cada unidad conserva su propia entidad.
**Ver también** `compilacion-proyectos/headers-fuentes`, `variables-constantes/ambito`

#### Reutilizar un nombre con enlace interno

**Clave** `separar-nombres-internos`
**Perfil** `c17-hosted`
**Objetivo** Cada fuente guarda su propia variable static base. El programa suma ambos valores mediante la interfaz pública.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "ajuste.h"

static int base = 10;

int main(void) {
    printf("%d\n", ajuste(base));
    return 0;
}
```

```c ajuste.h
int ajuste(int cantidad);
```

```c ajuste.c
#include "ajuste.h"

static int base = 3;

int ajuste(int cantidad) {
    return cantidad + base;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c ajuste.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"13\n","stderr":"","status":0}

### Archivos .h y .c

**Clave** `headers-fuentes`

**Definición** La cabecera .h publica declaraciones que necesitan otras unidades. El archivo .c contiene las definiciones que se compilan.
**Búsqueda** cabeceras, fuentes, .h, .c, prototipo, declarar, definir, API
**Para recordar** Incluye la cabecera en la implementación y en el código que la usa para que el compilador pueda comprobar la compatibilidad.
**Ver también** `compilacion-proyectos/unidades-traduccion`, `preprocesador/include-guards`

#### Compartir un prototipo entre dos fuentes

**Clave** `compartir-prototipo`
**Perfil** `c17-hosted`
**Objetivo** Identifica la declaración de subtotal en subtotal.h y su implementación en subtotal.c.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c subtotal.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### Compilación separada y enlazado

**Clave** `compilacion-separada`

**Definición** Compilar por separado produce un objeto por fuente. El paso de enlace resuelve los símbolos que unas unidades usan y otras definen.
**Búsqueda** compilación separada, enlace, linking, objeto .o, símbolo externo
**Para recordar** Recompila los objetos afectados por un cambio de fuente o cabecera y vuelve a enlazar el programa.
**Ver también** `compilacion-proyectos/fases-traduccion`, `depuracion/errores-enlace`

#### Compilar dos objetos y enlazarlos

**Clave** `enlazar-dos-objetos`
**Perfil** `c17-hosted`
**Objetivo** Cambia el cálculo en subtotal.c, recompila subtotal.o y vuelve a enlazarlo con main.o.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c main.c -o main.o &&
    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&
    cc main.o subtotal.o -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### Bibliotecas estáticas

**Clave** `bibliotecas-estaticas`

**Definición** Una biblioteca estática agrupa objetos en un archivo, normalmente con extensión .a. El enlazador selecciona los miembros necesarios al construir el ejecutable.
**Búsqueda** biblioteca estática, libsubtotal.a, ar, archive, ranlib, enlazado estático
**Para recordar** Presenta el archivo de biblioteca después del objeto que necesita sus símbolos. ar rcs crea el archivo y actualiza su índice.
**Ver también** `compilacion-proyectos/compilacion-separada`, `compilacion-proyectos/bibliotecas-dinamicas`

#### Crear y usar una biblioteca estática propia

**Clave** `crear-archivo-estatico`
**Perfil** `c17-hosted`
**Objetivo** Compila la implementación, archívala con ar y enlaza la biblioteca con el programa principal.
**Requisitos** Compilador C17, ar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&
    ar rcs libsubtotal.a subtotal.o &&
    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c libsubtotal.a -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### Bibliotecas dinámicas

**Clave** `bibliotecas-dinamicas`

**Definición** Una biblioteca compartida conserva código en un archivo que el cargador dinámico localiza al iniciar el programa. El formato y las opciones dependen del sistema.
**Búsqueda** biblioteca dinámica, biblioteca compartida, .so, .dylib, rpath, PIC, cargador dinámico
**Para recordar** El enlazador y el cargador resuelven rutas en momentos distintos. En este proyecto de prueba el ejecutable busca la biblioteca en su propia carpeta.
**Ver también** `compilacion-proyectos/bibliotecas-estaticas`, `depuracion/portabilidad-abi`

#### Compartir una biblioteca desde la carpeta del ejecutable

**Clave** `cargar-biblioteca-vecina`
**Perfil** `c17-hosted`
**Objetivo** Construye la biblioteca que corresponde a tu plataforma y ejecuta el programa junto a ella.
**Requisitos** GCC o Clang con soporte C17, en Linux o macOS con una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fPIC -c subtotal.c -o subtotal.o || exit 1
case "$(uname -s)" in
    Linux) cc -shared -o libsubtotal.so subtotal.o &&
        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -L. -lsubtotal -Wl,-rpath,'$ORIGIN' -o programa ;;
    Darwin) cc -dynamiclib -Wl,-install_name,@executable_path/libsubtotal.dylib -o libsubtotal.dylib subtotal.o &&
        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -L. -lsubtotal -o programa ;;
    *) echo "Este ejemplo requiere Linux o macOS" >&2; exit 1 ;;
esac && ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### Make y Makefile

**Clave** `make`

**Definición** Make calcula qué objetivos reconstruir a partir de sus dependencias y fechas de modificación. Un Makefile declara esas relaciones y los comandos.
**Búsqueda** Make, Makefile, objetivos, requisitos, dependencias, make test, make clean
**Para recordar** Una cabecera compartida debe figurar como dependencia de los objetos que la incluyen. Las recetas de este Makefile empiezan con tabulación.
**Ver también** `compilacion-proyectos/headers-fuentes`, `compilacion-proyectos/compilacion-separada`

#### Construir el proyecto y ejecutar su prueba

**Clave** `probar-proyecto-con-make`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta el objetivo test. Si cambias subtotal.h, Make volverá a compilar ambos objetos antes de enlazar.
**Requisitos** Compilador C17, GNU Make y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```makefile Makefile
CFLAGS += -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors

programa: main.o subtotal.o
	$(CC) $(LDFLAGS) $^ $(LDLIBS) -o $@

%.o: %.c subtotal.h
	$(CC) $(CPPFLAGS) $(CFLAGS) -c $< -o $@

.PHONY: test clean
test: programa
	@resultado=$$(./programa) && test "$$resultado" = "Subtotal: 24" && printf "%s\n" "$$resultado"

clean:
	rm -f main.o subtotal.o programa
```

```bash
make -s test
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### API pública y tipos opacos

**Clave** `tipos-opacos`

**Definición** Una API puede declarar un tipo de estructura incompleto en la cabecera y reservar sus miembros para la implementación.
**Búsqueda** tipo opaco, API pública, encapsulación, tipo incompleto, struct opaca
**Para recordar** El cliente maneja un puntero y llama a las funciones públicas. Documenta quién crea y quién libera el objeto.
**Ver también** `tipos-agregados/tipos-incompletos`, `memoria-dinamica/propiedad`

#### Usar un contador sin conocer sus miembros

**Clave** `usar-contador-opaco`
**Perfil** `c17-hosted`
**Objetivo** Crea el contador con la API, añade una unidad y libera el objeto después de consultarlo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "contador.h"

int main(void) {
    Contador *contador = contador_nuevo();
    if (contador == NULL) return 1;
    contador_sumar(contador);
    printf("%d\n", contador_valor(contador));
    contador_liberar(contador);
    return 0;
}
```

```c contador.h
#ifndef CONTADOR_H
#define CONTADOR_H

typedef struct Contador Contador;
Contador *contador_nuevo(void);
void contador_sumar(Contador *contador);
int contador_valor(const Contador *contador);
void contador_liberar(Contador *contador);

#endif
```

```c contador.c
#include <limits.h>
#include <stdlib.h>
#include "contador.h"

struct Contador { int valor; };

Contador *contador_nuevo(void) {
    Contador *contador = malloc(sizeof *contador);
    if (contador != NULL) contador->valor = 0;
    return contador;
}

void contador_sumar(Contador *contador) {
    if (contador->valor < INT_MAX) ++contador->valor;
}

int contador_valor(const Contador *contador) { return contador->valor; }
void contador_liberar(Contador *contador) { free(contador); }
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c contador.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n","stderr":"","status":0}

### Integración con C++

**Clave** `interop-cpp`

**Definición** Una cabecera compartida puede aplicar extern "C" al compilarse como C++ para declarar funciones con enlace de lenguaje C.
**Búsqueda** C++, C y C++, extern C, __cplusplus, interop, enlace de lenguaje
**Para recordar** Compila los archivos .c como C. Usa el controlador C++ para construir el ejecutable que contiene código C++ y enlazar su biblioteca estándar.
**Ver también** `compilacion-proyectos/headers-fuentes`, `depuracion/portabilidad-abi`

#### Llamar a una función C desde C++

**Clave** `llamar-c-desde-cpp`
**Perfil** `c17-hosted`
**Objetivo** Compila la implementación en modo C17 y enlázala con un cliente C++17.
**Requisitos** Compiladores C17 y C++17 compatibles con el mismo target y una terminal POSIX.
**Archivo** `subtotal.c`

```c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

#ifdef __cplusplus
extern "C" {
#endif

int subtotal(int cantidad, int precio);

#ifdef __cplusplus
}
#endif

#endif
```

```cpp cliente.cpp
#include <iostream>
#include "subtotal.h"

int main() {
    std::cout << "Subtotal: " << subtotal(3, 8) << '\n';
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&
    c++ -std=c++17 -Wall -Wextra -pedantic-errors cliente.cpp subtotal.o -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

## Errores y depuración

**Clave** `depuracion`

### Definición

**Clave** `definicion`

**Definición** Depurar consiste en reproducir un problema, localizar la etapa que falla y comprobar la corrección con el mismo caso.
**Búsqueda** depurar, reproducción mínima, fallo, diagnóstico, depuración C
**Para recordar** Conserva el comando, la entrada, la versión del compilador y las opciones que reprodujeron el problema.
**Ver también** `depuracion/errores-compilacion`, `depuracion/errores-enlace`, `depuracion/sanitizers`

#### Reproducir una división entera

**Clave** `reproducir-division`
**Perfil** `c17-hosted`
**Objetivo** Reduce el caso a 7 dividido entre 2 y registra el cociente y el resto antes de modificar el programa original.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    printf("Cociente: %d · resto: %d\n", 7 / 2, 7 % 2);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cociente: 3 · resto: 1\n","stderr":"","status":0}

### Errores de sintaxis y restricciones

**Clave** `errores-compilacion`

**Definición** El compilador diagnostica errores de sintaxis y violaciones de restricciones como usar un identificador sin declarar. El archivo y la línea orientan la revisión.
**Búsqueda** error de compilación, diagnóstico C, identificador no declarado, -fsyntax-only, sintaxis
**Para recordar** Empieza por el primer diagnóstico. Varios mensajes pueden provenir de un solo error inicial.
**Ver también** `introduccion/identificadores`, `depuracion/errores-enlace`

#### Detectar una variable sin declarar

**Clave** `detectar-nombre-invalido`
**Perfil** `c17-hosted`
**Objetivo** Usa -fsyntax-only para ubicar el fallo antes del enlace. Declara cantidad o corrige el nombre para volver a comprobar el archivo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
int main(void) {
    return cantidad;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":2,"fragment":"cantidad"}

### Errores de enlace

**Clave** `errores-enlace`

**Definición** El enlace puede fallar cuando una referencia externa carece de definición o cuando hay definiciones incompatibles con las reglas del enlazador.
**Búsqueda** error de enlace, undefined reference, undefined symbol, símbolo no definido, linker
**Para recordar** Si los objetos se construyen pero el enlace falla, comprueba qué archivo o biblioteca aporta el símbolo y si aparece en el comando final.
**Ver también** `compilacion-proyectos/compilacion-separada`, `compilacion-proyectos/bibliotecas-estaticas`

#### Reproducir un símbolo ausente al enlazar

**Clave** `simbolo-ausente`
**Perfil** `c17-hosted`
**Objetivo** Compila main.c con su prototipo válido. Intenta enlazar solo main.o para que el enlazador señale la definición ausente.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c main.c -o main.o &&
    cc main.o -o programa
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"enlace","fragment":"subtotal"}

#### Incluir el objeto que define la función

**Clave** `resolver-simbolo`
**Perfil** `c17-hosted`
**Objetivo** Compila el mismo main.c, agrega el objeto subtotal.o y vuelve a enlazar.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>
#include "subtotal.h"

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```c subtotal.h
#ifndef SUBTOTAL_H
#define SUBTOTAL_H

int subtotal(int cantidad, int precio);

#endif
```

```c subtotal.c
#include "subtotal.h"

int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c main.c -o main.o &&
    cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -c subtotal.c -o subtotal.o &&
    cc main.o subtotal.o -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### Advertencias

**Clave** `advertencias`

**Definición** Las advertencias señalan construcciones que merecen revisión. Algunas permiten finalizar la compilación con éxito.
**Búsqueda** -Wall, -Wextra, -Werror, -Wunused-variable, warning, advertencia de compilación
**Para recordar** Lee la opción que acompaña al aviso. Puedes elevar avisos concretos a errores cuando quieras convertirlos en una condición de construcción.
**Ver también** `depuracion/errores-compilacion`, `depuracion/pruebas-assert`

#### Detectar una variable local sin uso

**Clave** `variable-sin-uso`
**Perfil** `c17-hosted`
**Objetivo** Compila con -Wall y -Wextra. La advertencia identifica sin_usar y el compilador devuelve éxito.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
int main(void) {
    int sin_usar = 7;
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.c
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"advertencia","fragment":"sin_usar"}

### Códigos de salida

**Clave** `codigos-salida`

**Definición** El código de salida indica si un programa tuvo éxito. Una terminal POSIX permite consultarlo con $?. Las funciones de biblioteca pueden usar otras convenciones para indicar errores.
**Búsqueda** código de salida, estado, exit status, $?, stderr, EXIT_FAILURE
**Para recordar** Guarda $? justo después del comando que quieres examinar. El código 7 de esta receta es una convención del programa.
**Ver también** `introduccion/main`, `biblioteca-estandar/exit`, `salida-estandar/fprintf-stderr`

#### Comprobar un estado distinto de cero

**Clave** `comprobar-estado-propio`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta un programa que informa por stderr y termina con código 7. Consulta el estado en la terminal con `echo $?` inmediatamente después.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    fputs("Registro inválido\n", stderr);
    return 7;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"","stderr":"Registro inválido\n","status":7}

### Comportamiento indefinido

**Clave** `ub`

**Definición** El estándar deja de imponer requisitos sobre una ejecución que incurre en comportamiento indefinido. El desbordamiento de un entero con signo es un caso.
**Búsqueda** comportamiento indefinido, undefined behavior, UB, signed overflow, INT_MAX
**Para recordar** Comprueba el rango antes de la operación. El depurador y los sanitizadores ayudan a investigar casos concretos.
**Ver también** `depuracion/comportamientos`, `depuracion/sanitizers`

#### Comprobar el límite antes de sumar

**Clave** `evitar-desborde-firmado`
**Perfil** `c17-hosted`
**Objetivo** Prueba el caso extremo INT_MAX. El programa detecta el límite antes de evaluar valor + 1.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <limits.h>
#include <stdio.h>

int main(void) {
    int valor = INT_MAX;
    if (valor == INT_MAX) {
        puts("Incremento fuera de rango");
        return 0;
    }
    printf("%d\n", valor + 1);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Incremento fuera de rango\n","stderr":"","status":0}

### Comportamiento no especificado y definido por implementación

**Clave** `comportamientos`

**Definición** El comportamiento no especificado admite varias opciones sin exigir que se documente cuál se toma. El comportamiento definido por implementación exige que la opción elegida se documente.
**Búsqueda** unspecified behavior, implementation-defined, comportamiento no especificado, char con signo, orden de argumentos
**Para recordar** El orden de evaluación de los argumentos puede variar. El signo de char simple depende de la implementación.
**Ver también** `operadores/orden-evaluacion`, `depuracion/ub`, `depuracion/portabilidad-abi`

#### Calcular el mismo resultado con cualquier orden

**Clave** `evitar-dependencia-del-orden`
**Perfil** `c17-hosted`
**Objetivo** Las funciones dos y tres carecen de efectos laterales. Su orden de evaluación puede variar y la suma sigue dando cinco.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static int dos(void) { return 2; }
static int tres(void) { return 3; }
static int sumar(int a, int b) { return a + b; }

int main(void) {
    printf("%d\n", sumar(dos(), tres()));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### GDB y LLDB

**Clave** `depuradores`

**Definición** Un depurador permite detener el programa en un punto de ruptura, examinar variables y consultar la pila de llamadas.
**Búsqueda** GDB, LLDB, breakpoint, break, backtrace, frame variable, -g, -O0
**Para recordar** Compila con -g para conservar información de depuración. Empieza con -O0 cuando quieras seguir con facilidad el código fuente.
**Ver también** `depuracion/definicion`, `depuracion/sanitizers`

#### Inspeccionar los argumentos de subtotal

**Clave** `inspeccionar-argumentos`
**Perfil** `c17-hosted`
**Objetivo** Detén el programa dentro de subtotal con el comando de tu depurador. En ese punto puedes leer cantidad igual a 3 y precio igual a 8.
**Requisitos** Compilador C17 y GDB o LLDB con permisos para iniciar el programa local.
**Archivo** `main.c`

```c
#include <stdio.h>

static int subtotal(int cantidad, int precio) {
    return cantidad * precio;
}

int main(void) {
    printf("Subtotal: %d\n", subtotal(3, 8));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -g -O0 main.c -o programa &&
    ./programa

# Elige uno de los dos depuradores.
# GDB
# gdb -q --batch -ex 'break subtotal' -ex run -ex 'info args' -ex bt -ex continue ./programa

# LLDB
# lldb --batch -o 'breakpoint set --name subtotal' -o run -o 'frame variable' -o bt -o continue ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 24\n","stderr":"","status":0}

### AddressSanitizer y UndefinedBehaviorSanitizer

**Clave** `sanitizers`

**Definición** ASan instrumenta comprobaciones de errores de memoria como accesos fuera de los límites de una reserva. UBSan comprueba operaciones seleccionadas como el desbordamiento de enteros con signo.
**Búsqueda** AddressSanitizer, UndefinedBehaviorSanitizer, ASan, UBSan, heap-buffer-overflow, signed integer overflow
**Para recordar** Usa las opciones del sanitizador al compilar y enlazar. Verifica el tipo de diagnóstico en lugar de comparar direcciones o toda la traza.
**Ver también** `depuracion/ub`, `memoria-dinamica/errores-memoria`

#### Observar un acceso de escritura fuera del bloque

**Clave** `detectar-desborde-heap`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta únicamente el binario instrumentado. El desplazamiento 4 queda justo después de una reserva de cuatro bytes.
**Requisitos** Clang o GCC con el runtime de AddressSanitizer disponible.
**Archivo** `main.c`

```c
#include <stdlib.h>

int main(void) {
    volatile size_t indice = 4;
    volatile unsigned char *datos = malloc(4);
    if (datos == NULL) return 2;
    datos[indice] = 1;
    free((void *)datos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -g -O1 -fno-omit-frame-pointer -fno-sanitize-recover=all -fsanitize=address main.c -o programa &&
    ./programa
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"ejecucion","fragment":"heap-buffer-overflow"}

#### Observar un desbordamiento de int

**Clave** `detectar-desborde-int`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta el programa instrumentado con UBSan. El valor volatile mantiene la lectura en tiempo de ejecución para provocar el caso límite.
**Requisitos** Clang o GCC con el runtime de UndefinedBehaviorSanitizer disponible.
**Archivo** `main.c`

```c
#include <limits.h>

int main(void) {
    volatile int limite = INT_MAX;
    return limite + 1;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -g -O1 -fno-omit-frame-pointer -fno-sanitize-recover=all -fsanitize=undefined main.c -o programa &&
    ./programa
```

**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"ejecucion","fragment":"signed integer overflow"}

### Pruebas con assert

**Clave** `pruebas-assert`

**Definición** La macro assert de assert.h comprueba invariantes durante las pruebas y el desarrollo. Con NDEBUG definido, elimina la comprobación.
**Búsqueda** assert, assert.h, NDEBUG, invariantes, prueba C
**Para recordar** Deja los efectos laterales fuera de assert y valida las entradas externas mediante código que se ejecute en cualquier configuración.
**Ver también** `biblioteca-estandar/assert`, `entrada-estandar/validacion`

#### Comprobar un subtotal y el caso cero

**Clave** `comprobar-casos-limite`
**Perfil** `c17-hosted`
**Objetivo** Comprueba dos casos con assert. Si ambos se cumplen, el programa muestra un único mensaje.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <assert.h>
#include <stdio.h>

static int subtotal(int cantidad, int precio) { return cantidad * precio; }

int main(void) {
    assert(subtotal(3, 8) == 24);
    assert(subtotal(0, 8) == 0);
    puts("Pruebas correctas");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Pruebas correctas\n","stderr":"","status":0}

### Portabilidad y ABI

**Clave** `portabilidad-abi`

**Definición** Una ABI fija convenciones binarias como la llamada a funciones, el tamaño y la alineación de tipos y la representación de ciertos datos en una plataforma.
**Búsqueda** ABI C, portabilidad, tamaños, calling convention, alineación, padding, endianness
**Para recordar** Los objetos que se enlazan deben ser compatibles con el mismo target y ABI. Para intercambiar datos, define la representación externa por separado.
**Ver también** `tipos-agregados/alineacion-padding`, `archivos/serializacion`, `compilacion-proyectos/interop-cpp`

#### Codificar un valor en orden explícito

**Clave** `codificar-campo-portable`
**Perfil** `c17-hosted`
**Objetivo** Extrae los dos bytes en orden big endian con desplazamiento y máscara. La salida es la misma con independencia del orden de bytes del equipo.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdint.h>
#include <stdio.h>

int main(void) {
    uint16_t valor = 0x012c;
    unsigned alto = (unsigned)(valor >> 8);
    unsigned bajo = (unsigned)(valor & 0xffu);
    printf("%02x %02x\n", alto, bajo);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"01 2c\n","stderr":"","status":0}

## Algoritmos

**Clave** `algoritmos`

### Definición

**Clave** `definicion`

**Definición** Un algoritmo describe pasos finitos que transforman una entrada en un resultado. Su contrato especifica las entradas válidas, qué devuelve y si modifica datos.
**Búsqueda** algoritmo, contrato, precondición, invariante
**Para recordar** Fija el resultado para una entrada vacía antes de implementar el recorrido.
**Ver también** `algoritmos/busqueda-lineal`, `algoritmos/complejidad`

#### Contar cantidades positivas

**Clave** `contar-cantidades-positivas`
**Perfil** `c17-hosted`
**Objetivo** Cuenta las cantidades positivas sin cambiar los datos y prueba el caso vacío.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

static size_t contar_positivas(const int *datos, size_t cantidad) {
    size_t total = 0;
    for (size_t i = 0; i < cantidad; ++i) {
        if (datos[i] > 0) {
            ++total;
        }
    }
    return total;
}

int main(void) {
    const int cantidades[] = {4, 0, 7, -1};
    printf("Positivas: %zu\n", contar_positivas(cantidades, 4));
    printf("Vacío: %zu\n", contar_positivas(NULL, 0));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Positivas: 2\nVacío: 0\n","stderr":"","status":0}

### Búsqueda lineal

**Clave** `busqueda-lineal`

**Definición** La búsqueda lineal visita los elementos desde el principio hasta encontrar una coincidencia o agotar la entrada. Funciona con datos en cualquier orden.
**Búsqueda** búsqueda lineal, búsqueda secuencial, primera coincidencia, O(n)
**Para recordar** En este contrato la función devuelve la longitud si no encuentra el valor. Comprueba el resultado antes de usarlo como índice.
**Ver también** `algoritmos/busqueda-binaria`, `arrays/indices-recorrido`

#### Buscar la primera coincidencia

**Clave** `buscar-primera-coincidencia`
**Perfil** `c17-hosted`
**Objetivo** Busca el primer 8 de un array con repetidos. Prueba también una búsqueda ausente y una entrada vacía. Usa `ausente` o `vacio` como argumento para cambiar de caso.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["buscar"]

```c
#include <stddef.h>
#include <stdio.h>
#include <string.h>

static size_t buscar(const int *datos, size_t cantidad, int objetivo) {
    size_t i = 0;
    while (i < cantidad && datos[i] != objetivo) {
        ++i;
    }
    return i;
}

int main(int argc, char **argv) {
    const int datos[] = {8, 3, 8, 5};
    const size_t cantidad = argc > 1 && strcmp(argv[1], "vacio") == 0 ? 0 : 4;
    const int objetivo = argc > 1 && strcmp(argv[1], "ausente") == 0 ? 6 : 8;
    const size_t indice = buscar(datos, cantidad, objetivo);

    if (indice == cantidad) {
        puts("Sin coincidencias");
    } else {
        printf("Índice: %zu\n", indice);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa buscar
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Índice: 0\n","stderr":"","status":0}

### Búsqueda binaria

**Clave** `busqueda-binaria`

**Definición** La búsqueda binaria descarta aproximadamente la mitad del intervalo a cada paso. Requiere datos ordenados con el mismo criterio usado para comparar.
**Búsqueda** búsqueda binaria, lower_bound, límite inferior, primer duplicado, O(log n)
**Para recordar** Usa un intervalo semiabierto [inicio, fin). El límite inferior es la primera posición cuyo valor es mayor o igual al objetivo. Puede ser el final.
**Ver también** `algoritmos/busqueda-lineal`, `biblioteca-estandar/bsearch`

#### Buscar el primer duplicado

**Clave** `buscar-primer-duplicado`
**Perfil** `c17-hosted`
**Objetivo** Acota la búsqueda hasta el primer 4, aunque haya dos. Comprueba una búsqueda ausente y el intervalo vacío. Usa `ausente` o `vacio` como argumento para cambiar de caso.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Argumentos** ["buscar"]

```c
#include <stddef.h>
#include <stdio.h>
#include <string.h>

static size_t limite_inferior(const int *datos, size_t cantidad, int objetivo) {
    size_t inicio = 0;
    size_t fin = cantidad;
    while (inicio < fin) {
        const size_t medio = inicio + (fin - inicio) / 2;
        if (datos[medio] < objetivo) {
            inicio = medio + 1;
        } else {
            fin = medio;
        }
    }
    return inicio;
}

int main(int argc, char **argv) {
    const int datos[] = {2, 4, 4, 9, 12};
    const size_t cantidad = argc > 1 && strcmp(argv[1], "vacio") == 0 ? 0 : 5;
    const int objetivo = argc > 1 && strcmp(argv[1], "ausente") == 0 ? 7 : 4;
    const size_t indice = limite_inferior(datos, cantidad, objetivo);

    if (indice < cantidad && datos[indice] == objetivo) {
        printf("Índice: %zu\n", indice);
    } else {
        puts("Sin coincidencias");
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa buscar
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Índice: 1\n","stderr":"","status":0}

### Ordenación por selección

**Clave** `seleccion`

**Definición** La ordenación por selección busca el mínimo de lo que falta y lo intercambia con la primera posición pendiente.
**Búsqueda** selection sort, selección, ordenar por mínimo, O(n²)
**Para recordar** Hace O(n²) comparaciones incluso si los datos ya están ordenados. El intercambio puede cambiar el orden relativo de elementos iguales.
**Ver también** `algoritmos/insercion`, `algoritmos/complejidad`

#### Colocar un mínimo por pasada

**Clave** `colocar-minimos`
**Perfil** `c17-hosted`
**Objetivo** Ordena tres cantidades y comprueba que la función admite un array vacío.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

static void ordenar(int *datos, size_t cantidad) {
    for (size_t i = 0; i < cantidad; ++i) {
        size_t minimo = i;
        for (size_t j = i + 1; j < cantidad; ++j) {
            if (datos[j] < datos[minimo]) {
                minimo = j;
            }
        }
        const int temporal = datos[i];
        datos[i] = datos[minimo];
        datos[minimo] = temporal;
    }
}

int main(void) {
    int cantidades[] = {5, 1, 3};
    ordenar(NULL, 0);
    ordenar(cantidades, 3);
    printf("%d %d %d\n", cantidades[0], cantidades[1], cantidades[2]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 3 5\n","stderr":"","status":0}

### Ordenación por inserción

**Clave** `insercion`

**Definición** La ordenación por inserción mantiene ordenado un prefijo. Para añadir un elemento, desplaza los anteriores que sean estrictamente mayores.
**Búsqueda** insertion sort, inserción, orden estable, prefijo ordenado
**Para recordar** Si solo desplazas claves mayores, los elementos de igual clave conservan su orden relativo. El peor caso es O(n²).
**Ver también** `algoritmos/seleccion`, `algoritmos/mergesort`

#### Conservar el orden de los empates

**Clave** `insertar-sin-romper-empates`
**Perfil** `c17-hosted`
**Objetivo** Ordena registros por unidades y comprueba que Ana se mantiene antes de Leo en el empate.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

struct Registro {
    const char *nombre;
    int unidades;
};

static void ordenar(struct Registro *datos, size_t cantidad) {
    for (size_t i = 1; i < cantidad; ++i) {
        const struct Registro actual = datos[i];
        size_t j = i;
        while (j > 0 && datos[j - 1].unidades > actual.unidades) {
            datos[j] = datos[j - 1];
            --j;
        }
        datos[j] = actual;
    }
}

int main(void) {
    struct Registro datos[] = {{"Ana", 2}, {"Leo", 2}, {"Sol", 1}};
    ordenar(datos, 3);
    for (size_t i = 0; i < 3; ++i) {
        printf("%s: %d\n", datos[i].nombre, datos[i].unidades);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sol: 1\nAna: 2\nLeo: 2\n","stderr":"","status":0}

### Burbuja

**Clave** `burbuja`

**Definición** La ordenación burbuja intercambia vecinos que están en orden inverso. Cada pasada deja el valor mayor restante al final del tramo recorrido.
**Búsqueda** bubble sort, burbuja, intercambio de vecinos
**Para recordar** Una pasada completa sin intercambios prueba que el array ya está en orden. Así, el mejor caso de esta variante es O(n).
**Ver también** `algoritmos/seleccion`, `algoritmos/insercion`

#### Detenerse cuando ya está ordenado

**Clave** `contar-pasadas`
**Perfil** `c17-hosted`
**Objetivo** Cuenta cuántas pasadas necesita un array ordenado y uno invertido de tres elementos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

static size_t ordenar(int *datos, size_t cantidad) {
    size_t pasadas = 0;
    for (size_t fin = cantidad; fin > 1; --fin) {
        bool cambio = false;
        for (size_t i = 1; i < fin; ++i) {
            if (datos[i - 1] > datos[i]) {
                const int anterior = datos[i - 1];
                datos[i - 1] = datos[i];
                datos[i] = anterior;
                cambio = true;
            }
        }
        ++pasadas;
        if (!cambio) {
            break;
        }
    }
    return pasadas;
}

int main(void) {
    int ordenado[] = {1, 2, 3};
    int invertido[] = {3, 2, 1};
    printf("Ordenado: %zu\n", ordenar(ordenado, 3));
    printf("Invertido: %zu\n", ordenar(invertido, 3));
    printf("Resultado: %d %d %d\n", invertido[0], invertido[1], invertido[2]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ordenado: 1\nInvertido: 2\nResultado: 1 2 3\n","stderr":"","status":0}

### Mergesort

**Clave** `mergesort`

**Definición** Mergesort divide la entrada en mitades, ordena cada una y mezcla ambos resultados con un recorrido lineal.
**Búsqueda** mergesort, merge sort, ordenación por mezcla, divide y vencerás, O(n log n)
**Para recordar** El caso base tiene cero o un elemento. El tiempo es O(n log n). Esta versión usa un búfer auxiliar de longitud n y toma el lado izquierdo en los empates.
**Ver también** `algoritmos/insercion`, `algoritmos/quicksort`

#### Mezclar mitades ordenadas

**Clave** `mezclar-mitades`
**Perfil** `c17-hosted`
**Objetivo** Ordena cinco cantidades con un negativo y un repetido. Comprueba también un tramo vacío.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

static void ordenar(int *datos, int *aux, size_t inicio, size_t fin) {
    if (fin - inicio < 2) {
        return;
    }
    const size_t medio = inicio + (fin - inicio) / 2;
    ordenar(datos, aux, inicio, medio);
    ordenar(datos, aux, medio, fin);

    size_t izquierda = inicio;
    size_t derecha = medio;
    for (size_t i = inicio; i < fin; ++i) {
        if (derecha == fin || (izquierda < medio && datos[izquierda] <= datos[derecha])) {
            aux[i] = datos[izquierda++];
        } else {
            aux[i] = datos[derecha++];
        }
    }
    for (size_t i = inicio; i < fin; ++i) {
        datos[i] = aux[i];
    }
}

int main(void) {
    int datos[] = {5, 2, 5, -1, 3};
    int auxiliar[5];
    ordenar(NULL, NULL, 0, 0);
    ordenar(datos, auxiliar, 0, 5);
    for (size_t i = 0; i < 5; ++i) {
        printf("%s%d", i == 0 ? "" : " ", datos[i]);
    }
    putchar('\n');
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-1 2 3 5 5\n","stderr":"","status":0}

### Quicksort

**Clave** `quicksort`

**Definición** Quicksort particiona el array respecto a un pivote. Esta variante agrupa menores, iguales y mayores, y solo vuelve a ordenar los tramos exteriores.
**Búsqueda** quicksort, quick sort, ordenación rápida, pivote, partición en tres vías
**Para recordar** Con particiones equilibradas, el tiempo es O(n log n). Una mala elección repetida del pivote puede costar O(n²). El tramo de iguales queda fuera de la recursión.
**Ver también** `algoritmos/mergesort`, `biblioteca-estandar/qsort`

#### Particionar alrededor del pivote

**Clave** `particionar-y-ordenar`
**Perfil** `c17-hosted`
**Objetivo** Ordena un array con tres copias del pivote y comprueba los tramos vacío y totalmente repetido.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <assert.h>
#include <stddef.h>
#include <stdio.h>

static void intercambiar(int *a, int *b) {
    const int temporal = *a;
    *a = *b;
    *b = temporal;
}

static void ordenar(int *datos, size_t inicio, size_t fin) {
    if (fin - inicio < 2) {
        return;
    }
    const int pivote = datos[inicio + (fin - inicio) / 2];
    size_t menores = inicio;
    size_t cursor = inicio;
    size_t mayores = fin;
    while (cursor < mayores) {
        if (datos[cursor] < pivote) {
            intercambiar(&datos[cursor], &datos[menores]);
            ++menores;
            ++cursor;
        } else if (datos[cursor] > pivote) {
            --mayores;
            intercambiar(&datos[cursor], &datos[mayores]);
        } else {
            ++cursor;
        }
    }
    ordenar(datos, inicio, menores);
    ordenar(datos, mayores, fin);
}

int main(void) {
    int datos[] = {3, 8, 3, 0, -2, 3};
    int iguales[] = {7, 7, 7};
    ordenar(NULL, 0, 0);
    ordenar(iguales, 0, 3);
    assert(iguales[0] == 7 && iguales[1] == 7 && iguales[2] == 7);
    ordenar(datos, 0, 6);
    for (size_t i = 0; i < 6; ++i) {
        printf("%s%d", i == 0 ? "" : " ", datos[i]);
    }
    putchar('\n');
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-2 0 3 3 3 8\n","stderr":"","status":0}

### Complejidad y casos de prueba

**Clave** `complejidad`

**Definición** La complejidad describe cómo crecen los recursos de un algoritmo con el tamaño de su entrada. Para comparar, fija qué operación cuentas y si analizas el mejor, el peor o el caso esperado.
**Búsqueda** complejidad temporal, Big O, peor caso, casos borde, coste espacial
**Para recordar** Una medición de tiempo depende también del equipo. Un contador de comparaciones deja visible cuánto trabajo hizo el algoritmo para un caso concreto.
**Ver también** `algoritmos/definicion`, `depuracion/pruebas-assert`

#### Medir comparaciones en una búsqueda ausente

**Clave** `comparar-crecimiento`
**Perfil** `c17-hosted`
**Objetivo** Compara búsqueda lineal y binaria con un objetivo por encima del máximo para 4 y 8 elementos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

static size_t pasos_lineales(const int *datos, size_t n, int objetivo) {
    size_t pasos = 0;
    while (pasos < n) {
        if (datos[pasos++] >= objetivo) {
            break;
        }
    }
    return pasos;
}

static size_t pasos_binarios(const int *datos, size_t n, int objetivo) {
    size_t inicio = 0;
    size_t fin = n;
    size_t pasos = 0;
    while (inicio < fin) {
        const size_t medio = inicio + (fin - inicio) / 2;
        ++pasos;
        if (datos[medio] < objetivo) {
            inicio = medio + 1;
        } else {
            fin = medio;
        }
    }
    return pasos;
}

int main(void) {
    const int datos[] = {1, 2, 3, 4, 5, 6, 7, 8};
    for (size_t n = 4; n <= 8; n *= 2) {
        printf("%zu: lineal=%zu binaria=%zu\n",
               n, pasos_lineales(datos, n, 9), pasos_binarios(datos, n, 9));
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4: lineal=4 binaria=2\n8: lineal=8 binaria=3\n","stderr":"","status":0}

### Operaciones de matrices

**Clave** `operaciones-matrices`

**Definición** Sumar matrices exige las mismas dimensiones. Para multiplicarlas, las columnas de la primera deben coincidir con las filas de la segunda.
**Búsqueda** matrices, producto matricial, traspuesta, dimensiones
**Para recordar** Suma celda a celda. Al trasponer, intercambia los índices de fila y columna. Para multiplicar, combina una fila de la primera matriz con una columna de la segunda.
**Ver también** `arrays/multidimensionales`, `memoria-dinamica/matrices-dinamicas`

#### Multiplicar una fila por una matriz

**Clave** `multiplicar-fila-y-matriz`
**Perfil** `c17-hosted`
**Objetivo** Multiplica una matriz de 1×3 por otra de 3×2 y muestra los dos valores del resultado.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

enum {FILAS = 1, INTERIOR = 3, COLUMNAS = 2};

static void multiplicar(const int a[FILAS][INTERIOR],
                         const int b[INTERIOR][COLUMNAS],
                         int resultado[FILAS][COLUMNAS]) {
    for (size_t i = 0; i < FILAS; ++i) {
        for (size_t j = 0; j < COLUMNAS; ++j) {
            int suma = 0;
            for (size_t k = 0; k < INTERIOR; ++k) {
                suma += a[i][k] * b[k][j];
            }
            resultado[i][j] = suma;
        }
    }
}

int main(void) {
    const int a[FILAS][INTERIOR] = {{1, 2, 3}};
    const int b[INTERIOR][COLUMNAS] = {{1, 2}, {0, 3}, {5, 5}};
    int resultado[FILAS][COLUMNAS];
    multiplicar(a, b, resultado);
    printf("Producto 1×2: %d %d\n", resultado[0][0], resultado[0][1]);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Producto 1×2: 16 23\n","stderr":"","status":0}

## Estructuras de datos

**Clave** `estructuras-datos`

### Definición

**Clave** `definicion`

**Definición** Una estructura de datos organiza valores y define las operaciones válidas sobre ellos. En C, los arrays, las estructuras y los punteros permiten construir esas representaciones.
**Búsqueda** estructura de datos, tipo abstracto, representación, invariante
**Para recordar** Define qué condición debe mantenerse tras cada operación, por ejemplo que la cantidad de elementos nunca supere la capacidad.
**Ver también** `algoritmos/definicion`, `estructuras-datos/vector-dinamico`

#### Leer los datos ocupados de un buffer

**Clave** `recorrer-buffer-ocupado`
**Perfil** `c17-hosted`
**Objetivo** Usa longitud y capacidad para recorrer solo los valores guardados, incluso si uno de ellos es cero.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

struct Buffer {
    int datos[4];
    size_t longitud;
};

int main(void) {
    const struct Buffer buffer = {{0, 7}, 2};
    const size_t capacidad = sizeof buffer.datos / sizeof buffer.datos[0];
    printf("Ocupación: %zu/%zu\n", buffer.longitud, capacidad);
    printf("Valores:");
    for (size_t i = 0; i < buffer.longitud; ++i) {
        printf(" %d", buffer.datos[i]);
    }
    putchar('\n');
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ocupación: 2/4\nValores: 0 7\n","stderr":"","status":0}

### Vector redimensionable

**Clave** `vector-dinamico`

**Definición** Un vector redimensionable guarda elementos contiguos, una longitud y una capacidad. Amplía la reserva cuando se llena.
**Búsqueda** vector redimensionable, vector dinámico, realloc, capacidad, coste amortizado
**Para recordar** Crecer geométricamente da inserciones al final de coste amortizado O(1). Una reserva nueva puede invalidar punteros a los elementos.
**Ver también** `memoria-dinamica/realloc`, `estructuras-datos/definicion`

#### Ampliar un vector al insertar

**Clave** `ampliar-vector`
**Perfil** `c17-hosted`
**Objetivo** Parte de un vector vacío, añade tres valores y comprueba la capacidad después de crecer.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

struct Vector {
    int *datos;
    size_t longitud;
    size_t capacidad;
};

static bool anexar(struct Vector *vector, int valor) {
    if (vector->longitud == vector->capacidad) {
        const size_t maximo = SIZE_MAX / sizeof *vector->datos;
        if (vector->capacidad > maximo / 2) {
            return false;
        }
        const size_t nueva = vector->capacidad == 0 ? 1 : vector->capacidad * 2;
        int *ampliado = realloc(vector->datos, nueva * sizeof *ampliado);
        if (ampliado == NULL) {
            return false;
        }
        vector->datos = ampliado;
        vector->capacidad = nueva;
    }
    vector->datos[vector->longitud++] = valor;
    return true;
}

int main(void) {
    struct Vector vector = {0};
    if (!anexar(&vector, 2) || !anexar(&vector, 4) || !anexar(&vector, 9)) {
        free(vector.datos);
        return 1;
    }
    printf("Longitud=%zu capacidad=%zu último=%d\n",
           vector.longitud, vector.capacidad, vector.datos[vector.longitud - 1]);
    free(vector.datos);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Longitud=3 capacidad=4 último=9\n","stderr":"","status":0}

### Lista simplemente enlazada

**Clave** `lista-simple`

**Definición** Cada nodo de una lista simplemente enlazada contiene un valor y la dirección del siguiente. La cabeza apunta al primer nodo o es NULL si la lista está vacía.
**Búsqueda** lista simple, lista simplemente enlazada, nodo, cabeza, lista ligada
**Para recordar** Para quitar la cabeza, guarda el siguiente antes de liberar el nodo. Al destruir la lista, deja la cabeza en NULL.
**Ver también** `estructuras-datos/lista-doble`, `memoria-dinamica/propiedad`

#### Insertar, extraer y liberar nodos

**Clave** `insertar-y-liberar-nodos`
**Perfil** `c17-hosted`
**Objetivo** Inserta dos nodos al inicio, extrae el primero, libera el restante y comprueba que la lista queda vacía.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

struct Nodo {
    int valor;
    struct Nodo *siguiente;
};

static bool insertar(struct Nodo **cabeza, int valor) {
    struct Nodo *nodo = malloc(sizeof *nodo);
    if (nodo == NULL) {
        return false;
    }
    *nodo = (struct Nodo){valor, *cabeza};
    *cabeza = nodo;
    return true;
}

static bool extraer(struct Nodo **cabeza, int *valor) {
    struct Nodo *nodo = *cabeza;
    if (nodo == NULL) {
        return false;
    }
    *valor = nodo->valor;
    *cabeza = nodo->siguiente;
    free(nodo);
    return true;
}

static void vaciar(struct Nodo **cabeza) {
    int descartado;
    while (extraer(cabeza, &descartado)) {
    }
}

int main(void) {
    struct Nodo *cabeza = NULL;
    int valor;
    if (!insertar(&cabeza, 4) || !insertar(&cabeza, 9) || !extraer(&cabeza, &valor)) {
        vaciar(&cabeza);
        return 1;
    }
    printf("Extraído: %d\n", valor);
    vaciar(&cabeza);
    puts(extraer(&cabeza, &valor) ? "Quedan nodos" : "Lista vacía");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Extraído: 9\nLista vacía\n","stderr":"","status":0}

### Lista doblemente enlazada

**Clave** `lista-doble`

**Definición** Una lista doblemente enlazada asigna a cada nodo referencias al anterior y al siguiente. Puede recorrerse en ambos sentidos.
**Búsqueda** lista doble, lista doblemente enlazada, anterior, siguiente, desenlazar
**Para recordar** Al quitar un nodo, actualiza a los dos vecinos y, si corresponde, los extremos de la lista. Desenlazar un nodo y liberar su espacio son operaciones distintas.
**Ver también** `estructuras-datos/lista-simple`, `estructuras-datos/cola`

#### Desenlazar el nodo intermedio

**Clave** `desenlazar-nodo`
**Perfil** `c17-hosted`
**Objetivo** Quita el nodo central, recorre en ambos sentidos y comprueba que quitar el último limpia ambos extremos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <assert.h>
#include <stdio.h>

struct Nodo {
    int valor;
    struct Nodo *anterior;
    struct Nodo *siguiente;
};

struct Lista {
    struct Nodo *primero;
    struct Nodo *ultimo;
};

static void quitar(struct Lista *lista, struct Nodo *nodo) {
    if (nodo->anterior != NULL) {
        nodo->anterior->siguiente = nodo->siguiente;
    } else {
        lista->primero = nodo->siguiente;
    }
    if (nodo->siguiente != NULL) {
        nodo->siguiente->anterior = nodo->anterior;
    } else {
        lista->ultimo = nodo->anterior;
    }
    nodo->anterior = NULL;
    nodo->siguiente = NULL;
}

int main(void) {
    struct Nodo a = {.valor = 4};
    struct Nodo b = {.valor = 6, .anterior = &a};
    struct Nodo c = {.valor = 9, .anterior = &b};
    a.siguiente = &b;
    b.siguiente = &c;
    struct Lista lista = {&a, &c};
    quitar(&lista, &b);
    printf("Ida: %d %d\n", lista.primero->valor, lista.primero->siguiente->valor);
    printf("Vuelta: %d %d\n", lista.ultimo->valor, lista.ultimo->anterior->valor);
    quitar(&lista, &a);
    quitar(&lista, &c);
    assert(lista.primero == NULL && lista.ultimo == NULL);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ida: 4 9\nVuelta: 9 4\n","stderr":"","status":0}

### Pila

**Clave** `pila`

**Definición** Una pila devuelve primero el elemento que se añadió más recientemente. Esta disciplina se llama LIFO.
**Búsqueda** pila, stack, LIFO, push, pop, tope
**Para recordar** Con un array acotado, verifica la capacidad antes de añadir y comprueba la longitud antes de retirar.
**Ver también** `estructuras-datos/cola`, `funciones/pila-llamadas`

#### Retirar del tope de una pila

**Clave** `extraer-lifo`
**Perfil** `c17-hosted`
**Objetivo** Llena una pila de dos elementos, rechaza un tercero y comprueba el orden de extracción y el vacío.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

enum {CAPACIDAD = 2};

struct Pila {
    int datos[CAPACIDAD];
    size_t usados;
};

static bool insertar(struct Pila *pila, int valor) {
    if (pila->usados == CAPACIDAD) {
        return false;
    }
    pila->datos[pila->usados++] = valor;
    return true;
}

static bool extraer(struct Pila *pila, int *valor) {
    if (pila->usados == 0) {
        return false;
    }
    *valor = pila->datos[--pila->usados];
    return true;
}

int main(void) {
    struct Pila pila = {0};
    int primero;
    int segundo;
    if (!insertar(&pila, 4) || !insertar(&pila, 7) || insertar(&pila, 9)
        || !extraer(&pila, &primero) || !extraer(&pila, &segundo)) {
        return 1;
    }
    printf("LIFO: %d %d\n", primero, segundo);
    puts(extraer(&pila, &primero) ? "Quedan valores" : "Pila vacía");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"LIFO: 7 4\nPila vacía\n","stderr":"","status":0}

### Cola

**Clave** `cola`

**Definición** Una cola devuelve primero el elemento que lleva más tiempo esperando. Esta disciplina se llama FIFO. Un buffer circular reaprovecha los huecos del inicio.
**Búsqueda** cola, queue, FIFO, buffer circular, cola circular
**Para recordar** Registra el índice del frente y el número de elementos. El índice de inserción se calcula módulo la capacidad.
**Ver también** `estructuras-datos/pila`, `estructuras-datos/definicion`

#### Reusar el inicio de una cola circular

**Clave** `extraer-fifo`
**Perfil** `c17-hosted`
**Objetivo** Llena una cola de tres posiciones, saca un valor y vuelve a insertar para comprobar el giro del índice.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

enum {CAPACIDAD = 3};

struct Cola {
    int datos[CAPACIDAD];
    size_t frente;
    size_t usados;
};

static bool encolar(struct Cola *cola, int valor) {
    if (cola->usados == CAPACIDAD) {
        return false;
    }
    const size_t final = (cola->frente + cola->usados) % CAPACIDAD;
    cola->datos[final] = valor;
    ++cola->usados;
    return true;
}

static bool desencolar(struct Cola *cola, int *valor) {
    if (cola->usados == 0) {
        return false;
    }
    *valor = cola->datos[cola->frente];
    cola->frente = (cola->frente + 1) % CAPACIDAD;
    --cola->usados;
    return true;
}

int main(void) {
    struct Cola cola = {0};
    int primero;
    int segundo;
    int tercero;
    int cuarto;
    if (!encolar(&cola, 4) || !encolar(&cola, 7) || !encolar(&cola, 9)
        || encolar(&cola, 12) || !desencolar(&cola, &primero) || !encolar(&cola, 12)
        || !desencolar(&cola, &segundo) || !desencolar(&cola, &tercero)
        || !desencolar(&cola, &cuarto)) {
        return 1;
    }
    printf("FIFO: %d %d %d %d\n", primero, segundo, tercero, cuarto);
    puts(desencolar(&cola, &primero) ? "Quedan valores" : "Cola vacía");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"FIFO: 4 7 9 12\nCola vacía\n","stderr":"","status":0}

### Árbol binario y recorridos

**Clave** `arbol-binario`

**Definición** En un árbol binario, cada nodo tiene como máximo un hijo izquierdo y uno derecho. Los recorridos preorden, inorden y postorden difieren en cuándo visitan la raíz.
**Búsqueda** árbol binario, preorden, inorden, postorden, recorridos
**Para recordar** Preorden visita la raíz antes que sus hijos. Inorden la visita entre ambos. Postorden la visita al final y permite liberar primero a los hijos.
**Ver también** `estructuras-datos/arbol-busqueda`, `funciones/recursion`

#### Visitar los mismos nodos en tres órdenes

**Clave** `recorrer-arbol`
**Perfil** `c17-hosted`
**Objetivo** Compara preorden, inorden y postorden en el mismo árbol y comprueba que el vacío no imprime nodos.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Nodo {
    int valor;
    const struct Nodo *izquierda;
    const struct Nodo *derecha;
};

enum Orden {PREORDEN, INORDEN, POSTORDEN};

static void recorrer(const struct Nodo *nodo, enum Orden orden) {
    if (nodo == NULL) {
        return;
    }
    if (orden == PREORDEN) {
        printf(" %d", nodo->valor);
    }
    recorrer(nodo->izquierda, orden);
    if (orden == INORDEN) {
        printf(" %d", nodo->valor);
    }
    recorrer(nodo->derecha, orden);
    if (orden == POSTORDEN) {
        printf(" %d", nodo->valor);
    }
}

int main(void) {
    const struct Nodo izquierda = {2, NULL, NULL};
    const struct Nodo derecha = {7, NULL, NULL};
    const struct Nodo raiz = {4, &izquierda, &derecha};
    recorrer(NULL, INORDEN);
    printf("Preorden:");
    recorrer(&raiz, PREORDEN);
    printf("\nInorden:");
    recorrer(&raiz, INORDEN);
    printf("\nPostorden:");
    recorrer(&raiz, POSTORDEN);
    putchar('\n');
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Preorden: 4 2 7\nInorden: 2 4 7\nPostorden: 2 7 4\n","stderr":"","status":0}

### Árbol binario de búsqueda

**Clave** `arbol-busqueda`

**Definición** Un árbol binario de búsqueda ordena las claves por subárbol. En esta versión, las menores van a la izquierda, las mayores a la derecha y cada clave se guarda una vez.
**Búsqueda** árbol binario de búsqueda, BST, árbol ordenado, altura
**Para recordar** Encontrar o insertar una clave cuesta O(h), donde h es la altura. Sin equilibrio, una secuencia creciente puede producir una cadena de n nodos.
**Ver también** `estructuras-datos/arbol-binario`, `algoritmos/busqueda-binaria`

#### Buscar claves y liberar el árbol

**Clave** `buscar-y-liberar-arbol`
**Perfil** `c17-hosted`
**Objetivo** Inserta cuatro claves, incluida una repetida, comprueba una búsqueda ausente y libera cada nodo en postorden.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

struct Nodo {
    int clave;
    struct Nodo *izquierda;
    struct Nodo *derecha;
};

static bool insertar(struct Nodo **enlace, int clave) {
    while (*enlace != NULL) {
        if (clave == (*enlace)->clave) {
            return true;
        }
        enlace = clave < (*enlace)->clave ? &(*enlace)->izquierda : &(*enlace)->derecha;
    }
    struct Nodo *nuevo = malloc(sizeof *nuevo);
    if (nuevo == NULL) {
        return false;
    }
    *nuevo = (struct Nodo){clave, NULL, NULL};
    *enlace = nuevo;
    return true;
}

static bool contiene(const struct Nodo *nodo, int clave) {
    while (nodo != NULL) {
        if (clave == nodo->clave) {
            return true;
        }
        nodo = clave < nodo->clave ? nodo->izquierda : nodo->derecha;
    }
    return false;
}

static void liberar(struct Nodo *nodo) {
    if (nodo != NULL) {
        liberar(nodo->izquierda);
        liberar(nodo->derecha);
        free(nodo);
    }
}

int main(void) {
    struct Nodo *raiz = NULL;
    if (!insertar(&raiz, 4) || !insertar(&raiz, 2)
        || !insertar(&raiz, 6) || !insertar(&raiz, 6)) {
        liberar(raiz);
        return 1;
    }
    if (raiz->derecha->izquierda != NULL || raiz->derecha->derecha != NULL) {
        liberar(raiz);
        return 1;
    }
    printf("6: %s\n", contiene(raiz, 6) ? "presente" : "ausente");
    printf("3: %s\n", contiene(raiz, 3) ? "presente" : "ausente");
    liberar(raiz);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6: presente\n3: ausente\n","stderr":"","status":0}

### Tabla hash

**Clave** `tabla-hash`

**Definición** Una tabla hash transforma una clave en una posición inicial. Dos claves pueden obtener la misma posición. El sondeo lineal avanza a la siguiente casilla para resolver esa colisión.
**Búsqueda** tabla hash, hashing, colisiones, sondeo lineal, direccionamiento abierto
**Para recordar** El acceso esperado es O(1) con buena dispersión y suficiente espacio libre. Detén el sondeo tras examinar toda la capacidad. Esta versión no borra claves. Si añades borrado, usa marcas o reinserta los elementos afectados para conservar la cadena de búsqueda.
**Ver también** `estructuras-datos/mapas`, `algoritmos/complejidad`

#### Resolver colisiones y detectar una tabla llena

**Clave** `resolver-colisiones`
**Perfil** `c17-hosted`
**Objetivo** Inserta claves que caen en la misma casilla inicial, actualiza una y comprueba una búsqueda ausente y una inserción sin espacio.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

enum {CAPACIDAD = 5};

struct Entrada {
    unsigned clave;
    int valor;
    bool ocupada;
};

static size_t posicion(const struct Entrada *tabla, unsigned clave) {
    for (size_t paso = 0; paso < CAPACIDAD; ++paso) {
        const size_t i = (clave % CAPACIDAD + paso) % CAPACIDAD;
        if (!tabla[i].ocupada || tabla[i].clave == clave) {
            return i;
        }
    }
    return CAPACIDAD;
}

static bool guardar(struct Entrada *tabla, unsigned clave, int valor) {
    const size_t i = posicion(tabla, clave);
    if (i == CAPACIDAD) {
        return false;
    }
    tabla[i] = (struct Entrada){clave, valor, true};
    return true;
}

static bool buscar(const struct Entrada *tabla, unsigned clave, int *valor) {
    const size_t i = posicion(tabla, clave);
    if (i == CAPACIDAD || !tabla[i].ocupada) {
        return false;
    }
    *valor = tabla[i].valor;
    return true;
}

int main(void) {
    struct Entrada tabla[CAPACIDAD] = {0};
    int valor;
    if (!guardar(tabla, 1, 4) || !guardar(tabla, 6, 7)
        || !guardar(tabla, 11, 9) || !guardar(tabla, 6, 12)
        || !buscar(tabla, 6, &valor)) {
        return 1;
    }
    printf("6: %d\n", valor);
    const bool ausente = !buscar(tabla, 16, &valor);
    if (!guardar(tabla, 16, 2) || !guardar(tabla, 21, 3)) {
        return 1;
    }
    printf("Ausente: %s\n", ausente ? "sí" : "no");
    printf("Llena: %s\n", !guardar(tabla, 26, 5) ? "sí" : "no");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6: 12\nAusente: sí\nLlena: sí\n","stderr":"","status":0}

### Conjuntos y multiconjuntos

**Clave** `conjuntos`

**Definición** Un conjunto indica si un valor está presente. Un multiconjunto mantiene además cuántas veces aparece cada valor.
**Búsqueda** conjunto, multiconjunto, set, multiset, pertenencia, frecuencia
**Para recordar** Si las claves son enteros de un rango pequeño, un array de contadores permite consultar presencia y frecuencia en tiempo constante.
**Ver también** `estructuras-datos/mapas`, `estructuras-datos/agrupacion`

#### Distinguir presencia y frecuencia

**Clave** `contar-repeticiones`
**Perfil** `c17-hosted`
**Objetivo** Cuenta las apariciones de cada clave en un rango de 0 a 3 y compara un valor repetido con uno ausente.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

enum {CLAVES = 4};

int main(void) {
    const unsigned datos[] = {2, 0, 2, 1, 2};
    size_t frecuencia[CLAVES] = {0};
    for (size_t i = 0; i < sizeof datos / sizeof datos[0]; ++i) {
        const unsigned clave = datos[i];
        if (clave >= CLAVES) {
            return 1;
        }
        ++frecuencia[clave];
    }
    for (unsigned clave = 2; clave < CLAVES; ++clave) {
        printf("%u: presente=%d frecuencia=%zu\n",
               clave, frecuencia[clave] != 0, frecuencia[clave]);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2: presente=1 frecuencia=3\n3: presente=0 frecuencia=0\n","stderr":"","status":0}

### Mapas y multimapas

**Clave** `mapas`

**Definición** Un mapa asocia cada clave con un valor. Un multimapa puede conservar varios valores para la misma clave.
**Búsqueda** mapa, multimapa, diccionario, asociativo, map, multimap
**Para recordar** Fija la política de las claves repetidas. Este mapa usa el último valor y su multimapa conserva todas las apariciones.
**Ver también** `estructuras-datos/tabla-hash`, `estructuras-datos/agrupacion`

#### Consultar el último valor y todos los asociados

**Clave** `comparar-mapa-y-multimapa`
**Perfil** `c17-hosted`
**Objetivo** Recorre tres pares y compara el último valor de la clave con todos sus valores, en orden de inserción.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

struct Par {
    unsigned clave;
    int valor;
};

static const struct Par *buscar_ultimo(const struct Par *pares, size_t cantidad, unsigned clave) {
    while (cantidad > 0) {
        --cantidad;
        if (pares[cantidad].clave == clave) {
            return &pares[cantidad];
        }
    }
    return NULL;
}

int main(void) {
    const struct Par pares[] = {{1, 4}, {2, 7}, {1, 9}};
    const struct Par *ultimo = buscar_ultimo(pares, 3, 1);
    if (ultimo == NULL || buscar_ultimo(pares, 3, 3) != NULL) {
        return 1;
    }
    printf("Mapa: %d\nMultimapa:", ultimo->valor);
    for (size_t i = 0; i < 3; ++i) {
        if (pares[i].clave == 1) {
            printf(" %d", pares[i].valor);
        }
    }
    putchar('\n');
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Mapa: 9\nMultimapa: 4 9\n","stderr":"","status":0}

### Iteradores y acumuladores

**Clave** `iteradores-acumuladores`

**Definición** Un iterador representa la posición del recorrido. Un acumulador conserva un resumen mientras llegan elementos, como el total o la cantidad visitada.
**Búsqueda** iterador, acumulador, recorrido, reducción, cursor
**Para recordar** Separa el fin del recorrido del valor devuelto. Así puedes procesar ceros y negativos sin confundirlos con un marcador de fin.
**Ver también** `estructuras-datos/agrupacion`, `arrays/indices-recorrido`

#### Acumular valores sin usar sentinelas

**Clave** `recorrer-y-acumular`
**Perfil** `c17-hosted`
**Objetivo** Visita tres valores con un cursor explícito y comprueba que el cero cuenta como un elemento.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

struct Iterador {
    const int *datos;
    size_t cantidad;
    size_t cursor;
};

static bool siguiente(struct Iterador *iterador, int *valor) {
    if (iterador->cursor == iterador->cantidad) {
        return false;
    }
    *valor = iterador->datos[iterador->cursor++];
    return true;
}

int main(void) {
    const int datos[] = {0, 4, -1};
    struct Iterador iterador = {datos, 3, 0};
    int total = 0;
    int actual;
    while (siguiente(&iterador, &actual)) {
        total += actual;
    }
    printf("Elementos: %zu\nTotal: %d\n", iterador.cursor, total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Elementos: 3\nTotal: 3\n","stderr":"","status":0}

### Agrupación

**Clave** `agrupacion`

**Definición** Agrupar reúne elementos con una misma clave. Si solo se necesita un resumen por clave, se puede acumular directamente el conteo, la suma u otra medida.
**Búsqueda** agrupación, group by, agrupar por categoría, agregación, resumen
**Para recordar** Un grupo que acumula cero puede contener filas. Lleva un contador independiente para distinguirlo de un grupo vacío.
**Ver también** `estructuras-datos/iteradores-acumuladores`, `tipos-agregados/arrays-struct`

#### Sumar unidades por categoría

**Clave** `sumar-por-categoria`
**Perfil** `c17-hosted`
**Objetivo** Agrupa cuatro movimientos y distingue una suma de cero de una categoría sin filas.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

enum Categoria {A, B, C, CATEGORIAS};

struct Movimiento {
    enum Categoria categoria;
    int unidades;
};

struct Resumen {
    size_t filas;
    int unidades;
};

int main(void) {
    const struct Movimiento datos[] = {{A, 3}, {B, 5}, {A, -3}, {B, 3}};
    const char *const nombres[] = {"A", "B", "C"};
    struct Resumen grupos[CATEGORIAS] = {0};
    for (size_t i = 0; i < sizeof datos / sizeof datos[0]; ++i) {
        struct Resumen *grupo = &grupos[datos[i].categoria];
        ++grupo->filas;
        grupo->unidades += datos[i].unidades;
    }
    for (size_t i = 0; i < CATEGORIAS; ++i) {
        printf("%s: %zu filas, %d unidades\n", nombres[i], grupos[i].filas, grupos[i].unidades);
    }
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"A: 2 filas, 0 unidades\nB: 2 filas, 8 unidades\nC: 0 filas, 0 unidades\n","stderr":"","status":0}

### Tipos genéricos mediante `void *` y callbacks

**Clave** `tipos-genericos`

**Definición** Una función genérica de C puede recibir un bloque sin conocer el tipo de sus elementos. El llamador proporciona el tamaño de cada elemento y una función que sabe operar sobre el tipo real.
**Búsqueda** void pointer, void *, callback, genéricos en C, predicado, tamaño de elemento
**Para recordar** Para avanzar por bytes, convierte la dirección a unsigned char *. El callback interpreta el elemento con el tipo que corresponde al array original.
**Ver también** `punteros/void-pointer`, `punteros/punteros-funciones`

#### Contar con un predicado genérico

**Clave** `recorrer-con-callback`
**Perfil** `c17-hosted`
**Objetivo** Pasa un array de enteros y otro de registros a la misma función, cada uno con su tamaño y su predicado.
**Requisitos** Compilador con soporte C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

typedef bool (*Predicado)(const void *elemento);

static size_t contar(const void *array, size_t cantidad, size_t ancho, Predicado cumple) {
    const unsigned char *bytes = array;
    size_t total = 0;
    for (size_t i = 0; i < cantidad; ++i) {
        if (cumple(bytes + i * ancho)) {
            ++total;
        }
    }
    return total;
}

struct Pedido {
    unsigned id;
    int saldo;
};

static bool positivo(const void *elemento) {
    const int *valor = elemento;
    return *valor > 0;
}

static bool con_saldo(const void *elemento) {
    const struct Pedido *pedido = elemento;
    return pedido->saldo != 0;
}

int main(void) {
    const int enteros[] = {-1, 7, 0, 3};
    const struct Pedido pedidos[] = {{103, 0}, {101, 8}};
    printf("Enteros positivos: %zu\n", contar(enteros, 4, sizeof enteros[0], positivo));
    printf("Pedidos con saldo: %zu\n", contar(pedidos, 2, sizeof pedidos[0], con_saldo));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Enteros positivos: 2\nPedidos con saldo: 1\n","stderr":"","status":0}


## Proyectos prácticos

**Clave** `proyectos-practicos`

### Definición

**Clave** `definicion`

**Definición** Un proyecto combina varias tareas con contratos propios. Separar los datos, los cálculos y la salida permite comprobar cada parte sin depender del programa completo.
**Búsqueda** proyectos prácticos, ejercicios integradores, cálculo e informe
**Para recordar** Empieza por una función que reciba datos y devuelva un resultado. Decide después cómo leer los datos y mostrar ese resultado.
**Ver también** `proyectos-practicos/estadisticas-inventario`, `compilacion-proyectos/definicion`

#### Calcular un importe antes de mostrarlo

**Clave** `separar-calculo-y-salida`
**Perfil** `c17-hosted`
**Objetivo** Calcula el importe de tres unidades en una función y muestra el resultado desde main.
**Requisitos** Compilador C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stdio.h>

static long importe(int unidades, long precio_centavos) {
    return unidades * precio_centavos;
}

int main(void) {
    const long subtotal = importe(3, 250);
    printf("Subtotal: %ld centavos\n", subtotal);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Subtotal: 750 centavos\n","stderr":"","status":0}

### Estadísticas de inventario

**Clave** `estadisticas-inventario`

**Definición** Un resumen de inventario recorre las existencias y acumula unidades, valor y productos agotados.
**Búsqueda** estadísticas de inventario, existencias, valor total, centavos, productos agotados
**Para recordar** Multiplica las unidades por el precio en centavos. Convierte un operando a `long long` antes de multiplicar y usa un acumulador del mismo tipo.
**Ver también** `tipos-agregados/arrays-struct`, `proyectos-practicos/inventario-persistente`

#### Resumir el inventario de cinco productos

**Clave** `resumir-semilla`
**Perfil** `c17-hosted`
**Objetivo** Obtén el total de unidades, el valor en centavos y el número de productos sin existencias a partir de cinco registros autocontenidos.
**Requisitos** Compilador C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

struct Producto {
    int unidades;
    long precio_centavos;
};

int main(void) {
    const struct Producto datos[] = {{12, 500}, {4, 2500}, {0, 300}, {7, 1200}, {12, 800}};
    const size_t cantidad = sizeof datos / sizeof datos[0];
    long long unidades = 0;
    long long total_centavos = 0;
    size_t agotados = 0;

    for (size_t i = 0; i < cantidad; ++i) {
        unidades += datos[i].unidades;
        total_centavos += (long long)datos[i].unidades * datos[i].precio_centavos;
        agotados += datos[i].unidades == 0;
    }
    printf("productos=%zu\nunidades=%lld\ntotal_centavos=%lld\nagotados=%zu\n",
           cantidad, unidades, total_centavos, agotados);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n","stderr":"","status":0}

### Inventario persistente modular

**Clave** `inventario-persistente`

**Definición** Un proyecto modular combina una cabecera pública, una implementación, un programa principal y sus pruebas. Aquí la implementación carga un inventario, lo ordena por ID y guarda una copia validada.
**Búsqueda** inventario persistente modular, proyecto inventario C, guardar inventario, Makefile, inventario_cargar, inventario_guardar
**Para recordar** Cada fila contiene ID positivo y único, nombre de 1 a 31 bytes, unidades entre 0 y 10 000 y precio entre 0 y 100 000 centavos. Los campos se separan con punto y coma. Ante un dato inválido, el programa conserva el archivo de destino. Para actualizarlo escribe primero un temporal hermano y luego lo renombra.
**Ver también** `proyectos-practicos/estadisticas-inventario`, `compilacion-proyectos/make`, `depuracion/pruebas-assert`

#### Cargar, validar y guardar un inventario

**Clave** `inventario`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta las pruebas de carga, duplicados, orden, fallo de reserva y guardado. Después genera build/resultado.txt. Para comprobar el diagnóstico, cambia el argumento de entrada a datos/invalido.txt.
**Requisitos** GCC o Clang con C17, biblioteca estándar y una terminal POSIX con mktemp. El comando usa Make cuando está disponible.
**Archivo** `src/main.c`
**Archivos de entrada** ["datos/inventario.txt","datos/invalido.txt"]
**Archivos esperados** {"build/resultado.txt":"101;Cuaderno;4;2500\n102;Regla;7;1200\n103;Lapiz;12;500\n104;Lapiz color;12;800\n105;Goma;0;300\n"}

```c
#include "inventario.h"

#include <stdio.h>
#include <stdlib.h>

static const char *diagnostico(EstadoInventario estado) {
    switch (estado) {
        case INVENTARIO_IO: return "error de lectura";
        case INVENTARIO_FORMATO: return "registro inválido";
        case INVENTARIO_DUPLICADO: return "ID duplicado";
        case INVENTARIO_MEMORIA: return "memoria insuficiente";
        case INVENTARIO_OK: return "sin error";
    }
    return "error desconocido";
}

int main(int argc, char **argv) {
    if (argc != 3) {
        fputs("Uso: inventario ENTRADA SALIDA\n", stderr);
        return EXIT_FAILURE;
    }

    Inventario inventario = {0};
    size_t linea;
    const EstadoInventario estado = inventario_cargar(&inventario, argv[1], &linea);
    if (estado != INVENTARIO_OK) {
        fprintf(stderr, "%s:%zu: %s\n", argv[1], linea, diagnostico(estado));
        return EXIT_FAILURE;
    }

    Totales totales;
    inventario_ordenar(&inventario, false);
    if (!inventario_total(&inventario, &totales) || !inventario_guardar(&inventario, argv[2])) {
        fprintf(stderr, "%s: no se pudo guardar el inventario\n", argv[2]);
        inventario_liberar(&inventario);
        return EXIT_FAILURE;
    }
    printf("productos=%zu\nunidades=%lld\ntotal_centavos=%lld\nagotados=%zu\n",
           inventario.longitud, totales.unidades, totales.total_centavos, totales.agotados);
    inventario_liberar(&inventario);
    return EXIT_SUCCESS;
}
```

```c include/inventario.h
#ifndef INVENTARIO_H
#define INVENTARIO_H

#include <stdbool.h>
#include <stddef.h>

typedef struct {
    int id;
    char nombre[32];
    int unidades;
    long precio_centavos;
} Producto;

typedef struct {
    Producto *productos;
    size_t longitud;
    size_t capacidad;
} Inventario;

typedef struct {
    long long unidades;
    long long total_centavos;
    size_t agotados;
} Totales;

typedef enum {
    INVENTARIO_OK,
    INVENTARIO_IO,
    INVENTARIO_FORMATO,
    INVENTARIO_DUPLICADO,
    INVENTARIO_MEMORIA
} EstadoInventario;

/* Inicializa Inventario con {0}. Una carga fallida conserva el contenido actual. */
EstadoInventario inventario_cargar(Inventario *inventario, const char *ruta, size_t *linea);
const Producto *inventario_buscar(const Inventario *inventario, int id);
void inventario_ordenar(Inventario *inventario, bool por_unidades);
bool inventario_total(const Inventario *inventario, Totales *totales);
bool inventario_guardar(const Inventario *inventario, const char *ruta);
void inventario_liberar(Inventario *inventario);

#ifdef INVENTARIO_PRUEBA
void inventario_limitar_reservas(size_t permitidas);
#endif

#endif
```

```c src/inventario.c
#include "inventario.h"

#include <limits.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifdef INVENTARIO_PRUEBA
static size_t reservas_permitidas = SIZE_MAX;

void inventario_limitar_reservas(size_t permitidas) {
    reservas_permitidas = permitidas;
}
#endif

void inventario_liberar(Inventario *inventario) {
    free(inventario->productos);
    *inventario = (Inventario){0};
}

const Producto *inventario_buscar(const Inventario *inventario, int id) {
    for (size_t i = 0; i < inventario->longitud; ++i) {
        if (inventario->productos[i].id == id) {
            return &inventario->productos[i];
        }
    }
    return NULL;
}

static bool asegurar_espacio(Inventario *inventario) {
    if (inventario->longitud < inventario->capacidad) {
        return true;
    }
    const size_t limite = SIZE_MAX / sizeof *inventario->productos;
    if (inventario->capacidad > limite / 2) {
        return false;
    }
    const size_t capacidad = inventario->capacidad == 0 ? 4 : inventario->capacidad * 2;
    if (capacidad > limite) {
        return false;
    }
#ifdef INVENTARIO_PRUEBA
    if (reservas_permitidas == 0) {
        return false;
    }
    if (reservas_permitidas != SIZE_MAX) {
        --reservas_permitidas;
    }
#endif
    Producto *ampliado = realloc(inventario->productos, capacidad * sizeof *ampliado);
    if (ampliado == NULL) {
        return false;
    }
    inventario->productos = ampliado;
    inventario->capacidad = capacidad;
    return true;
}

static bool decimal(const char *texto, long maximo, long *resultado) {
    if (*texto == '\0') {
        return false;
    }
    long valor = 0;
    for (; *texto != '\0'; ++texto) {
        const int digito = *texto - '0';
        if (digito < 0 || digito > 9 || valor > (maximo - digito) / 10) {
            return false;
        }
        valor = valor * 10 + digito;
    }
    *resultado = valor;
    return true;
}

static bool leer_producto(char *texto, Producto *producto) {
    char *campos[4] = {texto};
    for (size_t i = 1; i < 4; ++i) {
        char *separador = strchr(campos[i - 1], ';');
        if (separador == NULL) {
            return false;
        }
        *separador = '\0';
        campos[i] = separador + 1;
    }
    long id;
    long unidades;
    long precio;
    const size_t longitud = strlen(campos[1]);
    if (!decimal(campos[0], INT_MAX, &id) || id == 0 || longitud == 0
        || longitud >= sizeof producto->nombre || !decimal(campos[2], 10000, &unidades)
        || !decimal(campos[3], 100000, &precio)) {
        return false;
    }
    for (size_t i = 0; i < longitud; ++i) {
        const unsigned char letra = (unsigned char)campos[1][i];
        if (letra < 32 || letra == 127) {
            return false;
        }
    }
    *producto = (Producto){.id = (int)id, .unidades = (int)unidades, .precio_centavos = precio};
    memcpy(producto->nombre, campos[1], longitud + 1);
    return true;
}

static EstadoInventario leer_linea(FILE *archivo, char *texto, size_t capacidad, bool *hay_linea) {
    size_t longitud = 0;
    int caracter;
    while ((caracter = fgetc(archivo)) != EOF && caracter != '\n') {
        if (caracter == '\0' || longitud + 1 == capacidad) {
            return INVENTARIO_FORMATO;
        }
        texto[longitud++] = (char)caracter;
    }
    if (ferror(archivo)) {
        return INVENTARIO_IO;
    }
    texto[longitud] = '\0';
    *hay_linea = longitud > 0 || caracter == '\n';
    return INVENTARIO_OK;
}

EstadoInventario inventario_cargar(Inventario *inventario, const char *ruta, size_t *linea) {
    *linea = 0;
    FILE *archivo = fopen(ruta, "rb");
    if (archivo == NULL) {
        return INVENTARIO_IO;
    }
    Inventario nuevo = {0};
    EstadoInventario estado;
    for (size_t numero = 1; ; ++numero) {
        char texto[sizeof(int) * CHAR_BIT + 48];
        bool hay_linea;
        estado = leer_linea(archivo, texto, sizeof texto, &hay_linea);
        if (estado == INVENTARIO_OK && !hay_linea) {
            break;
        }
        *linea = numero;
        if (estado != INVENTARIO_OK) {
            break;
        }
        Producto producto;
        if (!leer_producto(texto, &producto)) {
            estado = INVENTARIO_FORMATO;
            break;
        }
        if (inventario_buscar(&nuevo, producto.id) != NULL) {
            estado = INVENTARIO_DUPLICADO;
            break;
        }
        if (!asegurar_espacio(&nuevo)) {
            estado = INVENTARIO_MEMORIA;
            break;
        }
        nuevo.productos[nuevo.longitud++] = producto;
    }
    if (fclose(archivo) != 0 && estado == INVENTARIO_OK) {
        estado = INVENTARIO_IO;
    }
    if (estado == INVENTARIO_OK) {
        inventario_liberar(inventario);
        *inventario = nuevo;
    } else {
        inventario_liberar(&nuevo);
    }
    return estado;
}

static int por_id(const void *a, const void *b) {
    const Producto *izq = a;
    const Producto *der = b;
    return (izq->id > der->id) - (izq->id < der->id);
}

static int por_existencias(const void *a, const void *b) {
    const Producto *izq = a;
    const Producto *der = b;
    if (izq->unidades == der->unidades) {
        return por_id(a, b);
    }
    return (izq->unidades > der->unidades) - (izq->unidades < der->unidades);
}

void inventario_ordenar(Inventario *inventario, bool por_unidades) {
    if (inventario->longitud > 1) {
        qsort(inventario->productos, inventario->longitud, sizeof *inventario->productos,
              por_unidades ? por_existencias : por_id);
    }
}

bool inventario_total(const Inventario *inventario, Totales *totales) {
    Totales suma = {0};
    for (size_t i = 0; i < inventario->longitud; ++i) {
        const Producto *producto = &inventario->productos[i];
        const long long importe = (long long)producto->unidades * producto->precio_centavos;
        if (suma.total_centavos > LLONG_MAX - importe || suma.unidades > LLONG_MAX - producto->unidades) {
            return false;
        }
        suma.total_centavos += importe;
        suma.unidades += producto->unidades;
        suma.agotados += producto->unidades == 0;
    }
    *totales = suma;
    return true;
}

bool inventario_guardar(const Inventario *inventario, const char *ruta) {
    const size_t longitud = strlen(ruta);
    const char sufijo[] = ".tmp";
    if (longitud > SIZE_MAX - sizeof sufijo) {
        return false;
    }
    char *temporal = malloc(longitud + sizeof sufijo);
    if (temporal == NULL) {
        return false;
    }
    memcpy(temporal, ruta, longitud);
    memcpy(temporal + longitud, sufijo, sizeof sufijo);

    FILE *archivo = fopen(temporal, "wbx");
    if (archivo == NULL) {
        free(temporal);
        return false;
    }
    bool escrito = true;
    for (size_t i = 0; i < inventario->longitud; ++i) {
        const Producto *p = &inventario->productos[i];
        if (fprintf(archivo, "%d;%s;%d;%ld\n", p->id, p->nombre, p->unidades, p->precio_centavos) < 0) {
            escrito = false;
            break;
        }
    }
    if (fclose(archivo) != 0) {
        escrito = false;
    }
    const bool guardado = escrito && rename(temporal, ruta) == 0;
    if (!guardado) {
        remove(temporal);
    }
    free(temporal);
    return guardado;
}
```

```c tests/test_inventario.c
#include "inventario.h"

#include <assert.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

static void ruta_en(char *ruta, size_t capacidad, const char *directorio, const char *nombre) {
    const int longitud = snprintf(ruta, capacidad, "%s/%s", directorio, nombre);
    assert(longitud >= 0 && (size_t)longitud < capacidad);
}

static void escribir(const char *ruta, const void *contenido, size_t bytes) {
    FILE *archivo = fopen(ruta, "wbx");
    assert(archivo != NULL);
    assert(fwrite(contenido, 1, bytes, archivo) == bytes);
    assert(fclose(archivo) == 0);
}

static void comprobar_semilla(Inventario *inventario) {
    Totales total;
    assert(inventario->longitud == 5 && inventario->capacidad >= 5);
    assert(inventario_total(inventario, &total));
    assert(total.unidades == 35 && total.total_centavos == 34000 && total.agotados == 1);

    const Producto *regla = inventario_buscar(inventario, 102);
    assert(regla != NULL && strcmp(regla->nombre, "Regla") == 0);
    assert(inventario_buscar(inventario, 999) == NULL);
    inventario_ordenar(inventario, true);
    const int orden_unidades[] = {105, 101, 102, 103, 104};
    for (size_t i = 0; i < inventario->longitud; ++i) {
        assert(inventario->productos[i].id == orden_unidades[i]);
    }
    inventario_ordenar(inventario, false);
    for (size_t i = 0; i < inventario->longitud; ++i) {
        assert(inventario->productos[i].id == 101 + (int)i);
    }
}

static void comprobar_formatos(const char *directorio, Inventario *inventario) {
    char ruta[512];
    size_t linea;
    const struct {
        const char *texto;
        EstadoInventario estado;
    } casos[] = {
        {"9;Ok;1;2\n9;Duplicado;2;3\n", INVENTARIO_DUPLICADO},
        {"9;Ok;1;2\n0;Id cero;1;2\n", INVENTARIO_FORMATO},
        {"9;Ok;1;2\n3;Excede;10001;4\n", INVENTARIO_FORMATO},
        {"9;Ok;1;2\n3;Excede;1;100001\n", INVENTARIO_FORMATO},
        {"9;Ok;1;2\n3;Nombre demasiado largo para el campo;1;4\n", INVENTARIO_FORMATO},
        {"9;Ok;1;2\n3;Otro;1;2;5\n", INVENTARIO_FORMATO},
    };
    for (size_t i = 0; i < sizeof casos / sizeof casos[0]; ++i) {
        char nombre[32];
        snprintf(nombre, sizeof nombre, "entrada-%zu.txt", i);
        ruta_en(ruta, sizeof ruta, directorio, nombre);
        escribir(ruta, casos[i].texto, strlen(casos[i].texto));
        assert(inventario_cargar(inventario, ruta, &linea) == casos[i].estado && linea == 2);
        assert(inventario->longitud == 5);
    }

    const char binario[] = "1;A\0B;2;3\n";
    ruta_en(ruta, sizeof ruta, directorio, "binario.txt");
    escribir(ruta, binario, sizeof binario - 1);
    assert(inventario_cargar(inventario, ruta, &linea) == INVENTARIO_FORMATO && linea == 1);

    assert(inventario_cargar(inventario, "datos/invalido.txt", &linea) == INVENTARIO_FORMATO && linea == 1);
    inventario_limitar_reservas(1);
    assert(inventario_cargar(inventario, "datos/inventario.txt", &linea) == INVENTARIO_MEMORIA && linea == 5);
    inventario_limitar_reservas(SIZE_MAX);
    comprobar_semilla(inventario);
}

static void comprobar_guardado(const char *directorio, const Inventario *inventario) {
    char salida[512];
    char temporal[512];
    ruta_en(salida, sizeof salida, directorio, "resultado.txt");
    ruta_en(temporal, sizeof temporal, directorio, "resultado.txt.tmp");
    escribir(salida, "anterior\n", 9);
    escribir(temporal, "ocupado\n", 8);
    assert(!inventario_guardar(inventario, salida));

    char contenido[10];
    FILE *archivo = fopen(salida, "rb");
    assert(archivo != NULL);
    assert(fread(contenido, 1, sizeof contenido, archivo) == 9);
    assert(memcmp(contenido, "anterior\n", 9) == 0);
    assert(fclose(archivo) == 0);

    assert(remove(temporal) == 0);
    assert(inventario_guardar(inventario, salida));
    assert(fopen(temporal, "rb") == NULL);
}

int main(int argc, char **argv) {
    assert(argc == 2);
    Inventario inventario = {0};
    size_t linea;
    assert(inventario_cargar(&inventario, "datos/inventario.txt", &linea) == INVENTARIO_OK);
    comprobar_semilla(&inventario);
    comprobar_formatos(argv[1], &inventario);
    comprobar_guardado(argv[1], &inventario);

    char ruta[512];
    ruta_en(ruta, sizeof ruta, argv[1], "sin-salto.txt");
    const char fila[] = "1;Limite;10000;100000";
    escribir(ruta, fila, sizeof fila - 1);
    assert(inventario_cargar(&inventario, ruta, &linea) == INVENTARIO_OK);
    Totales total;
    assert(inventario_total(&inventario, &total) && total.total_centavos == 1000000000LL);

    ruta_en(ruta, sizeof ruta, argv[1], "vacio.txt");
    escribir(ruta, "", 0);
    assert(inventario_cargar(&inventario, ruta, &linea) == INVENTARIO_OK);
    assert(inventario.longitud == 0 && inventario_buscar(&inventario, 1) == NULL);
    assert(inventario_total(&inventario, &total) && total.unidades == 0
           && total.total_centavos == 0 && total.agotados == 0);
    inventario_ordenar(&inventario, true);
    inventario_liberar(&inventario);
    inventario_liberar(&inventario);
    assert(inventario.productos == NULL && inventario.capacidad == 0);
    return 0;
}
```

```makefile Makefile
CC ?= cc
BUILD ?= build
ESTRICTO = -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude

.PHONY: all test clean
all: $(BUILD)/inventario

$(BUILD):
	mkdir -p $@

$(BUILD)/main.o: src/main.c include/inventario.h | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) $(ESTRICTO) -c $< -o $@

$(BUILD)/inventario.o: src/inventario.c include/inventario.h | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) $(ESTRICTO) -c $< -o $@

$(BUILD)/inventario: $(BUILD)/main.o $(BUILD)/inventario.o
	$(CC) $(CFLAGS) $(LDFLAGS) $^ -o $@

$(BUILD)/test_inventario: tests/test_inventario.c src/inventario.c include/inventario.h | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) $(ESTRICTO) -UNDEBUG -DINVENTARIO_PRUEBA tests/test_inventario.c src/inventario.c $(LDFLAGS) -o $@

test: $(BUILD)/test_inventario
	@prueba=$$(mktemp -d "$(BUILD)/prueba.XXXXXX") || exit 1; \
	    trap 'rm -rf -- "$$prueba"' 0; \
	    $(BUILD)/test_inventario "$$prueba"

clean:
	rm -f -- "$(BUILD)/inventario" "$(BUILD)/test_inventario" "$(BUILD)/main.o" "$(BUILD)/inventario.o"
```

```bash
if command -v make >/dev/null; then
    make -s all test
else
    mkdir -p build &&
        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude \
            src/main.c src/inventario.c -o build/inventario &&
        cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -Iinclude -DINVENTARIO_PRUEBA \
            tests/test_inventario.c src/inventario.c -o build/test_inventario &&
        prueba=$(mktemp -d build/prueba.XXXXXX) &&
        (trap 'rm -rf -- "$prueba"' 0; ./build/test_inventario "$prueba")
fi &&
    ./build/inventario datos/inventario.txt build/resultado.txt
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n","stderr":"","status":0}

### Frecuencias de palabras

**Clave** `frecuencias-palabras`

**Definición** Un contador de frecuencias lee palabras, registra cuántas veces aparece cada una y ordena las claves al mostrar el resumen.
**Búsqueda** frecuencias de palabras, contar palabras, tokens, multiconjunto, archivo de texto
**Para recordar** Esta versión separa por espacios en blanco, conserva mayúsculas y puntuación y ordena por bytes. Admite hasta 32 palabras distintas de 31 bytes cada una.
**Ver también** `estructuras-datos/conjuntos`, `archivos/texto-lineas`

#### Contar palabras de un archivo

**Clave** `contar-palabras`
**Perfil** `c17-hosted`
**Objetivo** Lee los datos de práctica y muestra cada palabra y su frecuencia en orden lexicográfico.
**Requisitos** Compilador C17, biblioteca estándar y una terminal POSIX.
**Archivo** `main.c`
**Archivos de entrada** ["datos/palabras.txt"]

```c
#include <ctype.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum {CAPACIDAD = 32, TEXTO = 32};

struct Frecuencia {
    char palabra[TEXTO];
    size_t veces;
};

static int siguiente(FILE *entrada, char palabra[TEXTO]) {
    int c;
    do {
        c = fgetc(entrada);
    } while (c != EOF && isspace((unsigned char)c));
    if (c == EOF) {
        return ferror(entrada) ? -1 : 0;
    }

    size_t longitud = 0;
    do {
        if (c == '\0' || longitud == TEXTO - 1) {
            return -1;
        }
        palabra[longitud++] = (char)c;
        c = fgetc(entrada);
    } while (c != EOF && !isspace((unsigned char)c));
    palabra[longitud] = '\0';
    return ferror(entrada) ? -1 : 1;
}

static bool registrar(struct Frecuencia *datos, size_t *usados, const char *palabra) {
    size_t i = 0;
    while (i < *usados && strcmp(datos[i].palabra, palabra) != 0) {
        ++i;
    }
    if (i == *usados) {
        if (*usados == CAPACIDAD) {
            return false;
        }
        memcpy(datos[i].palabra, palabra, strlen(palabra) + 1);
        datos[i].veces = 0;
        ++*usados;
    }
    if (datos[i].veces == SIZE_MAX) {
        return false;
    }
    ++datos[i].veces;
    return true;
}

static int por_palabra(const void *a, const void *b) {
    const struct Frecuencia *izq = a;
    const struct Frecuencia *der = b;
    return strcmp(izq->palabra, der->palabra);
}

int main(void) {
    FILE *entrada = fopen("datos/palabras.txt", "rb");
    if (entrada == NULL) {
        fputs("No se pudo abrir datos/palabras.txt\n", stderr);
        return EXIT_FAILURE;
    }
    struct Frecuencia datos[CAPACIDAD];
    size_t usados = 0;
    char palabra[TEXTO];
    int estado;
    while ((estado = siguiente(entrada, palabra)) > 0) {
        if (!registrar(datos, &usados, palabra)) {
            estado = -1;
            break;
        }
    }
    if (fclose(entrada) != 0 || estado < 0) {
        fputs("No se pudieron contar las palabras\n", stderr);
        return EXIT_FAILURE;
    }
    qsort(datos, usados, sizeof datos[0], por_palabra);
    for (size_t i = 0; i < usados; ++i) {
        printf("%s=%zu\n", datos[i].palabra, datos[i].veces);
    }
    return EXIT_SUCCESS;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"array=1\nc=2\nmemoria=2\n","stderr":"","status":0}


## C moderno

**Clave** `c-moderno`

### Definición

**Clave** `definicion`

**Definición** C99, C11, C17 y C23 son ediciones del mismo lenguaje. Cada edición define qué sintaxis y qué interfaces de biblioteca puede usar un programa conforme.
**Búsqueda** C moderno, C99, C11, C17, C23, edición, versión
**Para recordar** Selecciona el estándar al compilar. Comprueba por separado el soporte de la sintaxis y el de las cabeceras de la biblioteca.
**Ver también** `c-moderno/version-deteccion`, `introduccion/estandares`

#### Identificar un modo C17 o posterior

**Clave** `reconocer-c17`
**Perfil** `c17-hosted`
**Objetivo** Comprueba la macro de versión en una compilación C17.
**Requisitos** Compilador y biblioteca estándar con soporte C17.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201710L
    puts("Modo C17 o posterior");
    return 0;
#else
    return 1;
#endif
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Modo C17 o posterior\n","stderr":"","status":0}

### Cambios de C99

**Clave** `c99`

**Definición** C99 incorporó, entre otros cambios, comentarios de línea, declaraciones dentro del bucle for, inicializadores designados y la cabecera stdint.h.
**Búsqueda** C99, inicializadores designados, declarar en for, comentario doble barra, stdint.h
**Para recordar** Un inicializador designado nombra el miembro o índice que se inicializa. Los elementos omitidos de un agregado se inicializan a cero.
**Ver también** `arrays/inicializadores-designados`, `tipos-datos/enteros-ancho-fijo`

#### Inicializar dos posiciones y recorrer un array

**Clave** `usar-c99`
**Perfil** `c99-hosted`
**Objetivo** Compila en modo C99 y suma un array con dos posiciones inicializadas.
**Requisitos** Compilador y biblioteca estándar con soporte C99.
**Archivo** `main.c`

```c
#include <stddef.h>
#include <stdio.h>

int main(void) {
    const int datos[4] = {[0] = 4, [3] = 5};
    int total = 0;
    // Las posiciones intermedias valen cero.
    for (size_t i = 0; i < sizeof datos / sizeof datos[0]; ++i) {
        total += datos[i];
    }
    printf("Total: %d\n", total);
    return 0;
}
```

```bash
cc -std=c99 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Total: 9\n","stderr":"","status":0}

### Selección genérica `_Generic`

**Clave** `generic`

**Definición** La selección genérica de C11 elige una expresión según el tipo de la expresión de control. Se decide durante la compilación.
**Búsqueda** _Generic, C11, selección genérica, despacho por tipo
**Para recordar** La expresión de control no se evalúa. Una macro puede aprovecharlo para elegir la función y después evaluar el argumento en la llamada.
**Ver también** `estructuras-datos/tipos-genericos`, `c-moderno/c23-inferencia`

#### Elegir una etiqueta a partir del tipo

**Clave** `elegir-segun-tipo`
**Perfil** `c11-hosted`
**Objetivo** Imprime etiquetas distintas para un int, un double y un puntero.
**Requisitos** Compilador y biblioteca estándar con soporte C11.
**Archivo** `main.c`

```c
#include <stdio.h>

#define TIPO(valor) _Generic((valor), int: "int", double: "double", default: "otro")

int main(void) {
    int unidades = 3;
    printf("%s %s %s\n", TIPO(unidades), TIPO(2.5), TIPO(&unidades));
    return 0;
}
```

```bash
cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"int double otro\n","stderr":"","status":0}

### `_Static_assert`

**Clave** `static-assert`

**Definición** La aserción estática de C11 exige que una expresión constante entera sea verdadera. Si es falsa, el compilador emite un diagnóstico.
**Búsqueda** _Static_assert, C11, invariante de compilación, aserción estática
**Para recordar** Úsala para comprobar una propiedad conocida al compilar. Las entradas que llegan al ejecutar requieren una comprobación en tiempo de ejecución.
**Ver también** `c-moderno/c23-constantes`, `depuracion/pruebas-assert`

#### Exigir una capacidad potencia de dos

**Clave** `comprobar-capacidad-estatica`
**Perfil** `c11-hosted`
**Objetivo** Compila el valor 8. Cambia la capacidad a 7 para obtener el mensaje de la aserción.
**Requisitos** Compilador y biblioteca estándar con soporte C11.
**Archivo** `main.c`

```c
#include <stdio.h>

enum {CAPACIDAD = 8};
_Static_assert(CAPACIDAD > 0 && (CAPACIDAD & (CAPACIDAD - 1)) == 0,
               "La capacidad debe ser potencia de dos");

int main(void) {
    printf("Capacidad: %d\n", CAPACIDAD);
    return 0;
}
```

```bash
cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Capacidad: 8\n","stderr":"","status":0}

### `_Alignas` y almacenamiento alineado

**Clave** `alignas`

**Definición** El especificador _Alignas de C11 solicita una alineación para un objeto o un miembro. _Alignof consulta la alineación de un tipo.
**Búsqueda** _Alignas, alignas, _Alignof, C11, alineación, almacenamiento alineado
**Para recordar** La alineación solicitada debe estar soportada por el destino y no puede debilitar el requisito natural del objeto.
**Ver también** `tipos-agregados/alineacion-padding`, `tipos-agregados/offsetof-alignof`

#### Pedir y comprobar una alineación mínima

**Clave** `alinear-bloque`
**Perfil** `c11-hosted`
**Objetivo** Solicita una alineación de 16 bytes para un miembro y comprueba la alineación del tipo que lo contiene.
**Requisitos** Compilador y biblioteca estándar con soporte C11.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Bloque {
    _Alignas(16) unsigned char datos[16];
};

_Static_assert(_Alignof(struct Bloque) >= 16, "Alineación insuficiente");

int main(void) {
    puts("Alineación válida");
    return 0;
}
```

```bash
cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Alineación válida\n","stderr":"","status":0}

### C23: `bool`, `nullptr`

**Clave** `c23-bool-nullptr`

**Definición** C23 incorpora bool, true y false como palabras clave, y nullptr como constante de puntero nulo. En C99 a C17, stdbool.h proporciona los nombres booleanos como macros.
**Búsqueda** C23, bool, true, false, nullptr, puntero nulo, stdbool.h
**Para recordar** Comprueba que el puntero apunta a un objeto válido antes de desreferenciarlo. nullptr expresa un valor nulo sin escribir una constante entera.
**Ver también** `tipos-datos/bool`, `punteros/null`

#### Comprobar un puntero nulo con C23

**Clave** `usar-nullptr`
**Perfil** `c23-hosted`
**Objetivo** Usa las palabras clave de C23 y toma una decisión sin desreferenciar el puntero.
**Requisitos** GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    const int *dato = nullptr;
    const bool ausente = dato == nullptr;
    puts(ausente ? "Puntero nulo" : "Puntero presente");
    return 0;
}
```

```bash
cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Puntero nulo\n","stderr":"","status":0}

### C23: `typeof`, `typeof_unqual`, `auto`

**Clave** `c23-inferencia`

**Definición** C23 permite escribir el tipo de una expresión con typeof y obtenerlo sin sus calificadores de nivel superior con typeof_unqual. En una definición de objeto, auto puede inferir el tipo a partir del inicializador.
**Búsqueda** C23, typeof, typeof_unqual, auto, inferencia, calificadores
**Para recordar** typeof conserva el const del objeto de ejemplo. typeof_unqual permite una copia que sí se puede modificar.
**Ver también** `variables-constantes/const`, `variables-constantes/auto-register`

#### Inferir tipos y conservar o quitar const

**Clave** `inferir-tipo-c23`
**Perfil** `c23-hosted`
**Objetivo** Crea una copia constante, otra modificable y un total con tipo inferido.
**Requisitos** GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    const int base = 6;
    typeof(base) copia = base;
    typeof_unqual(base) cantidad = copia;
    cantidad += 4;
    auto total = cantidad + 2;
    printf("%d %d %d\n", copia, cantidad, total);
    return 0;
}
```

```bash
cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6 10 12\n","stderr":"","status":0}

### C23: `constexpr` y `static_assert`

**Clave** `c23-constantes`

**Definición** C23 permite declarar ciertos objetos con constexpr y usar su valor en expresiones constantes. static_assert es la grafía sin guion bajo de la aserción estática.
**Búsqueda** C23, constexpr, static_assert, constante, comprobación al compilar
**Para recordar** constexpr se aplica a objetos en C23. Un valor conocido al compilar permite comprobar una relación entre constantes antes de ejecutar el programa.
**Ver también** `c-moderno/static-assert`, `variables-constantes/constantes-simbolicas`

#### Verificar una capacidad constexpr

**Clave** `comprobar-constexpr`
**Perfil** `c23-hosted`
**Objetivo** Usa dos objetos constexpr y comprueba su relación mediante una aserción estática.
**Requisitos** GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.
**Archivo** `main.c`

```c
#include <stdio.h>

constexpr int filas = 2;
constexpr int columnas = 4;
static_assert(filas * columnas == 8);

int main(void) {
    printf("Celdas: %d\n", filas * columnas);
    return 0;
}
```

```bash
cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Celdas: 8\n","stderr":"","status":0}

### C23: literales binarios y separadores de dígitos

**Clave** `c23-literales`

**Definición** C23 admite el prefijo 0b o 0B para enteros binarios y el apóstrofo como separador entre dígitos. El separador no altera el valor del literal.
**Búsqueda** C23, literal binario, 0b, separador de dígitos, apóstrofo
**Para recordar** La base del literal es una decisión del código fuente. El formato de printf decide cómo se representa el valor en la salida.
**Ver también** `tipos-datos/bases-numericas`, `operadores/bit-a-bit`

#### Mostrar el valor de dos literales C23

**Clave** `leer-literales-c23`
**Perfil** `c23-hosted`
**Objetivo** Escribe una máscara en binario y un importe con separador de miles y muestra ambos valores en decimal.
**Requisitos** GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
    const unsigned mascara = 0b10'1010u;
    const unsigned long importe = 100'000ul;
    printf("Máscara: %u. Importe: %lu\n", mascara, importe);
    return 0;
}
```

```bash
cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Máscara: 42. Importe: 100000\n","stderr":"","status":0}

### C23: atributos y `#embed`

**Clave** `c23-atributos-embed`

**Definición** Los atributos estándar de C23 añaden información a declaraciones. La directiva #embed incorpora los bytes de un recurso durante el preprocesamiento.
**Búsqueda** C23, #embed, embed, atributos, maybe_unused, bytes, recurso binario
**Para recordar** Incluye el archivo antes de compilar. Los bytes forman parte del programa y el ejecutable puede utilizarlos aunque el archivo original no esté presente.
**Ver también** `preprocesador/include`, `archivos/serializacion`

#### Incorporar cuatro bytes a un array

**Clave** `incorporar-recurso`
**Perfil** `c23-hosted`
**Objetivo** Incorpora los cuatro bytes de medidas.bin y comprueba el primero y el último.
**Requisitos** GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.
**Archivo** `main.c`
**Archivos de entrada** ["datos/medidas.bin"]

```c
#include <stdio.h>

[[maybe_unused]] static const int version_recurso = 1;
static const unsigned char tabla[] = {
#embed "datos/medidas.bin"
};

int main(void) {
    const size_t cantidad = sizeof tabla;
    printf("Bytes: %zu, primero: %u, último: %u\n", cantidad,
           (unsigned)tabla[0], (unsigned)tabla[cantidad - 1]);
    return 0;
}
```

```bash
cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Bytes: 4, primero: 0, último: 44\n","stderr":"","status":0}

### C23: cambios en biblioteca

**Clave** `c23-biblioteca`

**Definición** C23 añade cabeceras como stdbit.h para utilidades de bits. Un compilador capaz de leer C23 puede trabajar con una biblioteca estándar que todavía carezca de esa cabecera.
**Búsqueda** C23, stdbit.h, stdc_count_ones, libc, __has_include
**Para recordar** Comprueba la cabecera y su versión si dependes de esta API. La receta mantiene una implementación portátil para las bibliotecas que aún no la ofrecen.
**Ver también** `c-moderno/version-deteccion`, `operadores/bit-a-bit`

#### Contar bits con biblioteca o con un recorrido

**Clave** `contar-bits-c23`
**Perfil** `c23-hosted`
**Objetivo** Cuenta los bits activos de 45. Usa stdbit.h de C23 si está disponible y el recorrido de respaldo en los demás casos.
**Requisitos** GCC 15 o Clang 19 en adelante con modo C23. El soporte de biblioteca depende de la libc instalada.
**Archivo** `main.c`

```c
#include <stdio.h>

#if !defined(SIN_STDBIT) && __has_include(<stdbit.h>)
#include <stdbit.h>
#endif

static unsigned contar_unos(unsigned valor) {
#if defined(__STDC_VERSION_STDBIT_H__) && __STDC_VERSION_STDBIT_H__ >= 202311L
    return stdc_count_ones(valor);
#else
    unsigned total = 0;
    while (valor != 0) {
        total += valor & 1u;
        valor >>= 1;
    }
    return total;
#endif
}

int main(void) {
    printf("Bits activos: %u\n", contar_unos(45u));
    return 0;
}
```

```bash
cc -std=c23 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Bits activos: 4\n","stderr":"","status":0}

### Compatibilidad y detección de versión

**Clave** `version-deteccion`

**Definición** El preprocesador expone __STDC_VERSION__ cuando el modo de C declara una edición mediante esa macro. Sirve para seleccionar código según la edición solicitada.
**Búsqueda** __STDC_VERSION__, compatibilidad, detectar versión, C17 201710L, C23 202311L
**Para recordar** La versión anunciada identifica el modo. Para características opcionales, comprueba además la cabecera, un macro específico o la compilación de una prueba pequeña.
**Ver también** `c-moderno/c23-biblioteca`, `preprocesador/macros-predefinidas`

#### Leer la versión declarada por el compilador

**Clave** `mostrar-version-c17`
**Perfil** `c17-hosted`
**Objetivo** Compila con -std=c17 y muestra el valor de __STDC_VERSION__.
**Requisitos** Compilador y biblioteca estándar con soporte C17.
**Archivo** `main.c`

```c
#include <stdio.h>

int main(void) {
#ifdef __STDC_VERSION__
    printf("Versión: %ld\n", __STDC_VERSION__);
    return 0;
#else
    puts("Sin macro de versión");
    return 1;
#endif
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Versión: 201710\n","stderr":"","status":0}

## Concurrencia y plataformas

**Clave** `concurrencia-plataformas`

### Definición

**Clave** `definicion`

**Definición** La concurrencia permite que varias tareas estén en curso a la vez. El paralelismo implica ejecutarlas de forma simultánea. Las APIs disponibles dependen de la plataforma y la biblioteca.
**Búsqueda** concurrencia, paralelismo, tarea, plataforma, portabilidad
**Para recordar** Define qué entrada lee cada tarea, quién es dueño de sus datos y cómo comunica el resultado. El ejemplo prepara una tarea y la llama directamente.
**Ver también** `concurrencia-plataformas/threads`, `depuracion/portabilidad-abi`

#### Separar el trabajo de la presentación

**Clave** `preparar-tarea`
**Perfil** `c17-hosted`
**Objetivo** Ejecuta una tarea de cálculo de manera secuencial con entrada explícita.
**Requisitos** Compilador y biblioteca estándar con soporte C17.
**Archivo** `main.c`

```c
#include <stdio.h>

struct Trabajo {
    int unidades;
    int cajas;
};

static int ejecutar(const struct Trabajo *trabajo) {
    return trabajo->unidades * trabajo->cajas;
}

int main(void) {
    const struct Trabajo trabajo = {2, 3};
    printf("Trabajo completado: %d\n", ejecutar(&trabajo));
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Trabajo completado: 6\n","stderr":"","status":0}

### `<stdatomic.h>`

**Clave** `atomicos`

**Definición** Los objetos atómicos de C11 admiten operaciones como cargar, almacenar o leer y modificar un valor en una sola operación atómica.
**Búsqueda** stdatomic.h, _Atomic, atomic_int, atomic_fetch_add, memory_order_relaxed
**Para recordar** memory_order_relaxed mantiene la atomicidad de la operación. Por sí solo no publica otros datos. La receta usa un solo hilo para mostrar el valor anterior.
**Ver también** `concurrencia-plataformas/threads`, `operadores/incremento-decremento`

#### Sumar y obtener el valor anterior

**Clave** `actualizar-atomico`
**Perfil** `c11-hosted`
**Objetivo** Actualiza un contador atómico de 7 a 10 y muestra ambos valores.
**Requisitos** Compilador y biblioteca estándar con soporte C11.
**Archivo** `main.c`

```c
#include <stdatomic.h>
#include <stdio.h>

int main(void) {
    atomic_int contador = 7;
    const int anterior = atomic_fetch_add_explicit(&contador, 3, memory_order_relaxed);
    const int actual = atomic_load_explicit(&contador, memory_order_relaxed);
    printf("Anterior: %d, actual: %d\n", anterior, actual);
    return 0;
}
```

```bash
cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Anterior: 7, actual: 10\n","stderr":"","status":0}

### `<threads.h>`

**Clave** `threads`

**Definición** La cabecera threads.h define interfaces de C11 para crear hilos, esperar su término y sincronizar trabajo. Su disponibilidad depende de la implementación.
**Búsqueda** threads.h, thrd_create, thrd_join, C11, hilo, mutex
**Para recordar** Mantén vigente el argumento del hilo mientras pueda usarlo. thrd_join espera su terminación y permite recuperar el resultado entero.
**Ver también** `concurrencia-plataformas/atomicos`, `concurrencia-plataformas/thread-local`

#### Recuperar el resultado de un hilo

**Clave** `esperar-hilo`
**Perfil** `c11-threads`
**Objetivo** Pasa un argumento a un hilo y recupera el doble como resultado al unirlo.
**Requisitos** Un entorno como Linux con una biblioteca que ofrezca threads.h de C11 y soporte de hilos al enlazar con -pthread.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <threads.h>

static int calcular(void *entrada) {
    const int *valor = entrada;
    return 2 * *valor;
}

int main(void) {
    int base = 6;
    thrd_t hilo;
    if (thrd_create(&hilo, calcular, &base) != thrd_success) {
        fputs("No se pudo crear el hilo\n", stderr);
        return 1;
    }
    int resultado;
    if (thrd_join(hilo, &resultado) != thrd_success) {
        fputs("No se pudo esperar el hilo\n", stderr);
        return 1;
    }
    printf("Resultado del hilo: %d\n", resultado);
    return 0;
}
```

```bash
cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Resultado del hilo: 12\n","stderr":"","status":0}

### Duración `_Thread_local`

**Clave** `thread-local`

**Definición** Un objeto con duración de almacenamiento de hilo tiene una instancia distinta por hilo. Cada instancia tiene su propia inicialización y vida.
**Búsqueda** _Thread_local, thread_local, TLS, C11, dato por hilo
**Para recordar** Modificar una instancia local al hilo no modifica la de otro hilo. Si necesitas compartir un valor, pásalo explícitamente y sincroniza el acceso cuando corresponda.
**Ver también** `concurrencia-plataformas/threads`, `variables-constantes/duracion`

#### Comparar dos instancias de un contador

**Clave** `contador-por-hilo`
**Perfil** `c11-threads`
**Objetivo** Modifica el contador del hilo principal y comprueba que el hilo de trabajo empieza con su propia copia.
**Requisitos** Un entorno como Linux con una biblioteca que ofrezca threads.h de C11 y soporte de hilos al enlazar con -pthread.
**Archivo** `main.c`

```c
#include <stdio.h>
#include <threads.h>

static _Thread_local int contador = 2;

static int incrementar(void *argumento) {
    (void)argumento;
    return ++contador;
}

int main(void) {
    contador = 11;
    thrd_t hilo;
    if (thrd_create(&hilo, incrementar, NULL) != thrd_success) {
        fputs("No se pudo crear el hilo\n", stderr);
        return 1;
    }
    int resultado;
    if (thrd_join(hilo, &resultado) != thrd_success) {
        fputs("No se pudo esperar el hilo\n", stderr);
        return 1;
    }
    printf("Principal: %d, trabajador: %d\n", contador, resultado);
    return 0;
}
```

```bash
cc -std=c11 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Principal: 11, trabajador: 3\n","stderr":"","status":0}

### Señales y `<setjmp.h>`

**Clave** `senales-saltos`

**Definición** Las señales notifican eventos al programa. setjmp y longjmp permiten volver a un punto guardado mientras la función que lo guarda siga activa.
**Búsqueda** signal, raise, sig_atomic_t, setjmp, longjmp, señales, salto no local
**Para recordar** En el manejador solo registra el evento con un objeto volatile sig_atomic_t. El ejemplo realiza el salto desde código normal y comprueba la señal fuera del manejador.
**Ver también** `depuracion/codigos-salida`, `funciones/pila-llamadas`

#### Registrar una señal y ensayar un salto separado

**Clave** `senalar-y-volver`
**Perfil** `c17-posix`
**Objetivo** Envía SIGINT al propio proceso, registra la señal y comprueba un salto no local por separado.
**Requisitos** Sistema POSIX como Linux o macOS, con compilador C17.
**Archivo** `main.c`

```c
#include <setjmp.h>
#include <signal.h>
#include <stdio.h>

static volatile sig_atomic_t recibido;
static jmp_buf regreso;

static void registrar(int numero) {
    (void)numero;
    recibido = 1;
}

static void volver(void) {
    longjmp(regreso, 1);
}

int main(void) {
    if (signal(SIGINT, registrar) == SIG_ERR || raise(SIGINT) != 0 || recibido == 0) {
        fputs("No se pudo registrar la señal\n", stderr);
        return 1;
    }
    puts("Señal registrada");
    if (setjmp(regreso) == 0) {
        volver();
    }
    puts("Salto recuperado");
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Señal registrada\nSalto recuperado\n","stderr":"","status":0}

### POSIX y sockets

**Clave** `posix-sockets`

**Definición** POSIX especifica interfaces de sistema como descriptores y sockets. socketpair puede crear dos extremos conectados para que un programa intercambie datos localmente.
**Búsqueda** POSIX, socketpair, AF_UNIX, sockets, read, write, close
**Para recordar** Un socket de flujo transporta bytes. Un protocolo de varios bytes debe gestionar lecturas y escrituras parciales y definir dónde termina cada mensaje.
**Ver también** `archivos/file`, `concurrencia-plataformas/windows-consola`

#### Enviar un byte por un par de sockets

**Clave** `usar-socketpair`
**Perfil** `c17-posix`
**Objetivo** Crea un par de sockets locales, escribe un byte, recíbelo y cierra ambos descriptores.
**Requisitos** Sistema POSIX como Linux o macOS, con compilador C17.
**Archivo** `main.c`

```c
#define _POSIX_C_SOURCE 200809L

#include <stdio.h>
#include <sys/socket.h>
#include <unistd.h>

int main(void) {
    int extremos[2];
    if (socketpair(AF_UNIX, SOCK_STREAM, 0, extremos) != 0) {
        perror("socketpair");
        return 1;
    }
    const char envio = 'C';
    char recibido;
    const int copiado = write(extremos[0], &envio, 1) == 1
        && read(extremos[1], &recibido, 1) == 1;
    const int cerrado_primero = close(extremos[0]);
    const int cerrado_segundo = close(extremos[1]);
    if (!copiado || cerrado_primero != 0 || cerrado_segundo != 0) {
        fputs("No se pudo completar el intercambio\n", stderr);
        return 1;
    }
    printf("Recibido: %c\n", recibido);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors main.c -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Recibido: C\n","stderr":"","status":0}

### Windows y consola

**Clave** `windows-consola`

**Definición** Win32 representa la entrada y la salida estándar mediante handles. GetStdHandle consulta el handle que el proceso tiene asociado a la consola, a un archivo o a una tubería.
**Búsqueda** Win32, Windows, GetStdHandle, STD_OUTPUT_HANDLE, WriteFile, consola, MSVC
**Para recordar** Comprueba el handle y la cantidad escrita. WriteFile permite enviar bytes a la salida estándar aunque esté redirigida. Para texto Unicode en una consola real existe WriteConsoleW.
**Ver también** `salida-estandar/flujos-salida`, `concurrencia-plataformas/posix-sockets`

#### Escribir en la salida estándar de Win32

**Clave** `escribir-con-win32`
**Perfil** `c17-win32`
**Objetivo** Usa la API Win32 para escribir un mensaje ASCII en el handle de salida estándar.
**Requisitos** Windows con MSVC y Windows SDK. Ejecuta los comandos desde el Developer Command Prompt para x64.
**Archivo** `main.c`

```c
#define WIN32_LEAN_AND_MEAN
#include <windows.h>

int main(void) {
    const HANDLE salida = GetStdHandle(STD_OUTPUT_HANDLE);
    if (salida == NULL || salida == INVALID_HANDLE_VALUE) {
        return 1;
    }
    const char mensaje[] = "Consola Win32\r\n";
    const DWORD longitud = (DWORD)(sizeof mensaje - 1);
    DWORD escritos = 0;
    if (!WriteFile(salida, mensaje, longitud, &escritos, NULL) || escritos != longitud) {
        return 1;
    }
    return 0;
}
```

```bash
cl /nologo /std:c17 /W4 /WX main.c /Fe:programa.exe && programa.exe
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Consola Win32\r\n","stderr":"","status":0}

### `curses`, SDL y GLib

**Clave** `bibliotecas-externas`

**Definición** curses ofrece control de terminal, SDL ofrece ventanas, eventos y multimedia, y GLib ofrece utilidades y estructuras de datos. Cada biblioteca se instala y enlaza por separado.
**Búsqueda** curses, ncurses, SDL, GLib, pkg-config, biblioteca externa, GArray
**Para recordar** Consulta las opciones de compilación y enlace de la biblioteca instalada. Este ejemplo usa GLib y funciona sin una ventana ni una terminal interactiva.
**Ver también** `compilacion-proyectos/compilacion-separada`, `estructuras-datos/vector-dinamico`

#### Sumar valores de un array GLib

**Clave** `sumar-con-glib`
**Perfil** `c17-glib`
**Objetivo** Añade tres valores a un GArray, recórrelos y libera la referencia.
**Requisitos** Linux o macOS con compilador C17, cabeceras y biblioteca GLib 2.0 y pkg-config.
**Archivo** `main.c`

```c
#include <glib.h>

int main(void) {
    const gint valores[] = {2, 3, 5};
    GArray *datos = g_array_new(FALSE, FALSE, sizeof(gint));
    g_array_append_vals(datos, valores, G_N_ELEMENTS(valores));

    gint total = 0;
    for (guint i = 0; i < datos->len; ++i) {
        total += g_array_index(datos, gint, i);
    }
    g_array_unref(datos);
    g_print("Total GLib: %d\n", total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra $(pkg-config --cflags glib-2.0) main.c \
    $(pkg-config --libs glib-2.0) -o programa &&
    ./programa
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Total GLib: 10\n","stderr":"","status":0}

### Freestanding y embebidos

**Clave** `freestanding`

**Definición** Un entorno freestanding puede ejecutar C sin ofrecer todas las funciones de una aplicación alojada. El arranque, la memoria y los periféricos dependen del destino.
**Búsqueda** freestanding, embebidos, -ffreestanding, __STDC_HOSTED__, arranque, objeto
**Para recordar** Una compilación con -c comprueba la unidad y genera un objeto. Para usarlo en una placa todavía necesitas su toolchain, las reglas de enlace y el arranque del destino.
**Ver también** `compilacion-proyectos/fases-traduccion`, `concurrencia-plataformas/webassembly`

#### Compilar una función sin depender de un sistema operativo

**Clave** `compilar-freestanding`
**Perfil** `c17-freestanding`
**Objetivo** Compila el código en modo freestanding y comprueba que se produjo el archivo objeto.
**Requisitos** GCC o Clang con soporte C17 y la opción -ffreestanding. Solo se genera un objeto para el destino elegido por el compilador.
**Archivo** `main.c`

```c
#if __STDC_HOSTED__
#error Este archivo exige compilacion freestanding
#endif

unsigned checksum(const unsigned char *datos, unsigned longitud) {
    unsigned resultado = 0;
    for (unsigned i = 0; i < longitud; ++i) {
        resultado ^= datos[i];
    }
    return resultado;
}
```

```bash
cc -std=c17 -Wall -Wextra -Wpedantic -pedantic-errors -ffreestanding -c main.c -o modulo.o &&
    test -s modulo.o && printf '%s\n' 'Objeto generado'
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Objeto generado\n","stderr":"","status":0}

### Interoperabilidad WebAssembly

**Clave** `webassembly`

**Definición** Clang puede generar un módulo WebAssembly que exporta funciones de C. El entorno anfitrión instancia el módulo y llama a sus exportaciones.
**Búsqueda** WebAssembly, wasm32, Wasm, clang, wasm-ld, JavaScript, exportar función
**Para recordar** El módulo usa solo enteros y se enlaza sin biblioteca ni entrada main. El enlace JavaScript llama a la exportación. WASI se necesita para programas que usan los servicios de esa interfaz.
**Ver también** `concurrencia-plataformas/freestanding`, `depuracion/portabilidad-abi`

#### Llamar a una función C desde JavaScript

**Clave** `exportar-doble`
**Perfil** `c17-wasm32`
**Objetivo** Genera un módulo Wasm que exporta doble y llámalo localmente desde Node.js.
**Requisitos** Clang y wasm-ld para wasm32 y Node.js para instanciar el módulo. Puedes indicar el ejecutable de Clang de un WASI SDK con WASM_CC.
**Archivo** `main.c`

```c
unsigned doble(unsigned valor) {
    return valor * 2u;
}
```

```bash
"${WASM_CC:-clang}" --target=wasm32 -std=c17 -Wall -Wextra -pedantic-errors \
    -ffreestanding -nostdlib -Wl,--no-entry -Wl,--export=doble main.c -o modulo.wasm &&
    node -e 'const fs = require("node:fs"); const mod = new WebAssembly.Module(fs.readFileSync("modulo.wasm")); const instancia = new WebAssembly.Instance(mod); console.log("Doble:", instancia.exports.doble(6));'
```

**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Doble: 12\n","stderr":"","status":0}


## Fuentes

- Historia del lenguaje y su normalización inicial. [Dennis Ritchie, The Development of the C Language](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html)
- Ediciones del estándar y notas de los borradores. [WG14, proyecto ISO/IEC 9899](https://www.open-std.org/jtc1/sc22/wg14/www/projects#9899)
- Modelo de ejecución, tipos y ámbitos (§§ 5.1.2.2, 6.2 y 6.3), operadores, declaraciones y control (§§ 6.5, 6.7 y 6.8), encabezados y E/S (§§ 7.1 y 7.21). [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- Opciones del compilador para seleccionar C17. [GCC, opciones del dialecto de C](https://gcc.gnu.org/onlinedocs/gcc/C-Dialect-Options.html)
- Funciones, punteros, arrays y parámetros (§§ 6.3.2.1, 6.5.2, 6.5.3.2, 6.5.6 y 6.7.6). Entrada y conversiones (§§ 7.21 y 7.22.1), cadenas y memoria (§ 7.24) y clasificación de caracteres (§ 7.4). [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- Tipos agregados y alineación (§§ 6.2.8, 6.7.2 y 6.5.3.4), memoria (§ 7.22.3), flujos (§ 7.21), utilidades (§ 7.22) y macros variádicas (§ 7.16). [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- Comportamiento de `realloc` con tamaño cero y corrección en C17. [WG14, problema 0400](https://open-std.org/JTC1/SC22/WG14/issues/c11c17/issue0400.html)
- Representación de `time_t` como segundos desde la época en POSIX. [The Open Group, <time.h>](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/time.h.html)
- Intermediarios de compilación y enlace. [GCC, Overall Options](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html)
- Directivas, expansión y macros. [GCC, The C Preprocessor](https://gcc.gnu.org/onlinedocs/cpp/)
- Objetivos, requisitos y reconstrucción de objetos. [GNU Make, manual](https://www.gnu.org/software/make/manual/make.html)
- Búsqueda de bibliotecas compartidas junto al ejecutable. [GNU ld, opciones](https://sourceware.org/binutils/docs/ld/Options.html) · [Apple, guía de bibliotecas dinámicas](https://developer.apple.com/library/archive/documentation/DeveloperTools/Conceptual/DynamicLibraries/100-Articles/DynamicLibraryDesignGuidelines.html)
- Puntos de ruptura, variables y pila. [LLVM, equivalencias entre GDB y LLDB](https://lldb.llvm.org/use/map.html)
- Instrumentación de errores de memoria y operaciones indefinidas. [Clang, AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) · [Clang, UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html)
- Terminología de búsqueda, ordenación, árboles y tablas hash. [NIST, Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/)
- Soporte de C23 por característica y modo de compilación. [GCC, soporte de los estándares de C](https://gcc.gnu.org/projects/c-status.html) · [Clang, estado de C](https://clang.llvm.org/c_status.html)
- Handles de salida estándar. [Microsoft Learn, GetStdHandle](https://learn.microsoft.com/en-us/windows/console/getstdhandle)
- Crecimiento y ciclo de vida de los arrays dinámicos. [Documentación de GLib, GArray](https://docs.gtk.org/glib/struct.Array.html)
