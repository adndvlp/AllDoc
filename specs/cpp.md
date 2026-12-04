# C++

## Introducción

**Clave** `introduccion`

### Definición

**Clave** `definicion`
**Definición** C++ permite programar con funciones, tipos propios y objetos. Un programa de consola puede usar la biblioteca estándar para leer y escribir datos.
**Búsqueda** C++, cpp, programación, programa de consola
**Para recordar** Un archivo `.cpp` contiene código fuente. El compilador y el enlazador preparan el ejecutable.

#### Imprimir un mensaje desde C++

**Clave** `comprobar-definicion`
**Objetivo** Cambia el mensaje entre comillas y observa qué escribe el ejecutable en la salida estándar.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Hola, C++\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    std::cout << "Hola, C++" << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Primer programa y `main`

**Clave** `main`
**Definición** En un programa de consola con entorno completo, `main` es la función de entrada y devuelve un `int` con el estado del programa.
**Búsqueda** main, primer programa, punto de entrada, return 0, código de salida
**Para recordar** Llegar al final de `main` equivale a `return 0`. Usa un estado distinto de cero para indicar un fallo.

#### Mostrar un mensaje y devolver estado cero

**Clave** `comprobar-main`
**Objetivo** Identifica la línea que se imprime y el valor que `main` devuelve al sistema.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Programa listo\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    std::cout << "Programa listo" << '\n';
    return 0;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Comentarios

**Clave** `comentarios`
**Definición** `//` comenta hasta el fin de la línea. `/*` abre un comentario que termina en el primer `*/`.
**Búsqueda** comentarios, comments, //, /*, */
**Para recordar** Los comentarios de bloque no se anidan. Explica la razón de una decisión o una condición que el código por sí solo no muestra.

#### Documentar una conversión de unidades

**Clave** `comprobar-comentarios`
**Objetivo** Conserva el resultado de 750 centavos al cambiar el texto de los comentarios.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"750\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    // La tarifa está expresada en centavos.
    const int centavos_por_unidad{250};
    /* Conservamos la cuenta en enteros para no perder centavos. */
    std::cout << 3 * centavos_por_unidad << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Identificadores y palabras reservadas

**Clave** `identificadores`
**Definición** Un identificador da nombre a una entidad. C++ distingue mayúsculas de minúsculas y reserva palabras como `int`, `class` e `if` para el lenguaje.
**Búsqueda** identificador, identifier, palabras reservadas, keyword, nombre de variable
**Para recordar** Para nombres portables en ASCII, empieza con una letra y sigue con letras, números o guiones bajos. Evita los nombres reservados que contienen `__` o comienzan con un guion bajo seguido de mayúscula.

#### Usar un nombre que describe su unidad

**Clave** `comprobar-identificadores`
**Objetivo** El nombre `espera_segundos` identifica el dato y su unidad. Cambia el valor inicial para comprobar qué parte se actualiza.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"30 s\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int espera_segundos{30};
    std::cout << espera_segundos << " s\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Compilar y ejecutar

**Clave** `compilar-ejecutar`
**Definición** El compilador traduce la unidad de traducción a un objeto. El enlazador une los objetos y las bibliotecas para producir el ejecutable.
**Búsqueda** compilar, compilación, enlazar, linker, g++, clang++, -c, -o, -std=c++20
**Para recordar** `-c` produce un objeto y se detiene antes del enlace. Ejecuta `./ejemplo` solo cuando el enlace termina correctamente.

#### Compilar un objeto y enlazar el ejecutable

**Clave** `comprobar-compilar-ejecutar`
**Objetivo** Conserva `main.o` después del primer paso e identifica en qué momento aparece `ejemplo`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"42\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    std::cout << 6 * 7 << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o &&
    c++ main.o -o ejemplo && ./ejemplo
```

### Errores y advertencias

**Clave** `diagnosticos`
**Definición** Un error de compilación impide obtener el objeto. Un error de enlace puede aparecer aun con objetos válidos. Una advertencia señala algo que conviene revisar y la compilación puede continuar.
**Búsqueda** diagnóstico, diagnóstico de compilación, warning, error de enlace, undefined reference, símbolo indefinido
**Para recordar** Primero identifica la fase y luego lee el diagnóstico asociado a tu código. Dos compiladores pueden describir el mismo problema con mensajes distintos.

#### Detectar un nombre que no se ha declarado

**Clave** `nombre-sin-declarar`
**Objetivo** Localiza `limite_ausente` en el diagnóstico y declara ese entero antes del `return` para corregir el programa.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":2,"fragment":"limite_ausente"}

```cpp
int main() {
    return limite_ausente;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

#### Observar una advertencia por una variable sin uso

**Clave** `variable-sin-usar`
**Objetivo** Comprueba que se genera `main.o`. Usa la variable en el `return` para eliminar la advertencia.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"advertencia","fragment":"sin_usar"}

```cpp
int main() {
    int sin_usar{4};
    return 0;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o
```

#### Detectar una función declarada cuya definición falta en el enlace

**Clave** `definicion-sin-enlazar`
**Objetivo** Comprueba que se genera `main.o`. Define `calcular_total` con la misma firma para que el enlace pueda completarse.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"enlace","fragment":"calcular_total"}

```cpp
int calcular_total();

int main() {
    return calcular_total();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o &&
    c++ main.o -o ejemplo
```

### Argumentos `argc` y `argv`

**Clave** `argumentos-main`
**Definición** En `int main(int argc, char* argv[])`, `argc` indica cuántas cadenas hay y `argv` permite acceder a ellas. El primer argumento del usuario, si existe, está en `argv[1]`.
**Búsqueda** argc, argv, argumento, argumentos de terminal, main con parámetros
**Para recordar** Comprueba `argc` antes de usar un argumento. En la terminal, las comillas conservan un texto con espacios como un solo argumento.

#### Leer un nombre recibido desde la terminal

**Clave** `comprobar-argumentos-main`
**Objetivo** Pasa `Ana María` como un argumento entre comillas. Ejecuta el programa sin argumentos para ver el diagnóstico de uso.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Argumentos** ["Ana María"]
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Hola, Ana María\n","stderr":"","status":0}

```cpp
#include <iostream>

int main(int argc, char* argv[]) {
    if (argc != 2) {
        std::cerr << "Uso: ejemplo NOMBRE\n";
        return 1;
    }

    std::cout << "Hola, " << argv[1] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo 'Ana María'
```

## Tipos y variables

**Clave** `tipos-variables`

### Definición

**Clave** `definicion`
**Definición** Un tipo determina qué valores puede representar una expresión y qué operaciones ofrece. Una variable tiene un tipo que permanece durante su uso.
**Búsqueda** tipos, variables, type, variable, tipo estático
**Para recordar** Elige el tipo por lo que representa el dato. Inicializa las variables antes de leer su valor.

#### Representar una cantidad y una condición

**Clave** `comprobar-definicion`
**Objetivo** Cambia `cantidad` a cero y comprueba cómo cambia el booleano derivado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 true\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int cantidad{3};
    bool disponible{cantidad > 0};
    std::cout << cantidad << ' ' << std::boolalpha << disponible << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Declaración, definición e inicialización

**Clave** `inicializacion`
**Definición** Una declaración introduce un nombre. Una definición de variable proporciona el objeto y la inicialización determina su estado inicial.
**Búsqueda** declaración, definición, inicialización, llaves, list initialization, narrowing
**Para recordar** `int cantidad{4}` declara, define e inicializa. Las llaves son útiles para rechazar conversiones reductoras como `int cantidad{2.5}`.

