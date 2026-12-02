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

## Fuentes

- Historia del lenguaje y su normalización inicial. [Dennis Ritchie, The Development of the C Language](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html)
- Ediciones del estándar y notas de los borradores. [WG14, proyecto ISO/IEC 9899](https://www.open-std.org/jtc1/sc22/wg14/www/projects#9899)
- Modelo de ejecución, tipos y ámbitos (§§ 5.1.2.2, 6.2 y 6.3), operadores, declaraciones y control (§§ 6.5, 6.7 y 6.8), encabezados y E/S (§§ 7.1 y 7.21). [WG14 N1570](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- Opciones del compilador para seleccionar C17. [GCC, opciones del dialecto de C](https://gcc.gnu.org/onlinedocs/gcc/C-Dialect-Options.html)
