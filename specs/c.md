# C

C17 es la edición de referencia de estas fichas. Cada receta indica cómo compilar su código y qué observar al ejecutarlo.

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

## Fuentes

- Historia del lenguaje y su normalización inicial. [Dennis Ritchie, The Development of the C Language](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html)
- Ediciones del estándar y notas de los borradores. [WG14, proyecto ISO/IEC 9899](https://www.open-std.org/jtc1/sc22/wg14/www/projects#9899)
- Modelo de ejecución, tipos y ámbitos (§§ 5.1.2.2, 6.2 y 6.3), operadores, declaraciones y control (§§ 6.5, 6.7 y 6.8), encabezados y E/S (§§ 7.1 y 7.21). [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- Opciones del compilador para seleccionar C17. [GCC, opciones del dialecto de C](https://gcc.gnu.org/onlinedocs/gcc/C-Dialect-Options.html)
- Funciones, punteros, arrays y parámetros (§§ 6.3.2.1, 6.5.2, 6.5.3.2, 6.5.6 y 6.7.6). Entrada y conversiones (§§ 7.21 y 7.22.1), cadenas y memoria (§ 7.24) y clasificación de caracteres (§ 7.4). [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