#### Inicializar dos enteros con llaves

**Clave** `comprobar-inicializacion`
**Objetivo** Observa que `total{}` empieza en cero y que la suma produce el mismo valor que `cantidad`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int cantidad{4};
    int total{};
    total += cantidad;
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Enteros y signo

**Clave** `enteros`
**Definición** Los tipos enteros signed representan valores negativos y positivos. Sus variantes unsigned representan solo valores no negativos y usan aritmética modular.
**Búsqueda** enteros, signo, signed, unsigned, short, long, long long, overflow
**Para recordar** El máximo de un `unsigned` puede pasar a cero al sumar uno. El desbordamiento con signo tiene comportamiento indefinido. Consulta los límites del tipo en lugar de asumir un ancho.

#### Observar el paso modular a cero

**Clave** `comprobar-enteros`
**Objetivo** Sigue el incremento desde el valor máximo hasta cero. El programa obtiene el límite de su implementación.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <limits>

int main() {
    unsigned contador{std::numeric_limits<unsigned>::max()};
    ++contador;
    std::cout << contador << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `float`, `double`, `long double`

**Clave** `flotantes`
**Definición** Los tipos de punto flotante representan un conjunto finito de valores aproximados. `double` ofrece al menos la precisión de `float` y `long double` al menos la de `double`.
**Búsqueda** float, double, long double, punto flotante, precisión, redondeo
**Para recordar** Elige el tipo por el rango y la precisión necesarios. Para comparar cálculos aproximados, usa una tolerancia apropiada para el problema.

#### Comparar literales y mostrar una suma exacta

**Clave** `comprobar-flotantes`
**Objetivo** Reconoce los tipos de los tres literales y comprueba la suma con un valor fraccionario pequeño.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1.75\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    float base{0.5F};
    double ancho{1.0};
    long double total{base + ancho + 0.25L};
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `bool`

**Clave** `bool`
**Definición** `bool` tiene dos valores, `false` y `true`. Al convertir un entero, cero se convierte en `false` y cualquier valor distinto de cero en `true`.
**Búsqueda** bool, booleano, true, false, boolalpha
**Para recordar** La salida suele mostrar `0` y `1`. `std::boolalpha` muestra los nombres de los valores en el flujo.

#### Mostrar el resultado de dos condiciones

**Clave** `comprobar-bool`
**Objetivo** Compara las dos condiciones y retira `std::boolalpha` para ver la representación numérica.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int mediciones{3};
    std::cout << std::boolalpha << (mediciones > 0) << ' ' << (mediciones == 0) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `char` y codificación

**Clave** `char`
**Definición** `char` almacena una unidad de la codificación de caracteres ordinaria. Un carácter Unicode puede necesitar varias unidades en UTF-8.
**Búsqueda** char, carácter, codificación, encoding, ASCII, UTF-8
**Para recordar** No presupongas que `char` tiene signo ni que la longitud en unidades de una cadena es su cantidad de caracteres visibles.

#### Escribir dos caracteres consecutivos

**Clave** `comprobar-char`
**Objetivo** Modifica el prefijo o el dígito para identificar qué unidades inserta el programa en el flujo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"A7\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const char prefijo{'A'};
    const char digito{'7'};
    std::cout << prefijo << digito << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `void`

**Clave** `void`
**Definición** Como tipo de retorno, `void` indica que la función no produce un valor. Una llamada aún puede tener un efecto como escribir en un flujo.
**Búsqueda** void, función sin retorno, retorno void, llamada
**Para recordar** Llama a una función `void` como sentencia para usar su efecto. `return;` permite salir de ella antes del final.

#### Imprimir un mensaje desde una función void

**Clave** `comprobar-void`
**Objetivo** Ubica la escritura en el cuerpo de `mostrar` y el punto donde se llama desde `main`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Listo\n","stderr":"","status":0}

```cpp
#include <iostream>

void mostrar() {
    std::cout << "Listo\n";
}

int main() {
    mostrar();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Literales y sufijos

**Clave** `literales`
**Definición** Un literal expresa un valor directamente. Los prefijos y sufijos influyen en la base o el tipo, como `0b1010` para binario, `10U` para unsigned y `1.5F` para float.
**Búsqueda** literal, sufijo, 0x, 0b, binario, hexadecimal, separador de dígitos, F
**Para recordar** Los apóstrofos separan dígitos sin cambiar el valor. El punto decimal es parte de la sintaxis de los literales flotantes.

#### Combinar bases y separadores de dígitos

**Clave** `comprobar-literales`
**Objetivo** Lee los tres literales en su base original y comprueba que la salida predeterminada es decimal.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10 42 10000\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const unsigned mascara{0b1010U};
    const int codigo{0x2A};
    const long umbral{10'000L};
    std::cout << mascara << ' ' << codigo << ' ' << umbral << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `const`

**Clave** `const`
**Definición** `const` impide modificar el valor mediante el objeto o acceso así declarado. El valor inicial puede venir de un cálculo en tiempo de ejecución.
**Búsqueda** const, constante, const correctness, inmutabilidad
**Para recordar** Usa `const` para documentar un dato que calculas una vez y lees después. `constexpr` exige además una inicialización apta para una expresión constante.

#### Fijar una conversión cuyo dato llega por teclado

**Clave** `comprobar-const`
**Objetivo** Suministra tres horas por entrada estándar y observa que el valor constante se calcula después de la lectura.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "3\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"180\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int horas{};
    if (!(std::cin >> horas) || horas < 0 || horas > 24) {
        std::cerr << "Horas inválidas\n";
        return 1;
    }
    const int minutos{horas * 60};
    std::cout << minutos << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' '3' | ./ejemplo
```

### `constexpr`

**Clave** `constexpr`
**Definición** Un objeto `constexpr` requiere una inicialización válida como expresión constante. Una función `constexpr` puede evaluarse en compilación cuando se usa en ese contexto.
**Búsqueda** constexpr, expresión constante, compile time, static_assert
**Para recordar** Usa `static_assert` para comprobar una propiedad del programa durante la compilación. Una llamada a una función `constexpr` puede ejecutarse también en tiempo de ejecución.

#### Comprobar una conversión de unidades al compilar

**Clave** `comprobar-constexpr`
**Objetivo** Prueba a cambiar las horas a `3` y observa la comprobación de `static_assert` al recompilar.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"120\n","stderr":"","status":0}

```cpp
#include <iostream>

constexpr int a_minutos(int horas) {
    return horas * 60;
}

int main() {
    constexpr int minutos{a_minutos(2)};
    static_assert(minutos == 120);
    std::cout << minutos << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `auto` y `decltype`

**Clave** `deduccion-tipos`
**Definición** `auto` deduce un tipo a partir del inicializador. `decltype` obtiene un tipo a partir de la forma y, para una expresión general, de su categoría de valor.
**Búsqueda** auto, decltype, deducción, type deduction, decltype((x))
**Para recordar** `auto copia = dato` crea un valor independiente. En `decltype((dato))`, el paréntesis hace que se aplique la regla de la expresión lvalue y puede producir una referencia.

#### Comparar una copia deducida con una referencia

**Clave** `comprobar-deduccion-tipos`
**Objetivo** Comprueba qué valor cambia cuando asignas `9` a `alias` y cuál conserva el inicializador original.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 9\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int dato{3};
    auto copia = dato;
    decltype((dato)) alias = dato;
    alias = 9;
    std::cout << copia << ' ' << dato << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `sizeof` y límites

**Clave** `sizeof-limites`
**Definición** `sizeof` devuelve el tamaño de un objeto o tipo en unidades del tamaño de `char`. `<limits>` ofrece propiedades como el valor máximo y la cantidad de dígitos útiles.
**Búsqueda** sizeof, tamaño, size_t, numeric_limits, max, lowest, límites
**Para recordar** El tamaño de `char` es una unidad. La cantidad de bits de esa unidad y el tamaño de los demás tipos pueden depender de la implementación.

#### Comprobar propiedades portables sin fijar el tamaño de int

**Clave** `comprobar-sizeof-limites`
**Objetivo** Verifica el tamaño unitario de `char` y el mínimo garantizado para el mayor `int` positivo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <limits>

int main() {
    std::cout << std::boolalpha
              << (sizeof(char) == 1) << ' '
              << (std::numeric_limits<int>::max() >= 32767) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Conversiones implícitas

**Clave** `conversion-implicita`
**Definición** Al inicializar, pasar argumentos o combinar operandos, el lenguaje puede convertir valores de manera implícita. La conversión puede cambiar la precisión o el rango disponible.
**Búsqueda** conversión implícita, conversión aritmética, promotions, pérdida de precisión
**Para recordar** Con operandos `int`, `5 / 2` se calcula como entero antes de asignar. Si uno de los operandos es `double`, la operación se hace en punto flotante.

#### Comparar la conversión después y antes de dividir

**Clave** `comprobar-conversion-implicita`
**Objetivo** Compara qué tipo tienen los operandos en cada división antes de considerar el tipo de la variable de destino.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 2.5\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int total{5};
    const double despues = total / 2;
    const double antes = total / 2.0;
    std::cout << despues << ' ' << antes << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `static_cast`

**Clave** `static-cast`
**Definición** `static_cast<T>(expresión)` solicita explícitamente una conversión que admiten las reglas de tipos. Puede perder información y no comprueba por sí mismo el rango de destino.
**Búsqueda** static_cast, cast, conversión explícita, truncamiento
**Para recordar** Al convertir de flotante a entero se descarta la fracción hacia cero. Comprueba que el resultado cabe antes de convertir un dato externo.

#### Elegir el tipo antes de dividir y mostrar el truncamiento

**Clave** `comprobar-static-cast`
**Objetivo** Convierte el numerador a `double` y observa cómo el segundo cast elimina la fracción de `2.5`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2.5 2\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int total{5};
    const double media = static_cast<double>(total) / 2;
    const int entero = static_cast<int>(media);
    std::cout << media << ' ' << entero << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Alias `using` y `typedef`

**Clave** `alias-tipos`
**Definición** `using` y `typedef` dan otro nombre a un tipo existente. Un alias puede expresar intención, por ejemplo para una unidad de medida.
**Búsqueda** using, typedef, alias de tipo, type alias
**Para recordar** Un alias conserva las operaciones y conversiones del tipo original. Dos alias de un mismo tipo se pueden mezclar sin que el compilador distinga sus unidades.

#### Nombrar un entero que representa centavos

**Clave** `comprobar-alias-tipos`
**Objetivo** Identifica el tipo base de ambos alias y verifica el total expresado en centavos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"450 centavos\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    using Centavos = long long;
    typedef long long Importe;
    const Centavos base{400};
    const Importe envio{50};
    std::cout << base + envio << " centavos\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Operadores y expresiones

**Clave** `operadores`

### Definición

**Clave** `definicion`
**Definición** Un operador actúa sobre uno o más operandos. Una expresión puede producir un valor y también efectos como asignar a una variable.
**Búsqueda** operadores, expresiones, operandos, expresión, operator
**Para recordar** Usa paréntesis para mostrar qué cálculo quieres agrupar. Una expresión de comparación produce un booleano.

#### Combinar un cálculo y una comparación

**Clave** `comprobar-definicion`
**Objetivo** Sigue qué valor se calcula primero y cuál de las dos expresiones produce el booleano.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14 true\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int total{2 * (3 + 4)};
    std::cout << total << ' ' << std::boolalpha << (total > 10) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Aritméticos

**Clave** `aritmeticos`
**Definición** `+`, `-` y `*` realizan sumas, restas y productos. El resultado depende de los tipos efectivos de los operandos.
**Búsqueda** aritmética, suma, resta, multiplicación, +, -, *
**Para recordar** Un resultado fuera del rango de un entero con signo tiene comportamiento indefinido. Elige un rango que cubra las operaciones intermedias.

#### Calcular el precio de varias unidades con un descuento

**Clave** `comprobar-aritmeticos`
**Objetivo** Calcula el importe bruto y resta cincuenta centavos para cotejar el total de 950.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"950\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int precio_centavos{250};
    const int unidades{4};
    const int descuento_centavos{50};
    const int total{precio_centavos * unidades - descuento_centavos};
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### División y módulo

**Clave** `division-modulo`
**Definición** La división entera trunca el cociente hacia cero. El operador `%` obtiene el resto entero de esa división.
**Búsqueda** división entera, resto, módulo, %, cociente, truncamiento
**Para recordar** Comprueba que el divisor sea distinto de cero. Un resto negativo puede aparecer cuando el dividendo es negativo.

#### Comparar cociente y resto con un dividendo negativo

**Clave** `comprobar-division-modulo`
**Objetivo** Comprueba la identidad `cociente * divisor + resto == valor` con los tres valores del programa.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"-2 -1\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int valor{-7};
    const int divisor{3};
    std::cout << valor / divisor << ' ' << valor % divisor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Asignación y operadores compuestos

**Clave** `asignacion`
**Definición** `=` reemplaza el valor almacenado en el operando izquierdo. Operadores como `+=` y `*=` actualizan ese valor a partir de su estado anterior.
**Búsqueda** asignación, assignment, =, +=, -=, *=, operador compuesto
**Para recordar** `saldo += cambio` expresa una actualización. A diferencia de una comparación `==`, la asignación modifica el objeto.

#### Actualizar un contador y calcular su doble

**Clave** `comprobar-asignacion`
**Objetivo** Sigue los dos cambios al entero y verifica que primero pasa a cinco y después a diez.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int unidades{3};
    unidades += 2;
    unidades *= 2;
    std::cout << unidades << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Incremento y decremento

**Clave** `incremento`
**Definición** `++` incrementa y `--` decrementa. La versión prefija produce el valor actualizado y la posfija proporciona el valor previo.
**Búsqueda** incremento, decremento, ++, --, prefijo, posfijo, preincremento
**Para recordar** Separa los cambios a una variable en sentencias cuando el orden importe.

#### Guardar el valor antes y después de dos actualizaciones

**Clave** `comprobar-incremento`
**Objetivo** Identifica qué valor entrega `n++` antes de cambiar `n` y qué valor entrega `--n` después del cambio.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 4 4\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int n{4};
    const int anterior{n++};
    const int posterior{--n};
    std::cout << anterior << ' ' << posterior << ' ' << n << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Comparación

**Clave** `comparacion`
**Definición** Los operadores integrados `==`, `!=`, `<`, `<=`, `>` y `>=` producen un `bool`. Las conversiones de los operandos se aplican antes de compararlos.
**Búsqueda** comparación, comparación relacional, igualdad, ==, !=, <=, >=
**Para recordar** Evita encadenar `0 < x < 10` como si fuese una comparación matemática. Escribe `0 < x && x < 10`.

#### Comprobar un límite y una igualdad

**Clave** `comprobar-comparacion`
**Objetivo** Prueba con `cantidad` igual a diez y observa la diferencia entre pertenecer al intervalo e igualar el límite.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int cantidad{7};
    std::cout << std::boolalpha << (0 < cantidad && cantidad < 10)
              << ' ' << (cantidad == 10) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Lógicos y cortocircuito

**Clave** `logicos`
**Definición** Los operadores lógicos integrados `&&` y `||` evalúan de izquierda a derecha y pueden omitir el segundo operando. `!` niega una condición.
**Búsqueda** operadores lógicos, cortocircuito, short circuit, &&, ||, !, condición
**Para recordar** Coloca primero la comprobación de seguridad. Si el divisor es cero, `divisor != 0 && total / divisor > 2` termina antes de dividir.

#### Proteger una división con cortocircuito

**Clave** `comprobar-logicos`
**Objetivo** Sigue qué condición falla primero y por qué la expresión integrada puede omitir la división.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"false\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int total{12};
    const int divisor{0};
    const bool supera_limite{divisor != 0 && total / divisor > 2};
    std::cout << std::boolalpha << supera_limite << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Bit a bit y desplazamientos

**Clave** `bits`
**Definición** `&`, `|`, `^` y `~` operan sobre bits. `<<` y `>>` desplazan un valor entero. Una máscara permite seleccionar o cambiar un subconjunto de bits.
**Búsqueda** operadores bit a bit, máscara, bitmask, ^, ~, desplazamiento, shift
**Para recordar** Para máscaras, usa valores sin signo y verifica que el desplazamiento sea no negativo y menor que el ancho del operando izquierdo promovido.

#### Activar, borrar y alternar bits con máscaras

**Clave** `comprobar-bits`
**Objetivo** Lee los resultados `5`, `4` y `0` como patrones de bits y localiza qué bit cambia en cada paso.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 4 0\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    unsigned opciones{1U};
    const unsigned mascara{1U << 2U};
    opciones |= mascara;
    std::cout << opciones << ' ';
    opciones &= ~1U;
    std::cout << opciones << ' ';
    opciones ^= mascara;
    std::cout << opciones << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Operador condicional `?:`

**Clave** `ternario`
**Definición** En `condición ? valor1 : valor2` se evalúa la condición y luego solo una de las alternativas. El conjunto forma una expresión.
**Búsqueda** ternario, condicional, ?:, conditional operator
**Para recordar** El ternario resulta claro cuando eliges un valor con una condición breve. Para ramas con varios pasos, usa `if`.

#### Elegir un mensaje según la cantidad

**Clave** `comprobar-ternario`
**Objetivo** Cambia `disponibles` a uno para ver qué cadena se elige en la otra rama.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Agotado\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int disponibles{0};
    const char* estado{disponibles > 0 ? "Disponible" : "Agotado"};
    std::cout << estado << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Precedencia y asociatividad

**Clave** `precedencia`
**Definición** La precedencia agrupa operadores de distinto nivel. La asociatividad resuelve cómo se agrupan ciertos operadores del mismo nivel.
**Búsqueda** precedencia, asociatividad, precedence, paréntesis
**Para recordar** `2 + 3 * 4` agrupa primero el producto. `10 - 4 - 2` se agrupa como `(10 - 4) - 2`.

#### Cambiar la agrupación con paréntesis

**Clave** `comprobar-precedencia`
**Objetivo** Predice los cuatro resultados observando dónde cambia la agrupación de los cálculos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14 20\n4 8\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    std::cout << 2 + 3 * 4 << ' ' << (2 + 3) * 4 << '\n';
    std::cout << 10 - 4 - 2 << ' ' << 10 - (4 - 2) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Orden de evaluación

**Clave** `evaluacion`
**Definición** La agrupación sintáctica y el orden de evaluación son reglas distintas. En C++20 una llamada normal no fija qué argumento se evalúa primero.
**Búsqueda** orden de evaluación, secuenciación, secuenciado, order of evaluation, argumentos
**Para recordar** Si necesitas efectos en un orden concreto, calcula los argumentos en sentencias separadas antes de hacer la llamada.

#### Registrar los argumentos antes de llamar al producto

**Clave** `comprobar-evaluacion`
**Objetivo** Observa que aparecen `ancho` y `alto` en el orden de las sentencias antes de calcular el producto.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ancho\nalto\n12\n","stderr":"","status":0}

```cpp
#include <iostream>

int medir(const char* nombre, int valor) {
    std::cout << nombre << '\n';
    return valor;
}

int producto(int a, int b) {
    return a * b;
}

int main() {
    const int ancho{medir("ancho", 3)};
    const int alto{medir("alto", 4)};
    std::cout << producto(ancho, alto) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Entrada y salida

**Clave** `entrada-salida`

### Definición

**Clave** `definicion`
**Definición** La biblioteca estándar ofrece flujos para leer entrada y producir salida. Los operadores `>>` y `<<` extraen e insertan valores formateados.
**Búsqueda** entrada y salida, iostream, stream, stdin, stdout, stderr
**Para recordar** `std::cin` recibe la entrada, `std::cout` escribe resultados y `std::cerr` es apropiado para diagnósticos.

#### Leer una medida y mostrar su valor en una línea

**Clave** `comprobar-definicion`
**Objetivo** Envía `12` por la entrada estándar y comprueba cómo se presenta la salida con su etiqueta.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "12\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Medida: 12\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int medida{};
    if (!(std::cin >> medida)) {
        std::cerr << "Se esperaba un entero\n";
        return 1;
    }
    std::cout << "Medida: " << medida << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' '12' | ./ejemplo
```

### `std::cout` y `<<`

**Clave** `cout`
**Definición** `std::cout` es el flujo de salida estándar. Cada inserción con `<<` devuelve el flujo, lo que permite encadenar varias inserciones.
**Búsqueda** std::cout, cout, <<, inserción, salida estándar, ostream
**Para recordar** Agrega espacios y saltos de línea donde deban aparecer. El flujo no añade separadores automáticamente.

#### Construir una línea con texto y números

**Clave** `comprobar-cout`
**Objetivo** Ubica en la cadena de inserciones los dos números, sus separadores y el salto final.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Aprobadas: 3 de 5\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int aprobadas{3};
    std::cout << "Aprobadas: " << aprobadas << " de " << 5 << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::cin` y `>>`

**Clave** `cin`
**Definición** `std::cin >> valor` intenta interpretar la entrada según el tipo de `valor`. La expresión devuelve el flujo, que puede comprobarse como condición.
**Búsqueda** std::cin, cin, >>, extracción, entrada estándar, leer entero
**Para recordar** Una lectura correcta del tipo no garantiza un dato válido para tu programa. Comprueba también el rango admitido.

#### Leer y validar una cantidad no negativa

**Clave** `comprobar-cin`
**Objetivo** Ejecuta el programa con `4` y después con `-1` para distinguir un valor aceptado de uno fuera de rango.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "4\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cantidad: 4\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int cantidad{};
    if (!(std::cin >> cantidad) || cantidad < 0) {
        std::cerr << "Cantidad inválida\n";
        return 1;
    }
    std::cout << "Cantidad: " << cantidad << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' '4' | ./ejemplo
```

### `std::cerr` y `std::clog`

**Clave** `cerr-clog`
**Definición** `std::cerr` y `std::clog` se asocian a la salida estándar de errores. `std::cerr` solicita el vaciado de su búfer después de las operaciones de salida. `std::clog` es apropiado para mensajes de registro.
**Búsqueda** cerr, clog, std::cerr, std::clog, stderr, registro, diagnóstico
**Para recordar** Reserva `std::cout` para resultados y separa los diagnósticos. Un programa que procesa la salida puede tratar cada canal por separado.

#### Distinguir el registro, el error y el estado de salida

**Clave** `comprobar-cerr-clog`
**Objetivo** Separa la salida normal y la de errores en tu terminal para comprobar dónde quedan las dos líneas.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"","stderr":"Registro: inicio\nError simulado\n","status":1}

```cpp
#include <iostream>

int main() {
    std::clog << "Registro: inicio\n" << std::flush;
    std::cerr << "Error simulado\n";
    return 1;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::endl`, `\n` y flush

**Clave** `endl-flush`
**Definición** `std::endl` inserta un salto de línea y vacía el flujo. `\n` solo representa el salto. `std::flush` vacía el flujo sin insertar caracteres.
**Búsqueda** std::endl, endl, \n, salto de línea, std::flush, flush, vaciar búfer
**Para recordar** Usa un salto normal en líneas ordinarias. Solicita el vaciado cuando sea necesario entregar lo pendiente, por ejemplo antes de esperar una respuesta.

#### Combinar un salto de línea y un vaciado explícito

**Clave** `comprobar-endl-flush`
**Objetivo** Localiza qué operación añade un salto y cuál solo entrega los caracteres pendientes.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Uno\nDos\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    std::cout << "Uno" << std::endl;
    std::cout << "Dos" << std::flush;
    std::cout << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::getline`

**Clave** `getline`
**Definición** `std::getline` lee hasta el delimitador, por defecto el salto de línea, y guarda el texto en una cadena. Extrae el delimitador sin añadirlo a la cadena.
**Búsqueda** std::getline, getline, leer línea, espacios, cadenas
**Para recordar** La lectura por líneas conserva los espacios internos. Comprueba si la lectura tuvo éxito antes de usar el texto.

#### Leer un nombre con espacios

**Clave** `comprobar-getline`
**Objetivo** Verifica que el espacio interno de `Ana María` aparece entre los corchetes de la salida.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "Ana María\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Nombre: [Ana María]\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    std::string nombre;
    if (!std::getline(std::cin, nombre)) {
        std::cerr << "Falta el nombre\n";
        return 1;
    }
    std::cout << "Nombre: [" << nombre << "]\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' 'Ana María' | ./ejemplo
```

### `std::ws` e `ignore`

**Clave** `ws-ignore`
**Definición** `std::ws` consume los espacios en blanco iniciales, incluidos saltos de línea. `ignore` descarta hasta un límite o un delimitador y también consume el delimitador si lo encuentra.
**Búsqueda** std::ws, ws, ignore, cin.ignore, salto pendiente, mezclar cin y getline
**Para recordar** Para pasar a la siguiente línea sin quitar sus espacios iniciales, descarta la línea actual con `ignore`. Usa `std::ws` cuando sí quieras omitir espacios y líneas vacías.

#### Pasar de una lectura numérica a dos lecturas por línea

**Clave** `comprobar-ws-ignore`
**Objetivo** Compara los espacios conservados en `primera` con los que consume `std::ws` antes de `segunda`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "7 resto descartado\n  primera\n\n  segunda\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7: [  primera] [segunda]\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <limits>
#include <string>

int main() {
    int codigo{};
    std::string primera;
    std::string segunda;

    if (!(std::cin >> codigo)) {
        std::cerr << "Falta el código\n";
        return 1;
    }
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    if (!std::getline(std::cin, primera) || !std::getline(std::cin >> std::ws, segunda)) {
        std::cerr << "Faltan las líneas\n";
        return 1;
    }

    std::cout << codigo << ": [" << primera << "] [" << segunda << "]\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' '7 resto descartado' '  primera' '' '  segunda' | ./ejemplo
```

### Estados `good`, `fail`, `bad` y `eof`

**Clave** `estado-flujo`
**Definición** `good()` indica que el flujo no tiene bits de estado activos. `eof()` señala fin de entrada, `fail()` señala un fallo de operación y `bad()` un fallo más grave del flujo.
**Búsqueda** good, fail, bad, eof, failbit, badbit, eofbit, clear, estados de flujo
**Para recordar** El fin de entrada se detecta al leer. Para continuar tras un error de formato, restablece el estado con `clear()` y descarta el dato que causó el fallo.

#### Distinguir formato incorrecto y fin de entrada

**Clave** `comprobar-estado-flujo`
**Objetivo** Lee los indicadores después del texto inválido y después de descartar la línea y llegar al fin de entrada.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "abc\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Formato: good=false fail=true bad=false eof=false\nFin: eof=true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <limits>

int main() {
    int dato{};
    std::cin >> dato;
    std::cout << std::boolalpha << "Formato: good=" << std::cin.good()
              << " fail=" << std::cin.fail() << " bad=" << std::cin.bad()
              << " eof=" << std::cin.eof() << '\n';

    std::cin.clear();
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    std::cin >> dato;
    std::cout << "Fin: eof=" << std::cin.eof() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' 'abc' | ./ejemplo
```

### Formato `fixed`, `setprecision` y `setw`

**Clave** `formato`
**Definición** `std::fixed` selecciona notación fija. En ese modo, `std::setprecision(n)` fija cuántos decimales se muestran. `std::setw` establece un ancho mínimo para la siguiente inserción formateada.
**Búsqueda** fixed, setprecision, setw, iomanip, formato decimal, ancho
**Para recordar** `fixed` y la precisión persisten en el flujo. Si necesitas alinear varias columnas, aplica `setw` a cada valor.

#### Alinear un importe y mostrar dos decimales

**Clave** `comprobar-formato`
**Objetivo** Usa los separadores `|` para contar los caracteres del campo y localizar el relleno.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"|   12.50|\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <iomanip>

int main() {
    std::cout << '|' << std::fixed << std::setprecision(2)
              << std::setw(8) << 12.5 << "|\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Control de flujo

**Clave** `control-flujo`

### Definición

**Clave** `definicion`
**Definición** El flujo de control determina qué sentencias se ejecutan y cuántas veces. Una condición puede decidir qué bloque sigue.
**Búsqueda** control de flujo, sentencias, condicional, selección, repetición
**Para recordar** Distingue elegir una rama de repetir un bloque. Usa nombres que expliquen la condición.

#### Elegir una acción según la cantidad disponible

**Clave** `comprobar-definicion`
**Objetivo** Cambia `disponibles` a cero y comprueba qué ocurre con la sentencia que prepara el pedido.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Preparar pedido\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int disponibles{2};
    if (disponibles > 0) {
        std::cout << "Preparar pedido\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Bloques y sentencias

**Clave** `bloques`
**Definición** Las llaves agrupan sentencias en un bloque. Un nombre declarado dentro del bloque tiene un ámbito que termina con él.
**Búsqueda** bloque, sentencias, llaves, scope, ámbito de bloque
**Para recordar** La indentación ayuda a leer. Las llaves delimitan el bloque que compila el lenguaje.

#### Usar un dato local solo dentro de su bloque

**Clave** `comprobar-bloques`
**Objetivo** Localiza dónde se introduce `parcial` y qué valor sigue disponible después de cerrar el bloque.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n5\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int base{5};
    {
        const int parcial{base + 2};
        std::cout << parcial << '\n';
    }
    std::cout << base << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `if`, `else if` y `else`

**Clave** `if-else`
**Definición** `if` evalúa una condición. Si es falsa, se puede pasar a otra condición con `else if` o a una rama final `else`.
**Búsqueda** if, else if, else, condición, ramas
**Para recordar** En una cadena se ejecuta la primera rama cuya condición se cumple. Coloca antes los casos más específicos.

#### Clasificar una temperatura con tres ramas

**Clave** `comprobar-if-else`
**Objetivo** Prueba `21`, `-3` y `27` para recorrer una rama distinta en cada ejecución.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Templado\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int grados{21};
    if (grados < 0) {
        std::cout << "Bajo cero\n";
    } else if (grados < 25) {
        std::cout << "Templado\n";
    } else {
        std::cout << "Caluroso\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `switch`, `case` y `default`

**Clave** `switch`
**Definición** `switch` elige un punto del bloque por el valor de selección. Las etiquetas `case` tienen valores constantes y `default` cubre los valores sin caso.
**Búsqueda** switch, case, default, break, fallthrough
**Para recordar** `break` sale del `switch`. Si una rama alcanza la siguiente etiqueta sin salir, continúa allí. Marca esa intención con `[[fallthrough]]` cuando corresponda.

#### Ejecutar una sola rama de un menú

**Clave** `comprobar-switch`
**Objetivo** Prueba también la opción `9` para recorrer `default` y compara los mensajes.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Consultar\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int opcion{2};
    switch (opcion) {
    case 1:
        std::cout << "Crear\n";
        break;
    case 2:
        std::cout << "Consultar\n";
        break;
    default:
        std::cout << "Opción inválida\n";
        break;
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `while`

**Clave** `while`
**Definición** Un `while` comprueba su condición antes de cada vuelta. Si la condición es falsa desde el comienzo, su cuerpo se ejecuta cero veces.
**Búsqueda** while, bucle, condición previa, repetir
**Para recordar** Asegúrate de que el estado usado por la condición pueda cambiar o de que haya una salida explícita.

#### Contar hacia atrás mientras queden elementos

**Clave** `comprobar-while`
**Objetivo** Sigue el contador hasta que llega a cero. Cambia el valor inicial a cero para comprobar la condición previa.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n2\n1\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int pendientes{3};
    while (pendientes > 0) {
        std::cout << pendientes << '\n';
        --pendientes;
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `do while`

**Clave** `do-while`
**Definición** `do while` comprueba la condición al terminar la vuelta. Si el flujo llega al bucle, su cuerpo comienza al menos una vez.
**Búsqueda** do while, do-while, bucle poscondición, repetir hasta
**Para recordar** La condición decide si se repite el bloque. Recuerda el punto y coma tras `while (condición)`.

#### Ejecutar una primera comprobación con condición falsa

**Clave** `comprobar-do-while`
**Objetivo** Identifica el momento en que se comprueba la condición y por qué `vueltas` ya vale uno.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int vueltas{};
    do {
        ++vueltas;
    } while (vueltas < 0);
    std::cout << vueltas << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `for`

**Clave** `for`
**Definición** La forma clásica de `for` separa la inicialización, la condición y la actualización. La actualización se ejecuta al terminar una vuelta normal o tras un `continue`.
**Búsqueda** for, bucle, contador, iteración, actualización
**Para recordar** Para recorrer índices desde cero, `i < cantidad` visita el último índice válido `cantidad - 1`.

#### Sumar los primeros tres enteros positivos

**Clave** `comprobar-for`
**Objetivo** Sigue los valores de `i` y verifica por qué el último sumando es tres.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int suma{};
    for (int i = 1; i <= 3; ++i) {
        suma += i;
    }
    std::cout << suma << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `break` y `continue`

**Clave** `break-continue`
**Definición** `break` sale del bucle o `switch` más cercano. `continue` salta al siguiente paso de iteración del bucle más cercano.
**Búsqueda** break, continue, salir del bucle, saltar una vuelta
**Para recordar** En `for`, `continue` pasa por la expresión de actualización. En `while`, una actualización escrita después de `continue` quedaría omitida.

#### Saltar una vuelta y terminar la búsqueda antes del límite

**Clave** `comprobar-break-continue`
**Objetivo** Explica qué sentencia omite el valor dos y cuál detiene el recorrido antes del cinco.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n3\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    for (int i = 1; i <= 5; ++i) {
        if (i == 2) {
            continue;
        }
        if (i == 4) {
            break;
        }
        std::cout << i << '\n';
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `goto` y etiquetas

**Clave** `goto`
**Definición** `goto` transfiere el flujo a una etiqueta de la misma función. El lenguaje limita los saltos que entrarían en un ámbito eludiendo ciertas inicializaciones.
**Búsqueda** goto, etiqueta, label, salto
**Para recordar** Una etiqueta tiene ámbito de función. Si una rama normal o una salida temprana expresa mejor el flujo, suele ser más fácil de seguir.

#### Saltar a un punto común de cierre

**Clave** `comprobar-goto`
**Objetivo** Cambia `interrumpir` a `false` para ver qué mensaje se añade antes del cierre.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cerrar\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const bool interrumpir{true};
    if (interrumpir) {
        goto cierre;
    }
    std::cout << "Procesar\n";

    cierre:
    std::cout << "Cerrar\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Bucles anidados

**Clave** `bucles-anidados`
**Definición** En dos bucles anidados, el recorrido interior se reinicia para cada vuelta del exterior. Esto permite recorrer filas y columnas.
**Búsqueda** bucles anidados, nested loops, filas, columnas, pares
**Para recordar** Nombra y limita cada índice por separado. Un `break` interno no termina el bucle exterior.

#### Visitar pares de fila y columna

**Clave** `comprobar-bucles-anidados`
**Objetivo** Identifica en qué momento vuelve a uno el índice de columna.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,1\n1,2\n2,1\n2,2\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    for (int fila = 1; fila <= 2; ++fila) {
        for (int columna = 1; columna <= 2; ++columna) {
            std::cout << fila << ',' << columna << '\n';
        }
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Validación, centinelas y acumuladores

**Clave** `patrones-secuencias`
**Definición** Valida cada entrada antes de incorporarla al resultado. Un centinela señala el final de una secuencia y un acumulador guarda un total parcial.
**Búsqueda** validación, centinela, acumulador, resumen de mediciones, máximo, media, secuencia
**Para recordar** El centinela queda fuera del total. Para calcular una media necesitas una cantidad positiva. Limitar los datos de entrada también ayuda a evitar desbordamientos.

#### Sumar hasta cuatro mediciones o hasta leer el centinela

**Clave** `sumar-hasta-centinela`
**Objetivo** Comprueba que `-1` termina el recorrido y queda fuera del total.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "3 4 -1\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int total{};
    for (int i = 0; i < 4; ++i) {
        int dato{};
        if (!(std::cin >> dato) || dato < -1 || dato > 100) {
            std::cerr << "Medición inválida\n";
            return 1;
        }
        if (dato == -1) {
            break;
        }
        total += dato;
    }
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' '3 4 -1' | ./ejemplo
```

#### Reto de B1 · resumir mediciones

**Clave** `resumen-mediciones`
**Objetivo** Lee la cantidad de mediciones y luego exactamente esa cantidad de enteros separados por espacios o saltos de línea. Admite entre 1 y 1 000 000 de mediciones y valores entre −1 000 000 000 y 1 000 000 000. Informa los errores por stderr sin producir un resumen parcial. La semilla contiene cuatro mediciones.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Entrada** "4 12 0 12 4\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cuenta: 4\nSuma: 28\nMáximo: 12\nMedia: 7\n","stderr":"","status":0}

```cpp
#include <cctype>
#include <iostream>

bool leer_entero(long long& valor) {
    if (!(std::cin >> valor)) {
        return false;
    }
    if (std::cin.eof()) {
        return true;
    }
    const int siguiente = std::cin.peek();
    return siguiente == std::char_traits<char>::eof() || std::isspace(siguiente) != 0;
}

int main() {
    constexpr long long max_cantidad{1'000'000};
    constexpr long long max_magnitud{1'000'000'000};
    long long cantidad{};
    if (!leer_entero(cantidad) || cantidad < 1 || cantidad > max_cantidad) {
        std::cerr << "Cantidad inválida\n";
        return 1;
    }

    long long suma{};
    long long maximo{-max_magnitud};
    for (long long i = 0; i < cantidad; ++i) {
        long long dato{};
        if (!leer_entero(dato) || dato < -max_magnitud || dato > max_magnitud) {
            std::cerr << "Medición inválida\n";
            return 1;
        }
        suma += dato;
        if (dato > maximo) {
            maximo = dato;
        }
    }

    std::cin >> std::ws;
    if (std::cin.bad() || !std::cin.eof()) {
        std::cerr << "Sobran datos\n";
        return 1;
    }

    const double media{static_cast<double>(suma) / static_cast<double>(cantidad)};
    std::cout << "Cuenta: " << cantidad << '\n'
              << "Suma: " << suma << '\n'
              << "Máximo: " << maximo << '\n'
              << "Media: " << media << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    printf '%s\n' '4 12 0 12 4' | ./ejemplo
```

## Funciones

**Clave** `funciones`

### Definición

**Clave** `definicion`
**Definición** Una función reúne operaciones bajo un nombre. Su declaración indica los parámetros y el tipo devuelto. La definición añade el cuerpo que se ejecuta al llamarla.
**Búsqueda** función, function, subprograma, parámetro, tipo de retorno
**Para recordar** Al llamar a una función, cada argumento inicializa su parámetro. `return` entrega el valor de regreso a quien hizo la llamada.
**Ver también** `funciones/referencias`

#### Calcular el doble de una cantidad

**Clave** `calcular-doble`
**Objetivo** Llama a una función con un entero y usa el valor que devuelve.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

```cpp
#include <iostream>

int doble(int cantidad) {
    return cantidad * 2;
}

int main() {
    std::cout << doble(3) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo && ./ejemplo
```

### Prototipo, definición y llamada

**Clave** `declaracion-llamada`
**Definición** Una declaración anticipada indica el nombre, los tipos de los parámetros y el tipo de retorno. Una definición proporciona el cuerpo. Una llamada entrega los argumentos y ejecuta ese cuerpo.
**Búsqueda** prototipo, declaración de función, definición, llamada, firma, function call
**Para recordar** Declara la función antes de usarla. Si su definición está en otro archivo, el enlazador necesita el objeto correspondiente.

#### Llamar a una función cuya definición aparece después de main

**Clave** `comprobar-declaracion-llamada`
**Objetivo** Localiza el prototipo visible desde `main` y comprueba que requiere dos argumentos enteros.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

```cpp
#include <iostream>

int sumar(int izquierda, int derecha);

int main() {
    std::cout << sumar(4, 5) << '\n';
}

int sumar(int izquierda, int derecha) {
    return izquierda + derecha;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `return` y `void`

**Clave** `return`
**Definición** `return` termina la función actual. Una función con retorno de valor entrega una expresión convertible a su tipo de retorno. Una función `void` puede salir con `return;`.
**Búsqueda** return, void, valor de retorno, retorno temprano, devolver
**Para recordar** En una función ordinaria que devuelve un valor, proporciona un resultado por cada camino que termine normalmente. `main` permite llegar al final con estado cero.

#### Devolver un resultado y omitir un mensaje innecesario

**Clave** `comprobar-return`
**Objetivo** El aviso termina antes de escribir y `ajustar` entrega el número que imprime `main`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

```cpp
#include <iostream>

int ajustar(int unidades) {
    return unidades * 2;
}

void mostrar_aviso(int unidades) {
    if (unidades == 0) {
        return;
    }
    std::cout << "Hay unidades\n";
}

int main() {
    mostrar_aviso(0);
    std::cout << ajustar(3) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Parámetros por valor

**Clave** `por-valor`
**Definición** Un parámetro por valor es un objeto distinto que se inicializa con el argumento. Al cambiar ese parámetro de tipo `int`, el entero original conserva su valor.
**Búsqueda** parámetro por valor, paso por valor, pass by value, copia, argumento
**Para recordar** Para tipos simples, el paso por valor es una forma directa de trabajar con una copia. Si la función debe modificar el dato original, una referencia permite compartirlo.

#### Modificar la copia sin cambiar la cantidad original

**Clave** `comprobar-por-valor`
**Objetivo** Sigue qué variable incrementa la función y compara el resultado con `original`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 4\n","stderr":"","status":0}

```cpp
#include <iostream>

int incrementar_copia(int valor) {
    ++valor;
    return valor;
}

int main() {
    int original{4};
    const int resultado{incrementar_copia(original)};
    std::cout << resultado << ' ' << original << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Referencias `T&`

**Clave** `referencias`
**Definición** Una referencia permite acceder a un objeto con otro nombre. Un parámetro como `int& valor` se vincula al entero que recibe y puede modificarlo.
**Búsqueda** referencia, reference, T&, &, paso por referencia, alias
**Para recordar** Una referencia `T&` permite modificar el objeto original. Si asignas a la referencia, cambia el valor del objeto al que está vinculada.
**Nota** `incrementar(4)` produce un error de compilación. Para este parámetro `int&`, declara un entero modificable y pasa esa variable.
**Ver también** `funciones/definicion`

#### Modificar el valor original

**Clave** `modificar-valor`
**Objetivo** Observa cómo `incrementar` modifica `cantidad`. Después cambia su valor inicial de `4` a `9` y comprueba que el programa imprime `10`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

```cpp
#include <iostream>

void incrementar(int& valor) {
    ++valor;
}

int main() {
    int cantidad{4};
    incrementar(cantidad);
    std::cout << cantidad << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo && ./ejemplo
```

### Parámetros `const T&`

**Clave** `referencia-const`
**Definición** Un parámetro `const T&` permite leer el objeto referenciado sin crear una copia del mismo tipo. El acceso por ese parámetro no permite modificarlo.
**Búsqueda** const T&, referencia const, const reference, paso por referencia constante, evitar copia
**Para recordar** Un parámetro `const T&` puede vincularse a un temporal adecuado para la llamada. Evita guardar esa referencia más allá de la vida útil del objeto.

#### Leer la longitud de un texto mediante una referencia constante

**Clave** `comprobar-referencia-const`
**Objetivo** Identifica el objeto que lee `longitud` y comprueba qué operación permite el parámetro constante.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

std::string::size_type longitud(const std::string& texto) {
    return texto.size();
}

int main() {
    const std::string categoria{"Sol"};
    std::cout << longitud(categoria) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Sobrecarga

**Clave** `sobrecarga`
**Definición** Varias funciones pueden compartir nombre si sus listas de parámetros permiten distinguirlas. La resolución de sobrecargas compara los argumentos con las candidatas.
**Búsqueda** sobrecarga, overload, overload resolution, función sobrecargada
**Para recordar** El tipo devuelto por sí solo no distingue dos sobrecargas. Usa argumentos con tipos claros para evitar conversiones ambiguas.

#### Elegir una sobrecarga con int y otra con double

**Clave** `comprobar-sobrecarga`
**Objetivo** Observa qué candidata empareja exactamente con cada tipo de literal.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Entero\nFlotante\n","stderr":"","status":0}

```cpp
#include <iostream>

const char* tipo(int) {
    return "Entero";
}

const char* tipo(double) {
    return "Flotante";
}

int main() {
    std::cout << tipo(4) << '\n';
    std::cout << tipo(4.5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Argumentos por defecto

**Clave** `argumentos-defecto`
**Definición** Un argumento por defecto proporciona el valor que se usa si se omite el argumento correspondiente. El valor se toma de las declaraciones visibles en el lugar de la llamada.
**Búsqueda** argumentos por defecto, default arguments, parámetro opcional
**Para recordar** Omite los argumentos al final de la llamada. Si documentas la interfaz en una cabecera, coloca allí los valores por defecto para que las llamadas los vean.

#### Comparar una llamada abreviada con otra explícita

**Clave** `comprobar-argumentos-defecto`
**Objetivo** Comprueba qué valor se toma al omitir el segundo argumento y cuál prevalece al proporcionarlo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"11 15\n","stderr":"","status":0}

```cpp
#include <iostream>

int aumentar(int base, int incremento = 1) {
    return base + incremento;
}

int main() {
    std::cout << aumentar(10) << ' ' << aumentar(10, 5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Ámbito local y global

**Clave** `ambito`
**Definición** El ámbito de un nombre delimita dónde se puede localizar. Una variable de un bloque interior puede ocultar otro nombre de un ámbito exterior.
**Búsqueda** ámbito, scope, local, global, ocultación, ::
**Para recordar** El operador `::` al comienzo de un nombre permite buscarlo en el espacio de nombres global. El ámbito del nombre y la duración del objeto son propiedades diferentes.

#### Distinguir un límite de bloque de uno global

**Clave** `comprobar-ambito`
**Objetivo** Sigue la búsqueda sin calificar de `limite` y la búsqueda global de `::limite`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 10\n","stderr":"","status":0}

```cpp
#include <iostream>

const int limite{10};

int main() {
    const int limite{3};
    std::cout << limite << ' ' << ::limite << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Duración automática, estática, dinámica y de hilo

**Clave** `duracion`
**Definición** La duración de almacenamiento determina cuánto se reserva el almacenamiento de un objeto. Los locales ordinarios tienen duración automática. También existe almacenamiento estático, dinámico y por hilo.
**Búsqueda** duración de almacenamiento, storage duration, automatic, static, dynamic, thread_local
**Para recordar** Un local `static` conserva su estado entre llamadas. Un `thread_local` mantiene un objeto por hilo. Un objeto dinámico puede vivir más allá del bloque que lo creó si se transfiere su propiedad.

#### Comparar dos llamadas con cuatro duraciones

**Clave** `comprobar-duracion`
**Objetivo** Compara las dos líneas para identificar qué valores se reinician y cuáles se conservan.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1 1 4\n1 2 2 4\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>

void mostrar() {
    int automatico{};
    static int estatico{};
    thread_local int de_hilo{};
    auto dinamico = std::make_unique<int>(4);

    ++automatico;
    ++estatico;
    ++de_hilo;

    std::cout << automatico << ' ' << estatico << ' ' << de_hilo << ' ' << *dinamico << '\n';
}

int main() {
    mostrar();
    mostrar();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `inline`

**Clave** `inline`
**Definición** Una función `inline` puede tener definiciones equivalentes en varias unidades de traducción bajo las reglas del lenguaje. Esto permite definir ciertas funciones pequeñas en cabeceras.
**Búsqueda** inline, cabecera, unidad de traducción, regla de una definición, ODR
**Para recordar** `inline` regula cómo pueden coexistir las definiciones. El compilador decide si sustituye una llamada por el cuerpo como optimización.

#### Llamar a una función breve definida como inline

**Clave** `comprobar-inline`
**Objetivo** Identifica el especificador `inline` y comprueba que llamar a `centimetros` devuelve el producto.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"300\n","stderr":"","status":0}

```cpp
#include <iostream>

inline int centimetros(int metros) {
    return metros * 100;
}

int main() {
    std::cout << centimetros(3) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Recursividad

**Clave** `recursividad`
**Definición** Una función recursiva se llama directa o indirectamente a sí misma. El caso base resuelve una entrada sin otra llamada.
**Búsqueda** recursividad, recursion, caso base, llamada recursiva, pila
**Para recordar** Cada llamada debe acercarse a una condición de salida. Una recursión profunda también consume recursos aunque el cálculo sea finito.

#### Sumar del uno al cuatro con un caso base

**Clave** `comprobar-recursividad`
**Objetivo** Enumera las llamadas hasta llegar a cero y verifica la suma al retornar.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n","stderr":"","status":0}

```cpp
#include <iostream>

int suma_hasta(int n) {
    if (n <= 0) {
        return 0;
    }
    return n + suma_hasta(n - 1);
}

int main() {
    std::cout << suma_hasta(4) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Precondiciones y postcondiciones

**Clave** `contrato-funcion`
**Definición** Una precondición describe qué debe cumplirse antes de llamar a una función. Una postcondición describe qué garantiza la función al terminar bajo el contrato acordado.
**Búsqueda** contrato de función, precondición, postcondición, precondition, postcondition
**Para recordar** Documenta cómo se informa un dato inválido y qué pasa con los parámetros de salida cuando falla la operación.
**Nota** Con unidades no negativas y al menos una persona, la función devuelve `true` y escribe el cociente entero. Si rechaza los datos, devuelve `false` y conserva el valor anterior de `resultado`.

#### Comprobar el resultado de un reparto y el estado tras un rechazo

**Clave** `comprobar-contrato-funcion`
**Objetivo** Compara el cociente de la primera llamada con el contenido de `por_persona` después de la entrada inválida.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true 3\nfalse 3\n","stderr":"","status":0}

```cpp
#include <iostream>

bool repartir(int unidades, int personas, int& resultado) {
    if (unidades < 0 || personas <= 0) {
        return false;
    }
    resultado = unidades / personas;
    return true;
}

int main() {
    int por_persona{};
    const bool valido{repartir(10, 3, por_persona)};
    std::cout << std::boolalpha << valido << ' ' << por_persona << '\n';
    const bool invalido{repartir(10, 0, por_persona)};
    std::cout << invalido << ' ' << por_persona << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Fuentes

- [SDD de C++ y bibliografía](cpp-sdd.md)
- [WG21 N4860, funciones y referencias](https://isocpp.org/files/papers/N4860.pdf)
- [Borrador C++20 N4861, reglas de una llamada](https://timsong-cpp.github.io/cppwp/n4861/expr.call)
- [Borrador C++20 N4861, extracción de números](https://timsong-cpp.github.io/cppwp/n4861/istream.formatted.arithmetic)
