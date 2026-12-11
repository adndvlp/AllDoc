# C++

## Datos compartidos

```json
{
  "datos/productos.csv": "id,nombre,precio_centavos,unidades\n1,Sensor,12500,2\n2,Cable USB,3500,3\n3,Adaptador,12500,0\n",
  "datos/lecturas.txt": "19\n21\n22",
  "datos/lecturas-invalidas.txt": "sin señal\n"
}
```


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

## Arrays y registros

**Clave** `tipos-compuestos`

### Definición

**Clave** `definicion`
**Definición** Los arrays reúnen elementos del mismo tipo. Un registro reúne miembros con nombres y puede combinar tipos distintos.
**Búsqueda** tipos compuestos, array, struct, campo, registro
**Para recordar** Usa un array para valores repetidos y un registro cuando cada campo tenga un significado distinto.

#### Lee los miembros de una estación

**Clave** `comprobar-definicion`
**Objetivo** Lee los miembros de una estación y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Mar: 18 21\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Estacion { const char* ciudad; int temperaturas[2]; };
    Estacion costa{"Mar", {18, 21}};
    std::cout << costa.ciudad << ": " << costa.temperaturas[0] << ' ' << costa.temperaturas[1] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Arrays nativos

**Clave** `arrays`
**Definición** Un array nativo de tipo T[N] guarda N objetos T contiguos.
**Búsqueda** array nativo, arreglo nativo, C array, T[N]
**Para recordar** Una inicialización con llaves y menos valores que elementos deja los enteros restantes en cero.

#### Comprueba el elemento omitido al inicializar

**Clave** `comprobar-arrays`
**Objetivo** Comprueba el elemento omitido al inicializar y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 5 0\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int lecturas[3]{7, 5};
    std::cout << lecturas[0] << ' ' << lecturas[1] << ' ' << lecturas[2] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Índices y límites

**Clave** `indices`
**Definición** Los índices válidos de un array de N elementos van de cero a N menos uno.
**Búsqueda** índices, límites, out of bounds, bounds
**Para recordar** Valida los índices externos antes de acceder. Un acceso fuera del intervalo tiene comportamiento indefinido.

#### Rechaza el índice negativo

**Clave** `comprobar-indices`
**Objetivo** Rechaza el índice negativo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"fuera\n12\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int datos[]{10, 12, 14};
    for (int i : {-1, 1}) {
        if (i < 0 || i >= 3) std::cout << "fuera\n";
        else std::cout << datos[i] << '\n';
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Arrays multidimensionales

**Clave** `matrices`
**Definición** Una matriz nativa de dos dimensiones es un array de filas, cada una con igual cantidad de elementos.
**Búsqueda** matriz, array bidimensional, filas, columnas
**Para recordar** Escribe matriz[fila][columna]. En C++20 matriz[fila,columna] usa la expresión coma y no designa dos índices.

#### Suma cada columna

**Clave** `comprobar-matrices`
**Objetivo** Suma cada columna y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 9 14\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int tabla[2][3]{{1, 3, 6}, {3, 6, 8}};
    for (int j = 0; j < 3; ++j) std::cout << (j ? " " : "") << tabla[0][j] + tabla[1][j];
    std::cout << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### std::array

**Clave** `std-array`
**Definición** std::array guarda una cantidad fija de elementos, ofrece size y permite copiar el contenedor completo.
**Búsqueda** std::array, tamaño fijo, fixed array, array STL
**Para recordar** El número de elementos forma parte del tipo. std::array<int, 0> representa un intervalo fijo vacío.

#### Copia un array de tamaño fijo

**Clave** `comprobar-std-array`
**Objetivo** Copia un array de tamaño fijo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 7 3\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>

int main() {
    std::array<int, 2> original{7, 9};
    auto copia = original;
    copia[0] = 3;
    std::cout << original.size() << ' ' << original[0] << ' ' << copia[0] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Range-based for

**Clave** `range-for`
**Definición** Un for por rango enlaza o copia de manera sucesiva los elementos de un rango.
**Búsqueda** range-based for, iterar, for por rango, auto&
**Para recordar** Usa auto& para modificar cada elemento y const auto& para leer objetos sin copiarlos.

#### Actualiza las unidades por referencia

**Clave** `comprobar-range-for`
**Objetivo** Actualiza las unidades por referencia y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 6 8\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int unidades[]{2, 3, 4};
    for (auto& valor : unidades) valor *= 2;
    std::cout << unidades[0] << ' ' << unidades[1] << ' ' << unidades[2] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### struct y agregados

**Clave** `struct`
**Definición** Los miembros de una struct son públicos por defecto. Un agregado permite inicializar los miembros con una lista de llaves.
**Búsqueda** struct, agregado, aggregate, campos designados
**Para recordar** Los inicializadores designados de C++20 siguen el orden de declaración.

#### Inicializa un producto por nombre de miembro

**Clave** `comprobar-struct`
**Objetivo** Inicializa un producto por nombre de miembro y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cable USB: 10500\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    struct Producto { std::string nombre; int precio; int unidades; };
    const Producto cable{.nombre = "Cable USB", .precio = 3500, .unidades = 3};
    std::cout << cable.nombre << ": " << cable.precio * cable.unidades << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### enum y enum class

**Clave** `enum`
**Definición** Una enumeración define valores con nombre. enum class añade un ámbito y evita la conversión implícita a enteros.
**Búsqueda** enum, enum class, scoped enum, enumeradores
**Para recordar** Usa el nombre calificado y convierte de manera explícita si necesitas su representación.

#### Distingue dos estados del inventario

**Clave** `comprobar-enum`
**Objetivo** Distingue dos estados del inventario y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"en stock 1\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    enum class Estado { agotado, disponible };
    const Estado actual{Estado::disponible};
    std::cout << (actual == Estado::disponible ? "en stock" : "agotado")
              << ' ' << static_cast<int>(actual) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### union

**Clave** `union`
**Definición** Una union comparte almacenamiento entre sus miembros. En general se lee el miembro cuya vida está activa.
**Búsqueda** union, miembro activo, active member, tagged union
**Para recordar** Conserva una etiqueta si otras partes del programa necesitan conocer el miembro activo. std::variant puede administrarla.

#### Cambia el miembro activo antes de leer

**Clave** `comprobar-union`
**Objetivo** Cambia el miembro activo antes de leer y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n2.5\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    union Lectura { int cuenta; double medida; };
    Lectura valor{.cuenta = 8};
    std::cout << valor.cuenta << '\n';
    valor.medida = 2.5;
    std::cout << valor.medida << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Descomposición estructurada

**Clave** `structured-bindings`
**Definición** La descomposición estructurada declara nombres para los componentes de un objeto compatible.
**Búsqueda** structured binding, descomposición, destructuring, auto [x y]
**Para recordar** auto [a, b] inicializa un objeto interno por valor. auto& [a, b] enlaza al objeto original.

#### Modifica un miembro mediante su nuevo nombre

**Clave** `comprobar-structured-bindings`
**Objetivo** Modifica un miembro mediante su nuevo nombre y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12 3\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Tramo { int distancia; int tiempo; };
    Tramo trayecto{10, 3};
    auto& [distancia, tiempo] = trayecto;
    distancia += 2;
    std::cout << trayecto.distancia << ' ' << tiempo << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Cadenas de caracteres

**Clave** `cadenas`

### Definición

**Clave** `definicion`
**Definición** El texto puede residir en una cadena propietaria, un array terminado en cero o una vista de caracteres prestados.
**Búsqueda** cadenas, texto, string, caracteres
**Para recordar** Elige std::string si necesitas conservar el texto cuando desaparezca el original.

#### Conserva un nombre después de editar el original

**Clave** `comprobar-definicion`
**Objetivo** Conserva un nombre después de editar el original y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    std::string nombre{"Sensor"};
    const std::string copia{nombre};
    nombre = "Cable";
    std::cout << copia << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### std::string

**Clave** `string`
**Definición** std::string posee y administra una secuencia de elementos char que puede crecer.
**Búsqueda** std::string, string, cadena dinámica
**Para recordar** Las posiciones cuentan elementos char. El significado de cada elemento depende de la codificación.

#### Agrega un sufijo al identificador

**Clave** `comprobar-string`
**Objetivo** Agrega un sufijo al identificador y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ref-07\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    std::string id{"ref"};
    id += "-07";
    std::cout << id << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### size, empty, at

**Clave** `size-empty-at`
**Definición** size cuenta elementos, empty comprueba si la cadena está vacía y at comprueba el índice.
**Búsqueda** string size, string empty, string at, out_of_range
**Para recordar** at(size()) lanza std::out_of_range porque el índice queda fuera del intervalo.

#### Consulta el tamaño y maneja el índice inválido

**Clave** `comprobar-size-empty-at`
**Objetivo** Consulta el tamaño y maneja el índice inválido y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 r\nfuera\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

int main() {
    const std::string clave{"ref"};
    if (!clave.empty()) std::cout << clave.size() << ' ' << clave.at(0) << '\n';
    try { std::cout << clave.at(clave.size()) << '\n'; }
    catch (const std::out_of_range&) { std::cout << "fuera\n"; }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Concatenación y comparación

**Clave** `concatenacion-comparacion`
**Definición** El operador + concatena si al menos un operando es std::string. La comparación sigue el orden lexicográfico.
**Búsqueda** concatenar, concatenation, comparación lexicográfica, string +
**Para recordar** Construye un std::string explícito si quieres concatenar dos literales.

#### Compara códigos con un prefijo común

**Clave** `comprobar-concatenacion-comparacion`
**Objetivo** Compara códigos con un prefijo común y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"A-02 antes de A-10\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    const auto a = std::string{"A-"} + "02";
    const auto b = std::string{"A-"} + "10";
    if (a < b) std::cout << a << " antes de " << b << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### find, npos

**Clave** `find-npos`
**Definición** find devuelve la posición de la primera coincidencia o npos si el texto no aparece.
**Búsqueda** string find, npos, buscar texto
**Para recordar** Comprueba npos antes de operar con el índice o de pasarlo a substr.

#### Localiza un separador y comprueba la ausencia

**Clave** `comprobar-find-npos`
**Objetivo** Localiza un separador y comprueba la ausencia y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\nsin coma\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    const std::string texto{"Sensor:18"};
    auto posicion = texto.find(':');
    if (posicion != std::string::npos) std::cout << posicion << '\n';
    if (texto.find(',') == std::string::npos) std::cout << "sin coma\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### substr

**Clave** `substr`
**Definición** substr construye una cadena independiente a partir de un segmento de la original.
**Búsqueda** substr, subcadena, substring, segmento
**Para recordar** El segundo argumento es una longitud. Si supera el resto de la cadena, el segmento termina al final.

#### Extrae las dos partes de un código

**Clave** `comprobar-substr`
**Objetivo** Extrae las dos partes de un código y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"SEN 018\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    const std::string codigo{"SEN-018"};
    std::cout << codigo.substr(0, 3) << ' ' << codigo.substr(4) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### insert, erase, replace

**Clave** `modificacion`
**Definición** insert añade texto, erase quita un tramo y replace lo sustituye.
**Búsqueda** string insert, string erase, string replace, edición
**Para recordar** Recalcula los índices posteriores si la edición cambió la longitud de la cadena.

#### Normaliza una etiqueta en tres pasos

**Clave** `comprobar-modificacion`
**Objetivo** Normaliza una etiqueta en tres pasos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sensor-2\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    std::string nombre{"[sensor_1]"};
    nombre.erase(0, 1);
    nombre.erase(nombre.size() - 1);
    nombre.replace(6, 2, "2");
    nombre.insert(6, "-");
    std::cout << nombre << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Conversión stoi, to_string

**Clave** `conversion`
**Definición** stoi convierte un prefijo en un int y to_string escribe un número como cadena.
**Búsqueda** stoi, to_string, invalid_argument, conversión cadena entero
**Para recordar** Usa la posición final para detectar un sufijo sobrante. Contempla valores inválidos o fuera de rango.

#### Detecta un sufijo después del número

**Clave** `comprobar-conversion`
**Objetivo** Detecta un sufijo después del número y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"42 2\nsobran datos\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    const std::string texto{"42x"};
    std::size_t usados{};
    const int valor = std::stoi(texto, &usados);
    std::cout << std::to_string(valor) << ' ' << usados << '\n';
    if (usados != texto.size()) std::cout << "sobran datos\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Cadenas C y terminador nulo

**Clave** `c-strings`
**Definición** Una cadena C termina con un char de valor cero. strlen lee hasta encontrar ese terminador.
**Búsqueda** cadena C, c_str, strlen, terminador nulo, null terminator
**Para recordar** Incluye espacio para el terminador y evita conservar el puntero de c_str() tras modificar o destruir la fuente.

#### Compara bytes reservados y longitud de texto

**Clave** `comprobar-c-strings`
**Objetivo** Compara bytes reservados y longitud de texto y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 4\n","stderr":"","status":0}

```cpp
#include <cstring>
#include <iostream>

int main() {
    const char etiqueta[]{"USB2"};
    std::cout << sizeof etiqueta << ' ' << std::strlen(etiqueta) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### std::string_view y vida útil

**Clave** `string-view`
**Definición** std::string_view describe un rango de caracteres sin poseer sus bytes.
**Búsqueda** std::string_view, vista de cadena, string_view lifetime, préstamo de texto
**Para recordar** Usa la vista mientras su fuente siga viva y sin invalidar. El puntero de data() no garantiza un terminador al final de la vista.
**Ver también** `punteros/dangling`, `memoria/vida-util`

#### Recorta una vista mientras su fuente sigue viva

**Clave** `comprobar-string-view`
**Objetivo** Recorta una vista mientras su fuente sigue viva y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor 6\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <string_view>

int main() {
    const std::string texto{"tag:Sensor"};
    std::string_view vista{texto};
    vista.remove_prefix(4);
    std::cout << vista << ' ' << vista.size() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### UTF-8 y unidades de código

**Clave** `utf8`
**Definición** UTF-8 usa uno o más bytes por punto de código. Un carácter percibido puede abarcar varios puntos de código.
**Búsqueda** UTF-8, Unicode, bytes, code units, grafema
**Para recordar** En UTF-8 size cuenta bytes. Un corte por índice arbitrario puede partir una secuencia.

#### Cuenta las unidades de código de una letra acentuada

**Clave** `comprobar-utf8`
**Objetivo** Cuenta las unidades de código de una letra acentuada y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

int main() {
    const std::u8string_view letra{u8"\u00E9"};
    std::cout << letra.size() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Colecciones iniciales y algoritmos manuales

**Clave** `colecciones-basicas`

### Definición

**Clave** `definicion`
**Definición** Una colección almacena elementos y ofrece operaciones para agregarlos, recorrerlos o encontrar uno.
**Búsqueda** colecciones, contenedor, inventario, centavos
**Para recordar** Usa centavos enteros y amplía el tipo antes de multiplicar precio y unidades.
**Ver también** `tipos-compuestos/struct`, `archivos/lectura-lineas`, `preprocesador/traduccion-enlazado`

#### Calcula el valor de dos productos

**Clave** `comprobar-definicion`
**Objetivo** Calcula el valor de dos productos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"35500\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    struct Entrada { int centavos; int unidades; };
    const std::vector<Entrada> filas{{12500, 2}, {3500, 3}};
    long long valor{};
    for (const auto& [centavos, unidades] : filas) valor += 1LL * centavos * unidades;
    std::cout << valor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Reto de B2 · valorar inventario

**Clave** `valorar-inventario`
**Objetivo** Calcula el valor total en centavos. Cada fila tiene identificador, nombre entre comillas, precio en centavos y unidades. Prueba un inventario vacío, un identificador repetido y un precio negativo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"35500\n","stderr":"","status":0}
**Entrada** "1 \"Sensor\" 12500 2\n2 \"Cable USB\" 3500 3\n3 \"Adaptador\" 12500 0\n"

```cpp
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <utility>

#include "inventario.h"

int main() {
    try {
        std::vector<Producto> filas;
        for (;;) {
            std::cin >> std::ws;
            if (std::cin.bad()) throw std::invalid_argument{"entrada"};
            if (std::cin.eof()) break;
            Producto producto{};
            if (!(std::cin >> producto.id >> std::quoted(producto.nombre)
                  >> producto.precio_centavos >> producto.unidades)) {
                throw std::invalid_argument{"entrada"};
            }
            filas.push_back(std::move(producto));
        }
        const auto valor = valor_total(filas);
        std::cout << valor << '\n';
    } catch (const std::invalid_argument&) {
        std::cerr << "Producto inválido\n";
        return 1;
    } catch (const std::overflow_error&) {
        std::cerr << "Valor fuera de rango\n";
        return 1;
    }
}
```

```c inventario.h
#ifndef ALLDOC_CPP_INVENTARIO_H
#define ALLDOC_CPP_INVENTARIO_H

#include <cstdint>
#include <string>
#include <vector>

struct Producto {
    int id;
    std::string nombre;
    int precio_centavos;
    int unidades;
};

std::int64_t valor_total(const std::vector<Producto>& filas);

#endif
```

```cpp inventario.cpp
#include "inventario.h"

#include <limits>
#include <stdexcept>
#include <unordered_set>

std::int64_t valor_total(const std::vector<Producto>& filas) {
    std::unordered_set<int> ids;
    std::int64_t total = 0;
    for (const auto& producto : filas) {
        if (producto.id <= 0 || producto.nombre.empty()
            || producto.precio_centavos < 0 || producto.unidades < 0
            || !ids.insert(producto.id).second) {
            throw std::invalid_argument{"producto"};
        }
        constexpr auto maximo = std::numeric_limits<std::int64_t>::max();
        const std::int64_t precio = producto.precio_centavos;
        if (precio != 0 && producto.unidades > maximo / precio) {
            throw std::overflow_error{"importe"};
        }
        const auto valor = precio * producto.unidades;
        if (valor > maximo - total) throw std::overflow_error{"total"};
        total += valor;
    }
    return total;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp inventario.cpp -o ejemplo &&
    ./ejemplo <<'DATOS'
1 "Sensor" 12500 2
2 "Cable USB" 3500 3
3 "Adaptador" 12500 0
DATOS
```

### std::vector

**Clave** `vector`
**Definición** std::vector almacena elementos contiguos y ajusta su capacidad al crecer.
**Búsqueda** std::vector, vector, array dinámico, colección contigua
**Para recordar** Si necesita reasignar su almacenamiento, las referencias, los punteros y los iteradores anteriores quedan invalidados.

#### Agrega una observación y consulta el frente

**Clave** `comprobar-vector`
**Objetivo** Agrega una observación y consulta el frente y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 18 22\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> lecturas{18, 20};
    lecturas.push_back(22);
    std::cout << lecturas.size() << ' ' << lecturas.front() << ' ' << lecturas.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### size, capacity, reserve

**Clave** `size-capacity-reserve`
**Definición** size cuenta elementos construidos. capacity cuenta cuántos caben sin reasignar y reserve pide una capacidad mínima.
**Búsqueda** vector size, capacity, reserve, capacidad
**Para recordar** reserve no cambia size. Usa resize para crear elementos accesibles por índice.

#### Observa el tamaño después de reservar capacidad

**Clave** `comprobar-size-capacity-reserve`
**Objetivo** Observa el tamaño después de reservar capacidad y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ids{1, 2};
    ids.reserve(8);
    std::cout << ids.size() << ' ' << std::boolalpha << (ids.capacity() >= 8) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### push_back, pop_back, resize

**Clave** `modificar-vector`
**Definición** push_back añade un elemento, pop_back elimina el último y resize cambia el tamaño.
**Búsqueda** vector push_back, vector pop_back, vector resize
**Para recordar** Comprueba que haya elementos antes de pop_back. Si resize crece con un valor explícito, usa ese valor para los nuevos elementos.

#### Ajusta el vector con las tres operaciones

**Clave** `comprobar-modificar-vector`
**Objetivo** Ajusta el vector con las tres operaciones y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 6 0 0\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> unidades{4, 6};
    unidades.push_back(8);
    unidades.pop_back();
    unidades.resize(4, 0);
    std::cout << unidades[0] << ' ' << unidades[1] << ' ' << unidades[2] << ' ' << unidades[3] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### at y operator[]

**Clave** `acceso-vector`
**Definición** En vector, at comprueba el índice y operator[] exige que esté dentro del tamaño del contenedor.
**Búsqueda** vector at, operator[], subscripting, acceso de vector
**Para recordar** En C++20 un índice inválido con [] incumple su precondición. at lanza std::out_of_range.

#### Lee un elemento y maneja un acceso fuera de rango

**Clave** `comprobar-acceso-vector`
**Objetivo** Lee un elemento y maneja un acceso fuera de rango y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\nfuera\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    const std::vector<int> ids{1, 2, 3};
    std::cout << ids[1] << '\n';
    try { std::cout << ids.at(3) << '\n'; }
    catch (const std::out_of_range&) { std::cout << "fuera\n"; }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Búsqueda lineal

**Clave** `busqueda-lineal`
**Definición** La búsqueda lineal compara con cada elemento hasta encontrar una coincidencia o agotar la colección.
**Búsqueda** búsqueda lineal, linear search, recorrido secuencial
**Para recordar** No exige orden previo. Devolver en la primera coincidencia selecciona el primer índice aunque haya duplicados.

#### Busca un identificador presente y otro ausente

**Clave** `comprobar-busqueda-lineal`
**Objetivo** Busca un identificador presente y otro ausente y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\nno existe\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <optional>
#include <vector>

int main() {
    const std::vector<int> ids{2, 1, 2};
    const auto buscar = [&ids](int clave) -> std::optional<std::size_t> {
        for (std::size_t i = 0; i < ids.size(); ++i) if (ids[i] == clave) return i;
        return std::nullopt;
    };
    for (int clave : {2, 99}) {
        if (auto i = buscar(clave)) std::cout << *i << '\n';
        else std::cout << "no existe\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Búsqueda binaria

**Clave** `busqueda-binaria`
**Definición** La búsqueda binaria descarta aproximadamente la mitad del rango ordenado en cada paso.
**Búsqueda** búsqueda binaria, binary search, intervalo semiabierto
**Para recordar** Usa un intervalo [inicio, fin) y calcula su mitad como inicio + (fin - inicio) / 2.

#### Encuentra la primera aparición entre duplicados

**Clave** `comprobar-busqueda-binaria`
**Objetivo** Encuentra la primera aparición entre duplicados y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\nno existe\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> ids{1, 2, 2, 5, 8};
    for (int clave : {2, 7}) {
        std::size_t inicio = 0, fin = ids.size();
        while (inicio < fin) {
            const auto mitad = inicio + (fin - inicio) / 2;
            if (ids[mitad] < clave) inicio = mitad + 1;
            else fin = mitad;
        }
        if (inicio != ids.size() && ids[inicio] == clave) std::cout << inicio << '\n';
        else std::cout << "no existe\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Selección, burbuja e inserción

**Clave** `ordenacion-manual`
**Definición** Selección fija el menor pendiente. Burbuja intercambia vecinos desordenados. Inserción desplaza parte del rango ordenado.
**Búsqueda** selection sort, bubble sort, insertion sort, ordenación manual
**Para recordar** El peor caso de los tres es cuadrático. Inserción con comparación estricta conserva el orden de elementos equivalentes.

#### Ordena los mismos datos con los tres métodos

**Clave** `comprobar-ordenacion-manual`
**Objetivo** Ordena los mismos datos con los tres métodos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1224\n1224\n1224\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <utility>

int main() {
    using Datos = std::array<int, 4>;
    const Datos origen{4, 2, 1, 2};
    auto seleccion = origen, burbuja = origen, insercion = origen;
    for (std::size_t i = 0; i < seleccion.size(); ++i) {
        auto menor = i;
        for (auto j = i + 1; j < seleccion.size(); ++j)
            if (seleccion[j] < seleccion[menor]) menor = j;
        std::swap(seleccion[i], seleccion[menor]);
    }
    for (auto fin = burbuja.size(); fin > 1; --fin)
        for (std::size_t j = 1; j < fin; ++j)
            if (burbuja[j] < burbuja[j - 1]) std::swap(burbuja[j], burbuja[j - 1]);
    for (std::size_t i = 1; i < insercion.size(); ++i) {
        const int valor = insercion[i];
        auto j = i;
        while (j > 0 && valor < insercion[j - 1]) { insercion[j] = insercion[j - 1]; --j; }
        insercion[j] = valor;
    }
    for (const auto& datos : {seleccion, burbuja, insercion}) {
        for (int n : datos) std::cout << n;
        std::cout << '\n';
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Complejidad básica

**Clave** `complejidad`
**Definición** La complejidad describe cómo crecen las operaciones o la memoria al aumentar el tamaño de la entrada.
**Búsqueda** complejidad, Big O, O(n), O(log n), comparaciones
**Para recordar** Identifica qué operación cuentas y bajo qué caso. Una cota asintótica no equivale a tiempo de reloj.

#### Cuenta comparaciones en una búsqueda ausente

**Clave** `comprobar-complejidad`
**Objetivo** Cuenta comparaciones en una búsqueda ausente y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 comparaciones\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>

int main() {
    const std::array<int, 4> datos{2, 4, 7, 10};
    int comparaciones = 0;
    for (int valor : datos) {
        ++comparaciones;
        if (valor == 99) break;
    }
    std::cout << comparaciones << " comparaciones\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Punteros

**Clave** `punteros`

### Definición

**Clave** `definicion`
**Definición** Un puntero puede designar un objeto, representar la posición posterior a un array o ser nulo.
**Búsqueda** punteros, pointer, dirección, tipo de puntero
**Para recordar** Antes de desreferenciar verifica que haya un objeto vivo del tipo adecuado accesible desde el puntero.

#### Lee una medición mediante un puntero

**Clave** `comprobar-definicion`
**Objetivo** Lee una medición mediante un puntero y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int medicion = 19;
    const int* vista = &medicion;
    std::cout << *vista << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Dirección & y desreferencia *

**Clave** `direccion-indireccion`
**Definición** El operador unario & toma una dirección. El operador unario * accede al objeto que el puntero designa.
**Búsqueda** dirección, address-of, dereference, indirection
**Para recordar** Modificar *p modifica el objeto apuntado. Asignar otro valor a p cambia el puntero.

#### Actualiza un entero a través de su dirección

**Clave** `comprobar-direccion-indireccion`
**Objetivo** Actualiza un entero a través de su dirección y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"15\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int saldo = 12;
    int* direccion = &saldo;
    *direccion += 3;
    std::cout << saldo << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### nullptr

**Clave** `nullptr`
**Definición** nullptr expresa el valor nulo y se convierte a un tipo de puntero compatible.
**Búsqueda** nullptr, puntero nulo, null pointer
**Para recordar** Comprueba el puntero antes de desreferenciarlo. Un valor distinto de nullptr tampoco garantiza vida útil.

#### Distingue una selección ausente de una válida

**Clave** `comprobar-nullptr`
**Objetivo** Distingue una selección ausente de una válida y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sin selección\n12\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int cantidad = 12;
    const int* elegido = nullptr;
    if (!elegido) std::cout << "sin selección\n";
    elegido = &cantidad;
    if (elegido) std::cout << *elegido << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Punteros a const y punteros constantes

**Clave** `const-punteros`
**Definición** const T* prohíbe modificar T mediante ese puntero. T* const mantiene fija la dirección almacenada.
**Búsqueda** const T*, T* const, puntero constante, puntero a const
**Para recordar** Const junto al tipo apuntado limita el acceso al objeto. Const junto al nombre del puntero limita su reasignación.

#### Cambia la vista y modifica desde el acceso permitido

**Clave** `comprobar-const-punteros`
**Objetivo** Cambia la vista y modifica desde el acceso permitido y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 5\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int a = 5, b = 5;
    const int* lectura = &a;
    int* const fijo = &a;
    *fijo = 8;
    std::cout << *lectura << ' ';
    lectura = &b;
    std::cout << *lectura << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Punteros y referencias

**Clave** `puntero-referencia`
**Definición** Una referencia se enlaza al inicializarse. Un puntero puede reasignarse y admitir un valor nulo.
**Búsqueda** puntero vs referencia, alias, referencia, referencia reasignable
**Para recordar** Al asignar a una referencia escribes en el objeto enlazado. Al asignar a un puntero cambias su destino.

#### Actualiza el original y redirige el puntero

**Clave** `comprobar-puntero-referencia`
**Objetivo** Actualiza el original y redirige el puntero y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 9\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int a = 3, b = 9;
    int& alias = a;
    int* destino = &a;
    alias = 4;
    destino = &b;
    std::cout << a << ' ' << *destino << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Arrays y decaimiento a puntero

**Clave** `array-decay`
**Definición** En muchas expresiones, un array nativo se convierte en un puntero al primer elemento.
**Búsqueda** array decay, decaimiento, pérdida de tamaño, decay to pointer
**Para recordar** Un parámetro escrito como T[] se ajusta a T*. Pasa también el tamaño o utiliza un rango que lo conserve.

#### Pasa el origen y la longitud por separado

**Clave** `comprobar-array-decay`
**Objetivo** Pasa el origen y la longitud por separado y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 18\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <iterator>

int main() {
    int datos[]{18, 20, 22};
    const auto mostrar = [](const int* inicio, std::size_t n) {
        if (n != 0) std::cout << n << ' ' << *inicio << '\n';
    };
    mostrar(datos, std::size(datos));
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Aritmética y diferencia de punteros

**Clave** `aritmetica-punteros`
**Definición** La suma avanza en elementos, y la resta calcula la distancia entre posiciones del mismo array.
**Búsqueda** pointer arithmetic, ptrdiff_t, aritmética de punteros, one past
**Para recordar** Puedes formar la posición posterior al último elemento y compararla o restarla dentro del mismo array. No la desreferencies.

#### Mide el tramo sin leer fuera

**Clave** `comprobar-aritmetica-punteros`
**Objetivo** Mide el tramo sin leer fuera y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 10\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <iterator>

int main() {
    int datos[]{3, 5, 8, 10};
    const int* primero = datos;
    const int* fin = datos + std::size(datos);
    std::cout << fin - primero << ' ' << *(fin - 1) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Punteros a estructuras y ->

**Clave** `puntero-struct`
**Definición** p->miembro accede al miembro del objeto al que apunta p y equivale a (*p).miembro con punteros nativos.
**Búsqueda** puntero struct, arrow operator, operador flecha, ->
**Para recordar** Usa -> después de comprobar que el puntero designa un objeto vivo.

#### Actualiza las unidades mediante el puntero al registro

**Clave** `comprobar-puntero-struct`
**Objetivo** Actualiza las unidades mediante el puntero al registro y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 2\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Producto { int id; int unidades; };
    Producto caja{7, 3};
    auto* p = &caja;
    --p->unidades;
    std::cout << caja.id << ' ' << caja.unidades << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Parámetros y retornos de puntero

**Clave** `parametros-retorno`
**Definición** Un parámetro de puntero puede permitir acceso opcional. Un retorno prestado sigue sujeto a la vida del objeto original.
**Búsqueda** parámetro puntero, retorno puntero, borrowed pointer, opcional
**Para recordar** Una función puede devolver una dirección tomada del rango recibido si el llamador mantiene vivo ese rango.

#### Devuelve un préstamo o nullptr

**Clave** `comprobar-parametros-retorno`
**Objetivo** Devuelve un préstamo o nullptr y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\nno existe\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <iterator>

int main() {
    const auto buscar = [](const int* inicio, std::size_t n, int clave) -> const int* {
        for (std::size_t i = 0; i < n; ++i) if (inicio[i] == clave) return inicio + i;
        return nullptr;
    };
    const int ids[]{3, 7, 9};
    for (int clave : {7, 8}) {
        if (const int* hallado = buscar(ids, std::size(ids), clave)) std::cout << *hallado << '\n';
        else std::cout << "no existe\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Punteros a funciones

**Clave** `punteros-funciones`
**Definición** Un puntero a función identifica una función con firma compatible y permite invocarla indirectamente.
**Búsqueda** puntero a función, function pointer, callback, firma
**Para recordar** Los paréntesis de int (*)(int) distinguen el puntero a función de una función que devuelve un puntero.

#### Cambia de operación sin cambiar la llamada

**Clave** `comprobar-punteros-funciones`
**Objetivo** Cambia de operación sin cambiar la llamada y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 12\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    using Operacion = int (*)(int);
    Operacion elegido = [](int n) { return n * 2; };
    std::cout << elegido(4) << ' ';
    elegido = [](int n) { return n * 3; };
    std::cout << elegido(4) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Punteros colgantes

**Clave** `dangling`
**Definición** Un puntero queda colgante cuando el objeto al que permitía acceder pierde su vida útil.
**Búsqueda** dangling pointer, puntero colgante, préstamo inválido
**Para recordar** Termina los préstamos antes de destruir el dueño. Poner a nullptr una variable no actualiza copias del puntero.
**Ver también** `memoria/vida-util`, `cadenas/string-view`, `copia-movimiento/propiedad`

#### Termina el préstamo antes de salir del ámbito

**Clave** `comprobar-dangling`
**Objetivo** Termina el préstamo antes de salir del ámbito y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"29\npréstamo cerrado\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const int* vista = nullptr;
    {
        const int medicion = 29;
        vista = &medicion;
        std::cout << *vista << '\n';
        vista = nullptr;
    }
    if (!vista) std::cout << "préstamo cerrado\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Memoria y vida útil

**Clave** `memoria`

### Definición

**Clave** `definicion`
**Definición** El almacenamiento proporciona espacio a un objeto durante cierto periodo. Su vida útil determina cuándo se puede usar como objeto de ese tipo.
**Búsqueda** memoria, almacenamiento, vida útil, lifetime
**Para recordar** Distingue la duración del espacio de las operaciones de construcción y destrucción del objeto.

#### Observa cuándo acaba la vida del recurso

**Clave** `comprobar-definicion`
**Objetivo** Observa cuándo acaba la vida del recurso y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"abierto\ncerrado\nfuera\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Registro {
        Registro() { std::cout << "abierto\n"; }
        ~Registro() { std::cout << "cerrado\n"; }
    };
    { Registro registro; }
    std::cout << "fuera\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Almacenamiento y vida útil

**Clave** `vida-util`
**Definición** Un objeto automático se destruye al salir de su alcance. Uno estático local se inicializa una vez y perdura hasta la terminación del programa.
**Búsqueda** duración de almacenamiento, automatic storage, static storage, vida útil
**Para recordar** El alcance del nombre y la duración del objeto pueden ser diferentes aunque la declaración esté dentro de una función.

#### Distingue el contador local del estático

**Clave** `comprobar-vida-util`
**Objetivo** Distingue el contador local del estático y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 1\n1 2\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const auto visitar = [] {
        int local = 0;
        static int total = 0;
        std::cout << ++local << ' ' << ++total << '\n';
    };
    visitar();
    visitar();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### new y delete

**Clave** `new-delete`
**Definición** new reserva almacenamiento y construye un objeto. delete destruye ese objeto y libera el almacenamiento.
**Búsqueda** new, delete, asignación dinámica, heap
**Para recordar** Cada asignación exitosa con new necesita un dueño claro. En código ordinario, encarga la liberación a unique_ptr o un contenedor.

#### Construye un entero y libera su reserva

**Clave** `comprobar-new-delete`
**Objetivo** Construye un entero y libera su reserva y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int* dueño = new int{18};
    const int copia = *dueño;
    delete dueño;
    dueño = nullptr;
    std::cout << copia << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### new[] y delete[]

**Clave** `new-delete-array`
**Definición** new[] construye un array dinámico. delete[] destruye sus elementos y libera el bloque.
**Búsqueda** new[], delete[], array dinámico, asignación vectorial
**Para recordar** El par debe coincidir. Conserva la longitud para recorrer el array o usa std::vector.

#### Conserva los valores antes de liberar el array

**Clave** `comprobar-new-delete-array`
**Objetivo** Conserva los valores antes de liberar el array y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int* lista = new int[3]{2, 3, 4};
    const int suma = lista[0] + lista[1] + lista[2];
    delete[] lista;
    std::cout << suma << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Fugas, doble liberación y use-after-free

**Clave** `errores-memoria`
**Definición** Una fuga deja recursos sin liberar. Liberar dos veces o acceder después de liberar infringe las reglas de vida útil.
**Búsqueda** fuga de memoria, double free, use-after-free, memory leak
**Para recordar** Expresa la propiedad con RAII. Deja de usar los préstamos antes de que se destruya el dueño.

#### Libera el recurso una vez desde el dueño

**Clave** `comprobar-errores-memoria`
**Objetivo** Libera el recurso una vez desde el dueño y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"uso\nliberado\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>

int main() {
    struct Recurso {
        ~Recurso() { std::cout << "liberado\n"; }
    };
    auto dueño = std::make_unique<Recurso>();
    std::cout << "uso\n";
    dueño.reset();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Comportamiento indefinido

**Clave** `ub`
**Definición** Cuando una ejecución incurre en comportamiento indefinido, el estándar no impone requisitos sobre esa ejecución.
**Búsqueda** UB, undefined behavior, desbordamiento entero, precondición
**Para recordar** Comprueba precondiciones antes de operar. Un resultado observado no convierte una operación indefinida en válida.

#### Comprueba los dos caminos antes de sumar

**Clave** `comprobar-ub`
**Objetivo** Comprueba los dos caminos antes de sumar y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"fuera de rango\n8\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <limits>

int main() {
    const auto sumar_uno = [](int valor) {
        if (valor == std::numeric_limits<int>::max()) std::cout << "fuera de rango\n";
        else std::cout << valor + 1 << '\n';
    };
    sumar_uno(std::numeric_limits<int>::max());
    sumar_uno(7);
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Copia superficial y profunda (caso de registros)

**Clave** `copia-registros`
**Definición** Copiar un puntero conserva la dirección. Copiar un registro con datos por valor puede crear datos independientes.
**Búsqueda** copia superficial, copia profunda, shallow copy, deep copy
**Para recordar** Identifica si los miembros son dueños o préstamos. Un vector de enteros copia sus elementos.

#### Compara el alias compartido con el vector copiado

**Clave** `comprobar-copia-registros`
**Objetivo** Compara el alias compartido con el vector copiado y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 3 9\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    int base = 1;
    struct Vista { int* datos; };
    Vista original{&base};
    const auto copia_vista = original;
    *copia_vista.datos = 8;
    struct Registro { std::vector<int> datos; };
    Registro registro{{3}};
    auto copia_registro = registro;
    copia_registro.datos[0] = 9;
    std::cout << base << ' ' << registro.datos[0] << ' ' << copia_registro.datos[0] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Listas enlazadas educativas

**Clave** `listas-enlazadas`
**Definición** Una lista enlazada conecta cada nodo con el siguiente. El frente permite iniciar el recorrido.
**Búsqueda** lista enlazada, singly linked list, nodo, siguiente
**Para recordar** Antes de destruir un nodo, guarda la posición siguiente. Cada nodo del ejemplo se libera en el mismo dueño.

#### Recorre dos nodos y libera ambos

**Clave** `comprobar-listas-enlazadas`
**Objetivo** Recorre dos nodos y libera ambos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 5\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>
#include <utility>

int main() {
    struct Nodo { int dato; std::unique_ptr<Nodo> siguiente; };
    auto cola = std::make_unique<Nodo>(Nodo{5, nullptr});
    auto lista = std::make_unique<Nodo>(Nodo{2, std::move(cola)});
    std::cout << lista->dato << ' ' << lista->siguiente->dato << '\n';
    while (lista) {
        auto siguiente = std::move(lista->siguiente);
        lista = std::move(siguiente);
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Contenedores frente a asignación manual

**Clave** `contenedores-memoria`
**Definición** Los contenedores estándar gestionan sus objetos y su almacenamiento según sus reglas de propiedad.
**Búsqueda** contenedor RAII, std::vector, asignación manual, memoria de contenedor
**Para recordar** Usa std::vector si necesitas una secuencia dinámica contigua con tamaño administrado.

#### Cambia de tamaño y recorre los datos que existen

**Clave** `comprobar-contenedores-memoria`
**Objetivo** Cambia de tamaño y recorre los datos que existen y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 6 9\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> datos{3, 6};
    datos.push_back(9);
    std::cout << datos[0] << ' ' << datos[1] << ' ' << datos[2] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Clases y objetos

**Clave** `clases`

### Definición

**Clave** `definicion`
**Definición** Una clase define un tipo con estado, operaciones y reglas de acceso. Un objeto es una instancia con su propia vida útil.
**Búsqueda** clase, objeto, class, instancia
**Para recordar** Coloca cerca del estado las operaciones que mantienen sus invariantes.

#### Crea dos instancias independientes

**Clave** `comprobar-definicion`
**Objetivo** Crea dos instancias independientes y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 7\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Contador { int valor{}; void sumar(int n) { valor += n; } };
    Contador entradas, salidas;
    entradas.sumar(3);
    salidas.sumar(7);
    std::cout << entradas.valor << ' ' << salidas.valor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### class y struct

**Clave** `class-struct`
**Definición** class y struct permiten declarar miembros y métodos. Sus reglas de acceso por defecto son private y public, respectivamente.
**Búsqueda** class, struct, acceso por defecto, default access
**Para recordar** La elección del nombre no impide usar constructores, métodos o encapsulamiento.

#### Compara las interfaces de dos tipos

**Clave** `comprobar-class-struct`
**Objetivo** Compara las interfaces de dos tipos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 6\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Punto { int x; };
    class Nivel {
        int valor{6};
    public:
        int leer() const { return valor; }
    };
    std::cout << Punto{4}.x << ' ' << Nivel{}.leer() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Atributos y métodos

**Clave** `miembros`
**Definición** Los miembros de datos representan estado. Las funciones miembro operan sobre un objeto o definen operaciones estáticas del tipo.
**Búsqueda** atributos, métodos, data members, member functions
**Para recordar** Un método de instancia puede acceder a los datos privados de la clase.

#### Consulta el valor a través de un método

**Clave** `comprobar-miembros`
**Objetivo** Consulta el valor a través de un método y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10500\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Producto {
        int precio, unidades;
        int valor() const { return precio * unidades; }
    };
    std::cout << Producto{3500, 3}.valor() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### public, private, protected

**Clave** `acceso`
**Definición** public permite acceso general, private lo reserva a la clase y sus amigos, y protected permite además determinados accesos desde tipos derivados.
**Búsqueda** public, private, protected, access specifiers
**Para recordar** Expón una interfaz pública para que el usuario use el objeto sin tocar su representación.

#### Lee un miembro privado desde la interfaz pública

**Clave** `comprobar-acceso`
**Objetivo** Lee un miembro privado desde la interfaz pública y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"42\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    class Medidor {
        int lectura{42};
    public:
        int leer() const { return lectura; }
    };
    std::cout << Medidor{}.leer() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Comprueba que la lectura directa es privada

**Clave** `rechazar-acceso-privado`
**Objetivo** Comprueba que la lectura directa es privada y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":6,"fragment":"private"}

```cpp
class Medidor {
    int lectura{42};
};
int main() {
    Medidor medidor;
    return medidor.lectura;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Encapsulamiento e invariantes

**Clave** `encapsulamiento`
**Definición** Una invariante es una condición que debe conservar un objeto cuando concluye una operación pública.
**Búsqueda** encapsulamiento, invariante, invariant, validación de estado
**Para recordar** Valida una operación antes de cambiar el estado para que un rechazo lo deje intacto.

#### Retira unidades solo cuando hay existencias

**Clave** `comprobar-encapsulamiento`
**Objetivo** Retira unidades solo cuando hay existencias y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"false 5\ntrue 3\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    class Existencias {
        int unidades{5};
    public:
        bool retirar(int n) {
            if (n < 0 || n > unidades) return false;
            unidades -= n;
            return true;
        }
        int total() const { return unidades; }
    };
    Existencias caja;
    std::cout << std::boolalpha << caja.retirar(6) << ' ' << caja.total() << '\n';
    std::cout << caja.retirar(2) << ' ' << caja.total() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Constructor y lista de inicialización

**Clave** `constructor`
**Definición** Un constructor prepara un objeto. Su lista de inicialización construye bases y miembros antes del cuerpo.
**Búsqueda** constructor, member initializer list, lista de inicialización
**Para recordar** Los miembros se inicializan en orden de declaración. Un miembro const debe recibir su valor durante la inicialización.

#### Inicializa un identificador inmutable

**Clave** `comprobar-constructor`
**Objetivo** Inicializa un identificador inmutable y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 Sensor\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    struct Producto {
        const int id;
        std::string nombre;
        Producto(int clave, const std::string& titulo) : id(clave), nombre(titulo) {}
    };
    const Producto item{3, "Sensor"};
    std::cout << item.id << ' ' << item.nombre << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Constructor por defecto y explicit

**Clave** `constructores-variantes`
**Definición** Un constructor por defecto puede invocarse sin argumentos. explicit evita determinadas conversiones automáticas por construcción.
**Búsqueda** constructor por defecto, explicit, default constructor, conversión implícita
**Para recordar** Puedes ofrecer un estado inicial y pedir una construcción explícita cuando el valor externo haga falta.

#### Construye el nivel por defecto y con un valor

**Clave** `comprobar-constructores-variantes`
**Objetivo** Construye el nivel por defecto y con un valor y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 7 false\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

int main() {
    struct Nivel {
        int valor{};
        Nivel() = default;
        explicit Nivel(int n) : valor(n) {}
    };
    std::cout << Nivel{}.valor << ' ' << Nivel{7}.valor << ' ' << std::boolalpha
              << std::is_convertible_v<int, Nivel> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Destructor

**Clave** `destructor`
**Definición** El destructor de una clase se invoca al terminar la vida de un objeto y permite liberar sus recursos.
**Búsqueda** destructor, destructor de clase, destrucción, scope exit
**Para recordar** Las variables construidas dentro del mismo bloque se destruyen en orden inverso.

#### Observa el orden al salir del bloque

**Clave** `comprobar-destructor`
**Objetivo** Observa el orden al salir del bloque y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"fin B\nfin A\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Marca { char id; ~Marca() { std::cout << "fin " << id << '\n'; } };
    Marca a{'A'};
    Marca b{'B'};
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Métodos const

**Clave** `metodos-const`
**Definición** Una función miembro const puede invocarse sobre un objeto const y trata el objeto como de solo lectura a través de this.
**Búsqueda** método const, const member function, const correctness
**Para recordar** Declara const las consultas que no cambian el estado observable. Conserva la validación de vida útil de lo que devuelvan.

#### Consulta un objeto const

**Clave** `comprobar-metodos-const`
**Objetivo** Consulta un objeto const y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Contador {
        int valor;
        int leer() const { return valor; }
    };
    const Contador contador{7};
    std::cout << contador.leer() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### this

**Clave** `this`
**Definición** Dentro de una función miembro no estática, this apunta al objeto asociado a la llamada.
**Búsqueda** this, puntero this, self, objeto actual
**Para recordar** Usa this-> para distinguir un miembro de un parámetro que lo oculta. *this representa el objeto actual.

#### Devuelve el objeto para encadenar una actualización

**Clave** `comprobar-this`
**Objetivo** Devuelve el objeto para encadenar una actualización y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"22\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Medidor {
        int valor{};
        Medidor& fijar(int valor) { this->valor = valor; return *this; }
    };
    Medidor m;
    std::cout << m.fijar(18).fijar(22).valor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Miembros static

**Clave** `static`
**Definición** Un miembro de datos static es compartido por las instancias. Un método static no dispone de this.
**Búsqueda** miembro static, static member, dato compartido, inline static
**Para recordar** Consulta miembros estáticos por nombre de clase para indicar que pertenecen al tipo.

#### Cuenta dos construcciones

**Clave** `comprobar-static`
**Objetivo** Cuenta dos construcciones y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Equipo {
    inline static int total{};
    Equipo() { ++total; }
};
int main() {
    Equipo a, b;
    std::cout << Equipo::total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### friend

**Clave** `friend`
**Definición** Una declaración friend concede acceso a miembros privados y protegidos a una función o clase identificada.
**Búsqueda** friend, función amiga, amistad, acceso privado
**Para recordar** Concede el acceso a la operación que lo necesita. La amistad no convierte una función libre en método.

#### Compara dos valores privados desde una función amiga

**Clave** `comprobar-friend`
**Objetivo** Compara dos valores privados desde una función amiga y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true\n","stderr":"","status":0}

```cpp
#include <iostream>

class Tarifa {
    int centavos;
public:
    explicit Tarifa(int valor) : centavos(valor) {}
    friend bool menor(const Tarifa& a, const Tarifa& b) { return a.centavos < b.centavos; }
};
int main() { std::cout << std::boolalpha << menor(Tarifa{350}, Tarifa{475}) << '\n'; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Composición y agregación

**Clave** `composicion`
**Definición** Por composición, un objeto contiene otro como miembro y controla su vida útil. Una relación de agregación puede referirse a un objeto con dueño externo.
**Búsqueda** composición, agregación, composition, objeto miembro
**Para recordar** Un miembro por valor vive dentro del objeto. Una referencia o puntero prestado exige conservar vivo el objeto externo.

#### Combina un componente propio y una referencia prestada

**Clave** `comprobar-composicion`
**Objetivo** Combina un componente propio y una referencia prestada y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Norte: 21\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    struct Sensor { int grados; };
    struct Estacion {
        Sensor sensor;
        const std::string& región;
    };
    const std::string zona{"Norte"};
    Estacion local{{21}, zona};
    std::cout << local.región << ": " << local.sensor.grados << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Copia, movimiento y RAII

**Clave** `copia-movimiento`

### Definición

**Clave** `definicion`
**Definición** La copia construye un estado equivalente. El movimiento puede transferir recursos. RAII vincula la administración del recurso a la vida del objeto.
**Búsqueda** copia, movimiento, RAII, resource ownership
**Para recordar** Elige tipos que ya administren recursos para que los miembros especiales del tipo sigan sus reglas automáticamente.

#### Compara el original con una copia modificada

**Clave** `comprobar-definicion`
**Objetivo** Compara el original con una copia modificada y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor Cable\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>

int main() {
    struct Ficha { std::string nombre; };
    Ficha original{"Sensor"};
    auto copia = original;
    copia.nombre = "Cable";
    std::cout << original.nombre << ' ' << copia.nombre << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Constructor de copia

**Clave** `constructor-copia`
**Definición** El constructor de copia construye otro objeto a partir de una instancia existente.
**Búsqueda** constructor copia, copy constructor, const T&
**Para recordar** Un constructor T(const T&) puede copiar desde un objeto const. Si los miembros representan propiedad, sus tipos deben expresar cómo copiarla.

#### Observa una copia que instancia un objeto nuevo

**Clave** `comprobar-constructor-copia`
**Objetivo** Observa una copia que instancia un objeto nuevo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"copia\n3 7\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Marcador {
        int nivel;
        explicit Marcador(int n) : nivel(n) {}
        Marcador(const Marcador& otro) : nivel(otro.nivel) { std::cout << "copia\n"; }
    };
    const Marcador origen{3};
    Marcador copia{origen};
    copia.nivel = 7;
    std::cout << origen.nivel << ' ' << copia.nivel << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Asignación de copia

**Clave** `asignacion-copia`
**Definición** La asignación de copia actualiza un objeto que ya existe a partir de otro objeto.
**Búsqueda** copy assignment, asignación copia, operator=
**Para recordar** Devuelve T& desde un operador de asignación usual y conserva un estado válido incluso en autoasignación.

#### Copia el valor a una instancia ya construida

**Clave** `comprobar-asignacion-copia`
**Objetivo** Copia el valor a una instancia ya construida y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"asignación\n4\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Medidor {
        int nivel;
        Medidor& operator=(const Medidor& otro) {
            nivel = otro.nivel;
            std::cout << "asignación\n";
            return *this;
        }
    };
    Medidor salida{1};
    const Medidor entrada{4};
    salida = entrada;
    std::cout << salida.nivel << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Referencias rvalue T&&

**Clave** `rvalue`
**Definición** Una referencia rvalue a un tipo concreto puede enlazarse a un temporal o a una expresión que permite tratar el objeto como movible.
**Búsqueda** T&&, rvalue reference, xvalue, referencia rvalue
**Para recordar** Una variable con nombre es una expresión lvalue al usar su nombre, incluso si se declaró como referencia rvalue.

#### Distingue una variable con nombre del temporal

**Clave** `comprobar-rvalue`
**Objetivo** Distingue una variable con nombre del temporal y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"temporal\nvariable\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const auto usar = [] (int&&) { std::cout << "temporal\n"; };
    usar(7);
    int&& referencia = 9;
    const auto leer = [] (int&) { std::cout << "variable\n"; };
    leer(referencia);
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### std::move y estado movido

**Clave** `move`
**Definición** std::move convierte una expresión en rvalue. Una operación posterior decide si toma sus recursos o la copia.
**Búsqueda** std::move, estado movido, moved-from, move semantics
**Para recordar** En tipos estándar, el objeto movido sigue válido según su contrato. No supongas que toda cadena movida quede vacía.

#### Asigna un valor nuevo al origen después de mover

**Clave** `comprobar-move`
**Objetivo** Asigna un valor nuevo al origen después de mover y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor Cable\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <utility>

int main() {
    std::string origen{"Sensor"};
    std::string destino{std::move(origen)};
    origen = "Cable";
    std::cout << destino << ' ' << origen << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Constructor y asignación de movimiento

**Clave** `operaciones-movimiento`
**Definición** El constructor de movimiento crea una instancia. La asignación de movimiento reemplaza el estado de una existente.
**Búsqueda** move constructor, move assignment, transferencia de propiedad
**Para recordar** Si el tipo establece un estado posterior preciso, compruébalo. unique_ptr queda vacío cuando transfiere la propiedad.

#### Transfiere el mismo recurso por construcción y asignación

**Clave** `comprobar-operaciones-movimiento`
**Objetivo** Transfiere el mismo recurso por construcción y asignación y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true 7\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto origen = std::make_unique<int>(7);
    auto paso = std::move(origen);
    auto final = std::make_unique<int>(1);
    final = std::move(paso);
    std::cout << std::boolalpha << (origen == nullptr) << ' ' << (paso == nullptr) << ' ' << *final << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### = default y = delete

**Clave** `default-delete`
**Definición** = default solicita la implementación generada de una función especial. = delete declara que una operación no se puede usar.
**Búsqueda** default delete, = default, = delete, función eliminada
**Para recordar** Puedes permitir construcción y movimiento, pero prohibir copia de un objeto que representa propiedad exclusiva.

#### Consulta qué operaciones conserva un tipo

**Clave** `comprobar-default-delete`
**Objetivo** Consulta qué operaciones conserva un tipo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

int main() {
    struct Llave {
        Llave() = default;
        Llave(const Llave&) = delete;
        Llave(Llave&&) = default;
    };
    std::cout << std::boolalpha << std::is_default_constructible_v<Llave> << ' '
              << std::is_copy_constructible_v<Llave> << ' ' << std::is_move_constructible_v<Llave> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Comprueba que una llave no se puede copiar

**Clave** `rechazar-copia`
**Objetivo** Comprueba que una llave no se puede copiar y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":7,"fragment":"deleted"}

```cpp
struct Llave {
    Llave() = default;
    Llave(const Llave&) = delete;
};
int main() {
    const Llave original;
    const Llave copia{original};
    (void)copia;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Regla de cero, tres y cinco

**Clave** `reglas-especiales`
**Definición** La regla de cero delega recursos a sus miembros. Las reglas de tres y cinco recuerdan revisar copia, destrucción y movimiento si el tipo administra recursos directamente.
**Búsqueda** regla de cero, regla de tres, regla de cinco, special member functions
**Para recordar** Combina RAII y miembros con propiedad clara antes de escribir funciones especiales personalizadas.

#### Delega la copia profunda al contenedor

**Clave** `comprobar-reglas-especiales`
**Objetivo** Delega la copia profunda al contenedor y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 3\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    struct Serie { std::vector<int> valores; };
    Serie base{{19, 21}};
    auto editada = base;
    editada.valores.push_back(22);
    std::cout << base.valores.size() << ' ' << editada.valores.size() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### RAII

**Clave** `raii`
**Definición** RAII gestiona un recurso a través de la construcción y destrucción de su dueño.
**Búsqueda** RAII, resource acquisition is initialization, gestión de recursos
**Para recordar** Un dueño automático se destruye al salir del bloque, incluso por retorno temprano o por una excepción que desenrolle el bloque.
**Ver también** `memoria/vida-util`, `excepciones/stack-unwinding`

#### Observa la liberación tras un retorno temprano

**Clave** `comprobar-raii`
**Objetivo** Observa la liberación tras un retorno temprano y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"adquirir\nliberar\nestado 7\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    struct Sesion {
        Sesion() { std::cout << "adquirir\n"; }
        ~Sesion() { std::cout << "liberar\n"; }
    };
    const auto tarea = [] { Sesion sesión; return 7; };
    const int estado = tarea();
    std::cout << "estado " << estado << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### unique_ptr y make_unique

**Clave** `unique-ptr`
**Definición** unique_ptr representa un dueño exclusivo. make_unique construye el objeto bajo esa propiedad.
**Búsqueda** unique_ptr, std::unique_ptr, make_unique, propiedad única
**Para recordar** Mueve el unique_ptr para transferir propiedad. Usa su acceso prestado únicamente mientras siga vivo el dueño.

#### Abandona la propiedad al transferir un recurso

**Clave** `comprobar-unique-ptr`
**Objetivo** Abandona la propiedad al transferir un recurso y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true 18\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto dueño = std::make_unique<int>(18);
    auto siguiente = std::move(dueño);
    std::cout << std::boolalpha << (dueño == nullptr) << ' ' << *siguiente << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### shared_ptr y make_shared

**Clave** `shared-ptr`
**Definición** shared_ptr permite que varios dueños mantengan vivo un objeto. make_shared crea el objeto y gestiona su propiedad compartida.
**Búsqueda** shared_ptr, std::shared_ptr, make_shared, propiedad compartida
**Para recordar** El recurso se destruye cuando se pierde la última propiedad fuerte. Compartir propiedad no sincroniza las operaciones sobre el objeto.

#### Libera el recurso cuando sale su último dueño

**Clave** `comprobar-shared-ptr`
**Objetivo** Libera el recurso cuando sale su último dueño y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\nvivo\nliberado\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>

int main() {
    struct Recurso { ~Recurso() { std::cout << "liberado\n"; } };
    auto primero = std::make_shared<Recurso>();
    auto segundo = primero;
    primero.reset();
    std::cout << segundo.use_count() << "\nvivo\n";
    segundo.reset();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### weak_ptr

**Clave** `weak-ptr`
**Definición** weak_ptr observa un objeto con propiedad compartida sin prolongar su vida. lock intenta obtener un dueño fuerte temporal.
**Búsqueda** weak_ptr, std::weak_ptr, weak pointer, lock, expired
**Para recordar** Usa el resultado de lock para acceder. Si devuelve un puntero vacío, ya no queda un dueño fuerte.

#### Distingue un objeto vivo de una referencia expirada

**Clave** `comprobar-weak-ptr`
**Objetivo** Distingue un objeto vivo de una referencia expirada y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\nexpirado\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>

int main() {
    auto dueño = std::make_shared<int>(8);
    std::weak_ptr<int> vista = dueño;
    if (auto prestado = vista.lock()) std::cout << *prestado << '\n';
    dueño.reset();
    if (!vista.lock()) std::cout << "expirado\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Propiedad y préstamos

**Clave** `propiedad`
**Definición** El dueño se encarga del recurso. Una función puede tomar una referencia temporal sin hacerse responsable de destruirlo.
**Búsqueda** propiedad, préstamo, ownership, borrowed reference, préstamo const
**Para recordar** Usa const T& para una lectura obligatoria prestada. Recibe unique_ptr por valor cuando la función adquiere la propiedad.

#### Presta el dato y conserva al dueño

**Clave** `comprobar-propiedad`
**Objetivo** Presta el dato y conserva al dueño y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18\n18\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>

int main() {
    const auto consultar = [](const int& prestado) { std::cout << prestado << '\n'; };
    auto dueño = std::make_unique<int>(18);
    consultar(*dueño);
    std::cout << *dueño << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Excepciones y errores

**Clave** `excepciones`

### Definición

**Clave** `definicion`
**Definición** Una excepción permite propagar un fallo a un manejador. El programa también puede expresar fallos esperados con un estado explícito.
**Búsqueda** excepciones, errores, exception, error handling
**Para recordar** Documenta qué errores devuelve una operación y cuáles propaga como excepciones.

#### Transforma una excepción en un estado de operación

**Clave** `comprobar-definicion`
**Objetivo** Transforma una excepción en un estado de operación y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"operación inválida\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    const auto validar = [](int n) { if (n < 0) throw std::invalid_argument{"cantidad"}; };
    try { validar(-1); }
    catch (const std::invalid_argument&) { std::cout << "operación inválida\n"; }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### try y catch

**Clave** `try-catch`
**Definición** try delimita un bloque y catch maneja excepciones que coincidan con su tipo.
**Búsqueda** try catch, manejar excepción, handler, excepción por referencia
**Para recordar** Captura por referencia const y ordena primero los tipos más específicos.

#### Captura un fallo de rango y continúa

**Clave** `comprobar-try-catch`
**Objetivo** Captura un fallo de rango y continúa y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"fuera\nsigue\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    try { throw std::out_of_range{"fuera"}; }
    catch (const std::out_of_range& problema) { std::cout << problema.what() << '\n'; }
    std::cout << "sigue\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### throw y relanzamiento

**Clave** `throw`
**Definición** throw con expresión crea una excepción. throw sin expresión relanza la excepción que se está manejando.
**Búsqueda** throw, rethrow, relanzar excepción, propagación
**Para recordar** Relanza con throw; dentro del manejador para conservar el tipo original. Sin una excepción activa, esa forma termina el programa.

#### Registra el fallo antes de relanzar

**Clave** `comprobar-throw`
**Objetivo** Registra el fallo antes de relanzar y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"registrado\nfuera\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    try {
        try { throw std::out_of_range{"fuera"}; }
        catch (const std::exception&) { std::cout << "registrado\n"; throw; }
    } catch (const std::out_of_range& problema) {
        std::cout << problema.what() << '\n';
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Excepciones estándar

**Clave** `exception`
**Definición** std::exception es la base de numerosas excepciones de biblioteca. what permite consultar un mensaje asociado.
**Búsqueda** std::exception, invalid_argument, out_of_range, what
**Para recordar** Para una prueba reproducible, usa un mensaje que defina el ejemplo o verifica el tipo que exige la biblioteca.

#### Maneja diferentes tipos mediante su clase base

**Clave** `comprobar-exception`
**Objetivo** Maneja diferentes tipos mediante su clase base y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"argumento\nrango\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    for (int caso : {0, 1}) {
        try {
            if (caso == 0) throw std::invalid_argument{"argumento"};
            throw std::out_of_range{"rango"};
        } catch (const std::exception& problema) {
            std::cout << problema.what() << '\n';
        }
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Desenrollado y RAII

**Clave** `stack-unwinding`
**Definición** Al propagarse una excepción hasta un manejador, se destruyen los objetos automáticos ya construidos en los ámbitos que se abandonan.
**Búsqueda** stack unwinding, desenrollado, destrucción, RAII excepción
**Para recordar** Los recursos deben tener dueño antes de una operación que pueda fallar.
**Ver también** `clases/destructor`, `copia-movimiento/raii`

#### Comprueba el orden de destrucción al lanzar

**Clave** `comprobar-stack-unwinding`
**Objetivo** Comprueba el orden de destrucción al lanzar y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"adquirir A\nadquirir B\nliberar B\nliberar A\ncapturada\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    struct Marca {
        char nombre;
        explicit Marca(char id) : nombre(id) { std::cout << "adquirir " << nombre << '\n'; }
        ~Marca() { std::cout << "liberar " << nombre << '\n'; }
    };
    try {
        Marca a{'A'}, b{'B'};
        throw std::runtime_error{"fallo"};
    } catch (const std::runtime_error&) {
        std::cout << "capturada\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### noexcept

**Clave** `noexcept`
**Definición** Una función declarada noexcept no permite que salga una excepción. El operador noexcept inspecciona si una expresión es potencialmente lanzadora.
**Búsqueda** noexcept, especificación de excepción, non-throwing
**Para recordar** Si una excepción escapa a noexcept, se llama a std::terminate. Usa la declaración cuando puedas cumplirla.

#### Consulta dos contratos de llamada sin ejecutarlos

**Clave** `comprobar-noexcept`
**Objetivo** Consulta dos contratos de llamada sin ejecutarlos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    const auto fijo = []() noexcept { return 7; };
    const auto variable = []() { throw std::runtime_error{"fallo"}; };
    std::cout << std::boolalpha << noexcept(fijo()) << ' ' << noexcept(variable()) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Garantías de excepción

**Clave** `garantias`
**Definición** La garantía básica conserva invariantes y recursos. La fuerte preserva el estado anterior. La de no lanzamiento evita que se propague una excepción.
**Búsqueda** guarantees, strong guarantee, garantía básica, garantía fuerte
**Para recordar** Para preservar el estado anterior, valida y prepara el cambio antes de la operación que lo confirma.

#### Conserva el estado si la actualización falla

**Clave** `comprobar-garantias`
**Objetivo** Conserva el estado si la actualización falla y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n8\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    int nivel = 5;
    const auto actualizar = [&nivel](int nuevo) {
        if (nuevo < 0) throw std::invalid_argument{"nivel"};
        nivel = nuevo;
    };
    try { actualizar(-2); }
    catch (const std::invalid_argument&) { std::cout << nivel << '\n'; }
    actualizar(8);
    std::cout << nivel << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Códigos de error y std::error_code

**Clave** `error-code`
**Definición** std::error_code empareja un valor con su categoría y permite comprobar el error sin usar excepciones para ese fallo.
**Búsqueda** std::error_code, std::errc, código de error, error category
**Para recordar** Compara la condición con un valor de std::errc cuando sea aplicable y evita depender del mensaje localizado.

#### Distingue el error de una operación satisfactoria

**Clave** `comprobar-error-code`
**Objetivo** Distingue el error de una operación satisfactoria y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"inválido\ncorrecto\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <system_error>

int main() {
    const auto verificar = [](int n) {
        return n < 0 ? std::make_error_code(std::errc::invalid_argument) : std::error_code{};
    };
    if (verificar(-3) == std::errc::invalid_argument) std::cout << "inválido\n";
    if (!verificar(2)) std::cout << "correcto\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### assert y static_assert

**Clave** `assert`
**Definición** assert comprueba una condición en ejecución si está activo. static_assert exige que la condición constante sea cierta durante la compilación.
**Búsqueda** assert, static_assert, NDEBUG, aserción
**Para recordar** Usa comprobaciones normales para datos externos. Con NDEBUG, assert puede desaparecer y su argumento dejar de evaluarse.

#### Comprueba una capacidad constante y una invariante local

**Clave** `comprobar-assert`
**Objetivo** Comprueba una capacidad constante y una invariante local y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}

```cpp
#include <array>
#include <cassert>
#include <iostream>

int main() {
    constexpr std::array<int, 3> muestras{1, 2, 3};
    static_assert(muestras.size() == 3);
    const int total = muestras[0] + muestras[1];
    assert(total == 3);
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Archivos y flujos

**Clave** `archivos`

### Definición

**Clave** `definicion`
**Definición** Un flujo representa una fuente o destino de datos y conserva banderas que describen el estado de cada operación.
**Búsqueda** archivos, flujos, file stream, entrada salida de archivos
**Para recordar** Comprueba la apertura y luego el resultado de la operación. La apertura exitosa no garantiza que los datos sean válidos.

#### Abre un flujo y extrae el primer dato

**Clave** `comprobar-definicion`
**Objetivo** Abre un flujo y extrae el primer dato y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19\n","stderr":"","status":0}
**Archivos de entrada** ["datos/lecturas.txt"]

```cpp
#include <fstream>
#include <iostream>

int main() {
    std::ifstream entrada{"datos/lecturas.txt"};
    int valor{};
    if (!(entrada >> valor)) { std::cerr << "Lectura inválida\n"; return 1; }
    std::cout << valor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### istringstream y ostringstream

**Clave** `stringstream`
**Definición** Los flujos de cadena leen desde memoria o construyen texto con la misma interfaz de extracción e inserción que otros flujos.
**Búsqueda** istringstream, ostringstream, stringstream, flujos de cadena
**Para recordar** Usa istringstream para parsear una línea completa sin consumir datos de la siguiente.

#### Extrae una pareja y prepara su informe

**Clave** `comprobar-stringstream`
**Objetivo** Extrae una pareja y prepara su informe y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Suma: 12\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <sstream>

int main() {
    std::istringstream linea{"7 5"};
    int a{}, b{};
    if (!(linea >> a >> b)) return 1;
    std::ostringstream salida;
    salida << "Suma: " << a + b;
    std::cout << salida.str() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### ifstream

**Clave** `ifstream`
**Definición** ifstream abre un archivo en modo de lectura y ofrece operaciones de extracción.
**Búsqueda** ifstream, std::ifstream, lectura de archivo
**Para recordar** Comprueba el estado al abrir. Una extracción posterior puede fallar por datos inválidos, fin o un error de lectura.

#### Lee un número y comprueba que se extrajo

**Clave** `comprobar-ifstream`
**Objetivo** Lee un número y comprueba que se extrajo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19\n","stderr":"","status":0}
**Archivos de entrada** ["datos/lecturas.txt"]

```cpp
#include <fstream>
#include <iostream>

int main() {
    std::ifstream archivo{"datos/lecturas.txt"};
    if (!archivo) { std::cerr << "No se abrió el archivo\n"; return 1; }
    int medida{};
    if (!(archivo >> medida)) { std::cerr << "No hay una medida válida\n"; return 2; }
    std::cout << medida << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza un archivo con texto en lugar de la medida

**Clave** `rechazar-medida-invalida`
**Objetivo** Rechaza un archivo con texto en lugar de la medida y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"","stderr":"Medida inválida\n","status":2}
**Archivos de entrada** ["datos/lecturas-invalidas.txt"]

```cpp
#include <fstream>
#include <iostream>

int main() {
    std::ifstream archivo{"datos/lecturas-invalidas.txt"};
    if (!archivo) { std::cerr << "No se abrió el archivo\n"; return 1; }
    int medida{};
    if (!(archivo >> medida)) { std::cerr << "Medida inválida\n"; return 2; }
    std::cout << medida << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### ofstream

**Clave** `ofstream`
**Definición** ofstream escribe en un archivo. El modo de salida por defecto reemplaza el contenido anterior al abrir.
**Búsqueda** ofstream, std::ofstream, escritura, truncado
**Para recordar** Usa ios::app para añadir al final. Comprueba también el estado después de cerrar si necesitas verificar la escritura.

#### Escribe una fila y comprueba el cierre

**Clave** `comprobar-ofstream`
**Objetivo** Escribe una fila y comprueba el cierre y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"grabado\n","stderr":"","status":0}
**Archivos esperados** {"informe.txt": "Sensor,19\n"}

```cpp
#include <fstream>
#include <iostream>

int main() {
    std::ofstream salida{"informe.txt"};
    if (!salida) return 1;
    salida << "Sensor,19\n";
    salida.close();
    if (!salida) return 2;
    std::cout << "grabado\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### fstream y modos de apertura

**Clave** `fstream`
**Definición** fstream permite leer y escribir. Los indicadores in, out, trunc, app y binary determinan cómo se abre y usa el archivo.
**Búsqueda** fstream, ios::in, ios::out, ios::trunc, ios::app, modos de apertura
**Para recordar** Combina los modos con |. trunc descarta el contenido, mientras app coloca cada escritura al final.

#### Escribe y vuelve a leer los datos con el mismo flujo

**Clave** `comprobar-fstream`
**Objetivo** Escribe y vuelve a leer los datos con el mismo flujo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ON\n","stderr":"","status":0}
**Archivos esperados** {"estado.txt": "ON\n"}

```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::fstream archivo{"estado.txt", std::ios::in | std::ios::out | std::ios::trunc};
    if (!archivo) return 1;
    archivo << "ON\n";
    archivo.seekg(0);
    std::string estado;
    if (!(archivo >> estado)) return 2;
    std::cout << estado << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Lectura por líneas y EOF

**Clave** `lectura-lineas`
**Definición** getline extrae una línea. El bucle avanza solo mientras la extracción sea válida, incluso si la última línea carece de salto final.
**Búsqueda** getline, EOF, lectura por líneas, CSV sencillo
**Para recordar** Usa while (getline(...)). Comprueba bad y distingue el fin normal de un fallo de lectura.
**Nota** Este recorrido cuenta filas de una semilla sencilla. Para interpretar campos con comillas, comas o saltos internos hace falta un parser CSV.

#### Cuenta las tres filas de la semilla de productos

**Clave** `comprobar-lectura-lineas`
**Objetivo** Cuenta las tres filas de la semilla de productos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 productos\n","stderr":"","status":0}
**Archivos de entrada** ["datos/productos.csv"]

```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ifstream entrada{"datos/productos.csv"};
    std::string linea;
    if (!std::getline(entrada, linea) || linea != "id,nombre,precio_centavos,unidades") return 1;
    int filas = 0;
    while (std::getline(entrada, linea)) {
        if (!linea.empty()) ++filas;
    }
    if (entrada.bad() || !entrada.eof()) return 2;
    std::cout << filas << " productos\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Lee la última línea aunque no termine en salto

**Clave** `leer-final-sin-salto`
**Objetivo** Lee la última línea aunque no termine en salto y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}
**Archivos de entrada** ["datos/lecturas.txt"]

```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ifstream entrada{"datos/lecturas.txt"};
    if (!entrada) return 1;
    int filas = 0;
    std::string linea;
    while (std::getline(entrada, linea)) ++filas;
    if (entrada.bad() || !entrada.eof()) return 2;
    std::cout << filas << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### seekg, seekp, tellg, tellp

**Clave** `posicion`
**Definición** seekg y seekp mueven posiciones de lectura y escritura. tellg y tellp consultan la posición correspondiente.
**Búsqueda** seekg, seekp, tellg, tellp, posición del flujo
**Para recordar** Comprueba el estado antes de usar la posición devuelta. Usa modo binario si quieres trabajar por posiciones de byte.

#### Sobrescribe un byte y mide la posición actual

**Clave** `comprobar-posicion`
**Objetivo** Sobrescribe un byte y mide la posición actual y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 2 aXc\n","stderr":"","status":0}
**Archivos esperados** {"posicion.bin": [97, 88, 99]}

```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::fstream archivo{"posicion.bin", std::ios::in | std::ios::out | std::ios::binary | std::ios::trunc};
    if (!archivo) return 1;
    archivo.write("abc", 3);
    const auto escritos = archivo.tellp();
    archivo.seekp(1, std::ios::beg);
    archivo.put('X');
    archivo.seekg(2, std::ios::beg);
    const auto lectura = archivo.tellg();
    archivo.seekg(0, std::ios::beg);
    std::string bytes(3, '\0');
    if (!archivo.read(bytes.data(), 3)) return 2;
    std::cout << escritos << ' ' << lectura << ' ' << bytes << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Lectura y escritura binaria

**Clave** `binario`
**Definición** Los flujos binarios permiten transferir bytes sin traducción de texto, con read y write para bloques de tamaño conocido.
**Búsqueda** archivo binario, binary file, read, write, endianness
**Para recordar** Define los bytes del formato de manera explícita. Volcar un struct puede depender del tamaño, relleno y orden de bytes de la plataforma.

#### Escribe cuatro bytes y comprueba el mayor

**Clave** `comprobar-binario`
**Objetivo** Escribe cuatro bytes y comprueba el mayor y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20. Ejecuta en un directorio nuevo para crear el archivo de salida.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"255 4\n","stderr":"","status":0}
**Archivos esperados** {"muestra.bin": [0, 127, 255, 1]}

```cpp
#include <array>
#include <fstream>
#include <iostream>

int main() {
    const std::array<unsigned char, 4> datos{0, 127, 255, 1};
    std::ofstream salida{"muestra.bin", std::ios::binary};
    if (!salida.write(reinterpret_cast<const char*>(datos.data()), datos.size())) return 1;
    salida.close();
    if (!salida) return 2;
    std::ifstream entrada{"muestra.bin", std::ios::binary};
    std::array<unsigned char, 4> copia{};
    if (!entrada.read(reinterpret_cast<char*>(copia.data()), copia.size())) return 3;
    std::cout << static_cast<int>(copia[2]) << ' ' << entrada.gcount() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### std::filesystem (C++17)

**Clave** `filesystem`
**Definición** std::filesystem ofrece rutas y operaciones de archivos con un modelo común desde C++17.
**Búsqueda** std::filesystem, path, file_size, ruta de archivo
**Para recordar** Combina componentes con /. Las APIs que reciben std::error_code permiten comprobar fallos sin depender del texto del sistema.

#### Consulta el tamaño de un archivo por su ruta

**Clave** `comprobar-filesystem`
**Objetivo** Consulta el tamaño de un archivo por su ruta y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"datos/lecturas.txt 8\n","stderr":"","status":0}
**Archivos de entrada** ["datos/lecturas.txt"]

```cpp
#include <filesystem>
#include <iostream>
#include <system_error>

int main() {
    const auto ruta = std::filesystem::path{"datos"} / "lecturas.txt";
    std::error_code error;
    const auto bytes = std::filesystem::file_size(ruta, error);
    if (error) return 1;
    std::cout << ruta.generic_string() << ' ' << bytes << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Preprocesador y compilación separada

**Clave** `preprocesador`

### Definición

**Clave** `definicion`
**Definición** El preprocesamiento prepara los tokens de cada unidad de traducción. El compilador produce objetos y el enlazador conecta sus símbolos.
**Búsqueda** preprocesador, compilación separada, objetos, linker
**Para recordar** Una declaración permite compilar el uso. Para una función usada normalmente también hace falta una definición durante el enlace.
**Ver también** `preprocesador/traduccion-enlazado`

#### Combina una declaración con su definición

**Clave** `comprobar-definicion`
**Objetivo** Combina una declaración con su definición y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n","stderr":"","status":0}

```cpp
#include <iostream>

int duplicar(int valor);
int main() { std::cout << duplicar(4) << '\n'; }
```

```cpp doble.cpp
int duplicar(int valor) { return valor * 2; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp doble.cpp -o ejemplo &&
    ./ejemplo
```

### #include y cabeceras

**Clave** `include`
**Definición** include incorpora una cabecera a la unidad actual. Una cabecera propia suele publicar el contrato de un módulo.
**Búsqueda** #include, include, headers, cabecera
**Para recordar** Incluye directamente la cabecera que declara lo que usas. "#include entre comillas" se usa habitualmente para archivos del proyecto.

#### Importa una constante definida en una cabecera

**Clave** `comprobar-include`
**Objetivo** Importa una constante definida en una cabecera y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n","stderr":"","status":0}

```cpp
#include <iostream>

#include "config.h"
int main() {
    std::cout << capacidad << '\n';
}
```

```c config.h
inline constexpr int capacidad = 8;
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Guardas de inclusión

**Clave** `include-guards`
**Definición** Una guarda de inclusión evita procesar varias veces el cuerpo de una misma cabecera dentro de una unidad de traducción.
**Búsqueda** include guard, guarda, #ifndef, doble inclusión
**Para recordar** Usa una macro con nombre único para cada cabecera.

#### Incluye la misma cabecera dos veces sin redefinir su tipo

**Clave** `comprobar-include-guards`
**Objetivo** Incluye la misma cabecera dos veces sin redefinir su tipo y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n","stderr":"","status":0}

```cpp
#include <iostream>

#include "medida.h"
#include "medida.h"
int main() { std::cout << Medida{7}.valor << '\n'; }
```

```c medida.h
#ifndef ALLDOC_CPP_MEDIDA_H
#define ALLDOC_CPP_MEDIDA_H

struct Medida { int valor; };

#endif
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### #define y macros

**Clave** `define`
**Definición** define crea una sustitución de tokens. Una macro con parámetros puede repetir expresiones o cambiar su precedencia.
**Búsqueda** #define, macro, preprocessor macro, sustitución textual
**Para recordar** Prefiere constexpr o una función para expresar valores u operaciones con tipos. Evita pasar efectos secundarios a una macro.

#### Expande una macro con una expresión como argumento

**Clave** `comprobar-define`
**Objetivo** Expande una macro con una expresión como argumento y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"25\n","stderr":"","status":0}

```cpp
#include <iostream>

#define CUADRADO(x) ((x) * (x))
int main() {
    std::cout << CUADRADO(2 + 3) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### #if, #ifdef, #elif, #endif, #undef

**Clave** `compilacion-condicional`
**Definición** if y sus variantes del preprocesador eligen qué tokens llegan al compilador según las macros definidas.
**Búsqueda** #if, #ifdef, #elif, #endif, #undef, compilación condicional
**Para recordar** Un nombre controlado por el comando de compilación permite seleccionar capacidades de la plataforma.

#### Genera dos ejecutables con opciones distintas

**Clave** `comprobar-compilacion-condicional`
**Objetivo** Genera dos ejecutables con opciones distintas y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"normal\ndetallado\n","stderr":"","status":0}

```cpp
#include <iostream>

#ifdef DETALLE
constexpr const char* modo = "detallado";
#else
constexpr const char* modo = "normal";
#endif
int main() { std::cout << modo << '\n'; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o normal &&
    ./normal &&
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -DDETALLE main.cpp -o detallado &&
    ./detallado
```

### Unidad de traducción y enlazado

**Clave** `traduccion-enlazado`
**Definición** Una unidad de traducción contiene el código fuente ya preprocesado. El enlazador resuelve las referencias entre los objetos compilados.
**Búsqueda** unidad de traducción, translation unit, enlazado, .o
**Para recordar** Compila cada archivo .cpp con -c y enlaza los objetos con el driver de C++.
**Ver también** `colecciones-basicas/definicion`

#### Compila dos unidades y enlaza sus objetos

**Clave** `comprobar-traduccion-enlazado`
**Objetivo** Compila dos unidades y enlaza sus objetos y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

```cpp
#include <iostream>

#include "tasas.h"
int main() { std::cout << sumar_tasa(6) << '\n'; }
```

```c tasas.h
int sumar_tasa(int base);
```

```cpp tasas.cpp
#include "tasas.h"

int sumar_tasa(int base) { return base + 3; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c main.cpp -o main.o &&
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -c tasas.cpp -o tasas.o &&
c++ main.o tasas.o -o ejemplo &&
    ./ejemplo
```

### namespace y std::

**Clave** `namespace`
**Definición** Un namespace introduce un ámbito de nombres. std contiene nombres de la biblioteca estándar.
**Búsqueda** namespace, std::, espacio de nombres, alcance cualificado
**Para recordar** Califica los nombres al usar dos APIs distintas que ofrecen el mismo identificador.

#### Llama a dos funciones homónimas sin ambigüedad

**Clave** `comprobar-namespace`
**Objetivo** Llama a dos funciones homónimas sin ambigüedad y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 8\n","stderr":"","status":0}

```cpp
#include <iostream>

namespace ventas { int total() { return 5; } }
namespace bodega { int total() { return 8; } }
int main() { std::cout << ventas::total() << ' ' << bodega::total() << '\n'; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### extern, linkage y ODR

**Clave** `linkage-odr`
**Definición** extern puede declarar una entidad definida en otro lugar. El linkage determina qué declaraciones nombran la misma entidad.
**Búsqueda** extern, linkage, ODR, one definition rule, regla de una definición
**Para recordar** Para un objeto ordinario compartido, coloca la declaración extern en una cabecera y la definición en un único archivo.

#### Comparte una variable con una única definición

**Clave** `comprobar-linkage-odr`
**Objetivo** Comparte una variable con una única definición y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```cpp
#include <iostream>

#include "limite.h"
int main() { std::cout << limite << '\n'; }
```

```c limite.h
extern int limite;
```

```cpp limite.cpp
#include "limite.h"

int limite = 12;
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp limite.cpp -o ejemplo &&
    ./ejemplo
```

### Bibliotecas estáticas y dinámicas

**Clave** `bibliotecas`
**Definición** El enlazador extrae objetos de una biblioteca estática. Una biblioteca dinámica se carga de acuerdo con las reglas del sistema.
**Búsqueda** biblioteca estática, biblioteca dinámica, ar, shared library, dylib
**Para recordar** La biblioteca dinámica debe estar disponible al ejecutar. Las extensiones y la búsqueda dependen del sistema.

#### Usa la misma función desde una biblioteca estática y una dinámica

**Clave** `comprobar-bibliotecas`
**Objetivo** Usa la misma función desde una biblioteca estática y una dinámica y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20, ar y una terminal POSIX en Linux o macOS.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"17\n17\n","stderr":"","status":0}

```cpp
#include <iostream>

#include "saldo.h"
int main() { std::cout << con_cargo(15) << '\n'; }
```

```c saldo.h
int con_cargo(int importe);
```

```cpp saldo.cpp
#include "saldo.h"

int con_cargo(int importe) { return importe + 2; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fPIC -c saldo.cpp -o saldo.o &&
ar rcs libsaldo.a saldo.o &&
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp ./libsaldo.a -o estatico &&
./estatico || exit 1

case "$(uname -s)" in
    Linux)
        c++ -shared saldo.o -o libsaldo.so &&
        c++ -std=c++20 main.cpp ./libsaldo.so -Wl,-rpath,'$ORIGIN' -o dinamico
        ;;
    Darwin)
        c++ -dynamiclib saldo.o -Wl,-install_name,@rpath/libsaldo.dylib -o libsaldo.dylib &&
        c++ -std=c++20 main.cpp ./libsaldo.dylib -Wl,-rpath,@executable_path -o dinamico
        ;;
    *)
        printf '%s\n' 'Este comando requiere Linux o macOS' >&2
        exit 1
        ;;
esac && ./dinamico
```

## Herencia

**Clave** `herencia`

### Definición

**Clave** `definicion`
**Definición** La herencia incorpora un subobjeto de la clase base en cada instancia de la derivada. Así puedes reutilizar estado y operaciones de la base.
**Búsqueda** herencia, inheritance, clase base, clase derivada, relación es un
**Para recordar** Usa herencia pública cuando un objeto derivado pueda cumplir el contrato de la base.

#### Usa una operación heredada del equipo

**Clave** `reutilizar-base`
**Objetivo** Construye un sensor y consulta su nombre mediante la operación que hereda de `Equipo`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"equipo: sala norte\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

struct Equipo {
    std::string_view nombre;
    void identificar() const { std::cout << "equipo: " << nombre << '\n'; }
};

struct Sensor : Equipo {
    int temperatura;
};

int main() {
    const Sensor sala{{"sala norte"}, 21};
    sala.identificar();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Clase base y derivada

**Clave** `base-derivada`
**Definición** Una derivada contiene la parte base y puede declarar miembros propios. Con herencia pública puedes pasar la derivada a una función que recibe una referencia a la base.
**Búsqueda** base y derivada, base class, derived class, referencia base
**Para recordar** Una referencia a la base permite acceder a su interfaz y conserva el objeto completo.

#### Consulta la base y la parte específica

**Clave** `leer-dos-partes`
**Objetivo** Pasa el sensor como referencia a `Equipo`. Luego lee el valor propio del sensor.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Serie: 42\nLectura: 19\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Equipo { int serie; };
struct Sensor : Equipo { int lectura; };

void identificar(const Equipo& equipo) {
    std::cout << "Serie: " << equipo.serie << '\n';
}

int main() {
    const Sensor exterior{{42}, 19};
    identificar(exterior);
    std::cout << "Lectura: " << exterior.lectura << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Herencia `public`, `protected`, `private`

**Clave** `acceso-herencia`
**Definición** El acceso de herencia determina cómo se ven los miembros públicos y protegidos de la base a través de la derivada.
**Búsqueda** herencia public, herencia protected, herencia private, acceso a base
**Para recordar** Con `public` los miembros conservan su acceso. `protected` los expone como protegidos y `private` como privados. Los miembros privados de la base siguen bajo control de la base.

#### Compara conversiones accesibles desde fuera

**Clave** `comprobar-conversiones`
**Objetivo** Comprueba qué derivada se puede convertir a un puntero de la base desde un contexto externo a la jerarquía.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false false\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

struct Equipo {};
struct Publico : public Equipo {};
struct Protegido : protected Equipo {};
struct Privado : private Equipo {};

int main() {
    std::cout << std::boolalpha << std::is_convertible_v<Publico*, Equipo*> << ' '
              << std::is_convertible_v<Protegido*, Equipo*> << ' '
              << std::is_convertible_v<Privado*, Equipo*> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza convertir una base privada desde fuera

**Clave** `rechazo-base-privada`
**Objetivo** Localiza la conversión inaccesible. Si el sensor debe cumplir la interfaz pública de `Equipo`, declara la herencia como `public` y vuelve a compilar.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":4,"fragment":"base"}

```cpp
struct Equipo {};
struct Sensor : private Equipo {};
void usar(Equipo&) {}
int main() { Sensor dispositivo; usar(dispositivo); }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Construcción y destrucción en jerarquías

**Clave** `orden-construccion`
**Definición** Se construyen primero las bases y luego los miembros, antes del cuerpo de la derivada. Al destruir, se invierte el orden de construcción.
**Búsqueda** orden de construcción, orden de destrucción, constructor base, destructor derivado
**Para recordar** Entre bases directas no virtuales y entre miembros manda el orden de declaración, con independencia de cómo se escriba la lista de inicialización.

#### Observa el orden de base, miembro y derivada

**Clave** `trazar-jerarquia`
**Objetivo** Crea un equipo derivado dentro de un bloque. La salida muestra cuándo se construye y destruye cada parte.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Construye base\nConstruye miembro\nConstruye derivada\nDestruye derivada\nDestruye miembro\nDestruye base\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Base {
    Base() { std::cout << "Construye base\n"; }
    ~Base() { std::cout << "Destruye base\n"; }
};

struct Miembro {
    Miembro() { std::cout << "Construye miembro\n"; }
    ~Miembro() { std::cout << "Destruye miembro\n"; }
};

struct Derivada : Base {
    Miembro parte;
    Derivada() { std::cout << "Construye derivada\n"; }
    ~Derivada() { std::cout << "Destruye derivada\n"; }
};

int main() {
    { const Derivada equipo; }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Ocultación de nombres y `using`

**Clave** `ocultacion`
**Definición** Un miembro declarado en la derivada puede ocultar todos los miembros homónimos de la base, incluso si sus parámetros son diferentes.
**Búsqueda** ocultación, name hiding, using Base, sobrecargas heredadas
**Para recordar** Usa `using Base::nombre` para incluir las variantes de la base al resolver la llamada en la derivada.

#### Recupera una sobrecarga de la base

**Clave** `recuperar-sobrecarga`
**Objetivo** Compara la llamada con entero y la llamada con texto. Quita la declaración `using` para observar cuál deja de compilar.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Canal: 7\nEtiqueta: norte\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

struct Base {
    void configurar(int n) const { std::cout << "Canal: " << n << '\n'; }
};

struct Sensor : Base {
    using Base::configurar;
    void configurar(std::string_view nombre) const { std::cout << "Etiqueta: " << nombre << '\n'; }
};

int main() {
    const Sensor equipo;
    equipo.configurar(7);
    equipo.configurar("norte");
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Herencia múltiple

**Clave** `herencia-multiple`
**Definición** Una clase puede tener varias bases directas. Cada base puede contribuir con estado y con su propia interfaz.
**Búsqueda** herencia múltiple, multiple inheritance, miembro ambiguo, calificación
**Para recordar** Si dos bases ofrecen el mismo nombre, califica la llamada con la clase a la que quieres acceder.

#### Distingue dos miembros homónimos

**Clave** `calificar-llamadas`
**Objetivo** Lee dos canales distintos usando el nombre de la base que controla cada uno.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Entrada: 5\nSalida: 8\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Entrada { int canal() const { return 5; } };
struct Salida { int canal() const { return 8; } };
struct Controlador : Entrada, Salida {};

int main() {
    const Controlador io;
    std::cout << "Entrada: " << io.Entrada::canal() << '\n';
    std::cout << "Salida: " << io.Salida::canal() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Bases virtuales y diamante

**Clave** `herencia-virtual`
**Definición** La herencia virtual hace que distintas ramas de una jerarquía compartan la misma base virtual en el objeto completo.
**Búsqueda** base virtual, herencia virtual, diamante, diamond inheritance
**Para recordar** La clase más derivada inicializa la base virtual. Sin herencia virtual, las dos ramas del ejemplo contendrían dos subobjetos de esa base.

#### Comprueba que las dos ramas comparten la base

**Clave** `compartir-base`
**Objetivo** Compara las direcciones convertidas a puntero de la base sin imprimirlas. Las dos vistas observan el mismo número de serie.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true 17\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Identidad {
    int serie;
    explicit Identidad(int n) : serie(n) {}
};
struct Medicion : virtual Identidad { Medicion() : Identidad(1) {} };
struct Control : virtual Identidad { Control() : Identidad(2) {} };
struct Equipo : Medicion, Control { Equipo() : Identidad(17) {} };

int main() {
    const Equipo equipo;
    const Medicion& medicion = equipo;
    const Control& control = equipo;
    const Identidad* a = &medicion;
    const Identidad* b = &control;
    std::cout << std::boolalpha << (a == b) << ' ' << b->serie << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Composición frente a herencia

**Clave** `composicion-herencia`
**Definición** Por composición un objeto contiene otro como miembro y delega tareas. La herencia pública expresa una relación en la que la derivada puede usarse como base.
**Búsqueda** composición, herencia, composición frente a herencia, delegación
**Para recordar** Si el equipo tiene un reloj, guarda el reloj como miembro. Expón solo las operaciones que necesita el equipo.

#### Delega la consulta a un componente

**Clave** `delegar-reloj`
**Objetivo** Pide la hora al controlador y observa cómo la obtiene del reloj que contiene.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Hora: 9\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Reloj {
    int hora;
    int leer() const { return hora; }
};

class Controlador {
    Reloj reloj;
public:
    explicit Controlador(int hora) : reloj{hora} {}
    int hora() const { return reloj.leer(); }
};

int main() {
    const Controlador central{9};
    std::cout << "Hora: " << central.hora() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Polimorfismo

**Clave** `polimorfismo`

### Definición

**Clave** `definicion`
**Definición** El polimorfismo permite usar varios tipos concretos a través de una interfaz común. Con funciones virtuales se selecciona la implementación del objeto concreto en ejecución.
**Búsqueda** polimorfismo, polymorphism, interfaz común, despacho dinámico
**Para recordar** Conserva la identidad del objeto con referencias o punteros a la base cuando uses despacho dinámico.

#### Invoca la misma operación en dos dispositivos

**Clave** `describir-dispositivos`
**Objetivo** Pasa cada instancia por la misma referencia de base. La operación elige la salida del dispositivo recibido.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor ambiente\nActuador activo\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

struct Equipo {
    virtual std::string_view estado() const = 0;
    virtual ~Equipo() = default;
};

struct Sensor : Equipo {
    std::string_view estado() const override { return "Sensor ambiente"; }
};

struct Actuador : Equipo {
    std::string_view estado() const override { return "Actuador activo"; }
};

void informar(const Equipo& equipo) {
    std::cout << equipo.estado() << '\n';
}

int main() {
    informar(Sensor{});
    informar(Actuador{});
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Tipo estático y dinámico

**Clave** `tipos-estatico-dinamico`
**Definición** El tipo estático se deduce de cómo está declarada la expresión. El tipo dinámico corresponde al objeto concreto que designa la expresión.
**Búsqueda** tipo estático, tipo dinámico, static type, dynamic type, decltype, typeid
**Para recordar** Una referencia a `Equipo` puede designar un `Sensor`. Para consultar el tipo dinámico con `typeid` se necesita una expresión glvalue de tipo polimórfico.

#### Distingue la referencia del objeto que designa

**Clave** `comparar-tipos`
**Objetivo** Comprueba el tipo declarado con `decltype` y el tipo del objeto en ejecución con `typeid`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>
#include <typeinfo>

struct Equipo { virtual ~Equipo() = default; };
struct Sensor : Equipo {};

int main() {
    Sensor sala;
    Equipo& equipo = sala;
    std::cout << std::boolalpha << std::is_same_v<decltype(equipo), Equipo&> << ' '
              << (typeid(equipo) == typeid(Sensor)) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `virtual`

**Clave** `virtual`
**Definición** Una función miembro virtual permite seleccionar una implementación redefinida según el objeto que recibe la llamada.
**Búsqueda** virtual, función virtual, virtual function, despacho dinámico
**Para recordar** Una llamada calificada con el nombre de la clase selecciona explícitamente esa implementación. Una llamada virtual sin calificar usa el despacho dinámico.

#### Compara despacho y llamada calificada

**Clave** `comparar-despacho`
**Objetivo** Llama al método por referencia dos veces. En la segunda llamada, califica el método con la clase base.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor\nEquipo\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

struct Equipo {
    virtual std::string_view nombre() const { return "Equipo"; }
    virtual ~Equipo() = default;
};

struct Sensor : Equipo {
    std::string_view nombre() const override { return "Sensor"; }
};

int main() {
    const Sensor sensor;
    const Equipo& equipo = sensor;
    std::cout << equipo.nombre() << '\n' << equipo.Equipo::nombre() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `override` y `final`

**Clave** `override-final`
**Definición** `override` exige que un método redefina una función virtual de la base. `final` impide una nueva redefinición de ese método o una nueva derivación de esa clase.
**Búsqueda** override, final, sobrescritura, firma virtual, cv-qualifier
**Para recordar** Conserva los calificadores de la firma, incluido `const` cuando aparece en el método base. Escribe `override` para que el compilador detecte discrepancias.

#### Sobrescribe un método const y ciérralo

**Clave** `redefinir-metodo`
**Objetivo** Usa una referencia a la base y comprueba que se ejecuta la redefinición marcada con `final`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"17\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Equipo {
    virtual int medir() const { return 0; }
    virtual ~Equipo() = default;
};

struct Sensor : Equipo {
    int medir() const override final { return 17; }
};

int main() {
    const Sensor sensor;
    const Equipo& equipo = sensor;
    std::cout << equipo.medir() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza una firma que pierde const

**Clave** `rechazo-firma-distinta`
**Objetivo** Localiza la función que declara `override` sin coincidencia con la base. Agrega `const` antes de `override`, como en la receta anterior.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":5,"fragment":"override"}

```cpp
struct Equipo {
    virtual int medir() const { return 0; }
};
struct Sensor : Equipo {
    int medir() override { return 17; }
};
int main() {}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

#### Rechaza una redefinición de un método final

**Clave** `rechazo-metodo-final`
**Objetivo** El segundo sensor intenta reemplazar un método cerrado. Quita esa redefinición para heredar la implementación. Cambia el contrato de la base solo si una extensión debe poder reemplazarlo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":6,"fragment":"final"}

```cpp
struct Sensor {
    virtual int medir() const final { return 17; }
};

struct SensorRemoto : Sensor {
    int medir() const override { return 21; }
};
int main() {}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Funciones virtuales puras

**Clave** `virtual-pura`
**Definición** El especificador `= 0` marca una función virtual como pura. Un tipo con una función cuyo último override sigue siendo puro permanece abstracto.
**Búsqueda** virtual pura, pure virtual, pure specifier, contrato obligatorio
**Para recordar** Para crear una instancia concreta del ejemplo, implementa la operación que la base deja pendiente.

#### Implementa una operación pendiente

**Clave** `implementar-medicion`
**Objetivo** Invoca `medir` desde la interfaz y observa la medición del objeto concreto.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"21\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Equipo {
    virtual int medir() const = 0;
    virtual ~Equipo() = default;
};

struct Sensor : Equipo {
    int medir() const override { return 21; }
};

int main() {
    const Sensor sala;
    const Equipo& equipo = sala;
    std::cout << equipo.medir() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Clases abstractas

**Clave** `abstractas`
**Definición** Una clase abstracta sirve de base e interfaz. Los objetos concretos pueden usarse mediante punteros o referencias a ella.
**Búsqueda** clase abstracta, abstract class, interfaz, instanciar clase abstracta
**Para recordar** Crea el objeto de un tipo concreto y usa la referencia a la base al definir el consumidor.

#### Recibe un objeto concreto por su interfaz

**Clave** `recibir-interfaz`
**Objetivo** Comprueba los dos tipos con `std::is_abstract_v` y llama a una operación del tipo concreto mediante la interfaz.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false\n42 W\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

struct Dispositivo {
    virtual int potencia() const = 0;
    virtual ~Dispositivo() = default;
};

struct Lampara : Dispositivo {
    int potencia() const override { return 42; }
};

int main() {
    const Lampara luz;
    const Dispositivo& carga = luz;
    std::cout << std::boolalpha << std::is_abstract_v<Dispositivo> << ' '
              << std::is_abstract_v<Lampara> << '\n';
    std::cout << carga.potencia() << " W\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza una instancia abstracta

**Clave** `rechazo-instancia-abstracta`
**Objetivo** Detecta qué requisito queda pendiente. Declara una derivada que implemente `potencia() const` e instancia esa derivada.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":5,"fragment":"abstract"}

```cpp
struct Dispositivo {
    virtual int potencia() const = 0;
};
int main() {
    Dispositivo carga;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Destructor virtual

**Clave** `destructor-virtual`
**Definición** Un destructor virtual permite destruir mediante un puntero de la base un objeto que en realidad pertenece a una derivada.
**Búsqueda** destructor virtual, virtual destructor, unique_ptr base, destrucción polimórfica
**Para recordar** Cuando el usuario puede destruir por medio de la interfaz, ofrece un destructor público virtual. `unique_ptr<Base>` usa la misma regla al liberar el objeto.
**Ver también** `herencia/orden-construccion`, `copia-movimiento/raii`

#### Libera un sensor por medio de su interfaz

**Clave** `destruir-por-base`
**Objetivo** Libera una instancia de la derivada a través de `unique_ptr<Equipo>`. Observa que primero termina la derivada.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Destruye sensor\nDestruye equipo\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>

struct Equipo {
    virtual ~Equipo() { std::cout << "Destruye equipo\n"; }
};

struct Sensor : Equipo {
    ~Sensor() override { std::cout << "Destruye sensor\n"; }
};

int main() {
    std::unique_ptr<Equipo> equipo = std::make_unique<Sensor>();
    equipo.reset();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Reto de B3 · recorrer y liberar equipos polimórficos

**Clave** `equipos-polimorficos`
**Objetivo** Recorre el sensor y el actuador por la interfaz común. Agrega un tercer equipo con su propio mensaje sin cambiar el recorrido. Retira desde el final para observar el orden de destrucción.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor: 21 C\nActuador: encendido\nDestruye actuador\nDestruye sensor\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>
#include <vector>

class Equipo {
public:
    virtual void describir() const = 0;
    virtual ~Equipo() = default;
};

class Sensor final : public Equipo {
public:
    void describir() const override { std::cout << "Sensor: 21 C\n"; }
    ~Sensor() override { std::cout << "Destruye sensor\n"; }
};

class Actuador final : public Equipo {
public:
    void describir() const override { std::cout << "Actuador: encendido\n"; }
    ~Actuador() override { std::cout << "Destruye actuador\n"; }
};

int main() {
    std::vector<std::unique_ptr<Equipo>> equipos;
    equipos.push_back(std::make_unique<Sensor>());
    equipos.push_back(std::make_unique<Actuador>());
    for (const auto& equipo : equipos) equipo->describir();
    while (!equipos.empty()) equipos.pop_back();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Object slicing

**Clave** `slicing`
**Definición** El recorte de objeto ocurre al copiar la parte base de un objeto derivado a un nuevo objeto del tipo base. El nuevo objeto carece de la parte derivada.
**Búsqueda** slicing, object slicing, recorte de objeto, copia por valor
**Para recordar** Recibe por referencia a la base si quieres conservar el tipo dinámico del argumento.

#### Compara pasar por valor y por referencia

**Clave** `observar-recorte`
**Objetivo** Envía el mismo sensor a dos funciones. La primera crea otra instancia de la base y la segunda conserva el sensor.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"valor: Equipo\nreferencia: Sensor\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

struct Equipo {
    virtual std::string_view nombre() const { return "Equipo"; }
    virtual ~Equipo() = default;
};

struct Sensor : Equipo {
    std::string_view nombre() const override { return "Sensor"; }
};

void por_valor(Equipo equipo) {
    std::cout << "valor: " << equipo.nombre() << '\n';
}

void por_referencia(const Equipo& equipo) {
    std::cout << "referencia: " << equipo.nombre() << '\n';
}

int main() {
    const Sensor sala;
    por_valor(sala);
    por_referencia(sala);
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `dynamic_cast`

**Clave** `dynamic-cast`
**Definición** `dynamic_cast` permite comprobar una conversión dentro de una jerarquía. Para bajar de una base a una derivada se usa una base polimórfica.
**Búsqueda** dynamic_cast, downcast, bad_cast, conversión comprobada
**Para recordar** Si el destino es un puntero, comprueba si el resultado es nulo. Si el destino es una referencia y la conversión falla, se lanza `std::bad_cast`.

#### Observa éxito y fallo de la conversión

**Clave** `comprobar-conversion`
**Objetivo** Intenta recuperar el sensor desde dos dispositivos. Comprueba el resultado nulo del puntero y el fallo para la referencia.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor: 19\nSin sensor\nReferencia incompatible\n","stderr":"","status":0}

```cpp
#include <initializer_list>
#include <iostream>
#include <typeinfo>

struct Equipo { virtual ~Equipo() = default; };
struct Sensor : Equipo { int valor = 19; };
struct Actuador : Equipo {};

int main() {
    const Sensor sensor;
    const Actuador actuador;
    for (const Equipo* equipo : {static_cast<const Equipo*>(&sensor), static_cast<const Equipo*>(&actuador)}) {
        if (const auto* medicion = dynamic_cast<const Sensor*>(equipo)) {
            std::cout << "Sensor: " << medicion->valor << '\n';
        } else {
            std::cout << "Sin sensor\n";
        }
    }
    const Equipo& dispositivo = actuador;
    try {
        (void)dynamic_cast<const Sensor&>(dispositivo);
    } catch (const std::bad_cast&) {
        std::cout << "Referencia incompatible\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### RTTI y `typeid`

**Clave** `rtti`
**Definición** RTTI permite consultar información de tipos en ejecución. Con `typeid` y una expresión que designa un objeto polimórfico se obtiene información sobre su tipo dinámico.
**Búsqueda** RTTI, typeid, std::type_info, identificación de tipos, bad_typeid
**Para recordar** Compara los resultados de `typeid` directamente. `name()` puede variar entre compiladores.

#### Distingue el tipo del puntero y el del objeto

**Clave** `identificar-tipo-dinamico`
**Objetivo** Consulta el puntero y el objeto apuntado. Cada expresión tiene reglas de tipo distintas.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <typeinfo>

struct Equipo { virtual ~Equipo() = default; };
struct Sensor : Equipo {};

int main() {
    const Sensor sensor;
    const Equipo* equipo = &sensor;
    std::cout << std::boolalpha << (typeid(equipo) == typeid(const Equipo*)) << ' '
              << (typeid(*equipo) == typeid(Sensor)) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Despacho en construcción/destrucción

**Clave** `despacho-construccion`
**Definición** Cuando un constructor o destructor llama a un método virtual sobre el objeto que está construyendo o destruyendo, el despacho se limita a la clase de ese constructor o destructor.
**Búsqueda** despacho en constructor, despacho en destructor, virtual calls in constructor, class.cdtor
**Para recordar** Prepara la parte derivada en su constructor. Si necesitas la operación más derivada, llámala cuando la instancia completa ya exista.

#### Traza el despacho en las distintas etapas

**Clave** `trazar-despacho-por-etapa`
**Objetivo** Compara el método que se ejecuta desde la base, desde la derivada y cuando el objeto ya está completo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Construye Equipo\nConstruye Sensor\nActivo Sensor\nDestruye Sensor\nDestruye Equipo\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

struct Equipo {
    Equipo() { std::cout << "Construye " << tipo() << '\n'; }
    virtual std::string_view tipo() const { return "Equipo"; }
    virtual ~Equipo() { std::cout << "Destruye " << tipo() << '\n'; }
};

struct Sensor : Equipo {
    Sensor() { std::cout << "Construye " << tipo() << '\n'; }
    std::string_view tipo() const override { return "Sensor"; }
    ~Sensor() override { std::cout << "Destruye " << tipo() << '\n'; }
};

int main() {
    const Sensor sala;
    const Equipo& equipo = sala;
    std::cout << "Activo " << equipo.tipo() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Colecciones polimórficas y `clone`

**Clave** `clone`
**Definición** Una operación virtual `clone` delega la copia al tipo concreto. El resultado puede vivir en la misma colección de punteros a la base.
**Búsqueda** clone, copia polimórfica, polymorphic clone, vector unique_ptr
**Para recordar** Devuelve `unique_ptr<Base>` en la interfaz y en la redefinición. La covarianza de retornos virtuales no convierte tipos distintos de `unique_ptr` en firmas equivalentes.

#### Clona el objeto completo y modifica solo la copia

**Clave** `clonar-sensor`
**Objetivo** Agrega el clon a la misma colección. Actualiza un valor del clon y comprueba que el original sigue intacto.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor: 21\nSensor: 24\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <memory>
#include <utility>
#include <vector>

struct Equipo {
    virtual std::unique_ptr<Equipo> clone() const = 0;
    virtual void ajustar(int valor) = 0;
    virtual void mostrar() const = 0;
    virtual ~Equipo() = default;
};

class Sensor : public Equipo {
    int grados;
public:
    explicit Sensor(int n) : grados(n) {}
    std::unique_ptr<Equipo> clone() const override { return std::make_unique<Sensor>(*this); }
    void ajustar(int valor) override { grados = valor; }
    void mostrar() const override { std::cout << "Sensor: " << grados << '\n'; }
};

int main() {
    std::vector<std::unique_ptr<Equipo>> equipos;
    equipos.push_back(std::make_unique<Sensor>(21));
    auto copia = equipos.front()->clone();
    copia->ajustar(24);
    equipos.push_back(std::move(copia));
    for (const auto& equipo : equipos) equipo->mostrar();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Sobrecarga de operadores

**Clave** `sobrecarga-operadores`

### Definición

**Clave** `definicion`
**Definición** La sobrecarga asigna una operación de un tipo propio a un operador que ya existe en C++.
**Búsqueda** sobrecarga de operadores, operator overloading, operador para clases
**Para recordar** Conserva la intención habitual del operador. Por ejemplo, `a + b` suele devolver un valor sin cambiar los operandos.

#### Suma dos desplazamientos

**Clave** `sumar-desplazamientos`
**Objetivo** Comprueba que la suma produce un vector nuevo a partir de los componentes de cada operando.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 5\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Desplazamiento { int x, y; };

Desplazamiento operator+(Desplazamiento a, Desplazamiento b) {
    return {a.x + b.x, a.y + b.y};
}

int main() {
    const auto total = Desplazamiento{2, 4} + Desplazamiento{5, 1};
    std::cout << total.x << ' ' << total.y << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Reglas y restricciones

**Clave** `reglas`
**Definición** Una función que sobrecarga un operador debe involucrar al menos un operando de clase o enumeración. Su sintaxis conserva precedencia, asociación y número de operandos.
**Búsqueda** reglas de operadores, precedencia de operadores, operator overloading rules, tipos propios
**Para recordar** La sobrecarga usa operadores existentes. Operadores como `.` y `::` no se pueden sobrecargar. Evita `&&` y `||` sobrecargados si dependes del cortocircuito.

#### Suma un entero a un tipo propio

**Clave** `sumar-a-tipo-propio`
**Objetivo** Comprueba cómo el operando de tipo `Puntos` permite elegir la sobrecarga.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Puntos { int cantidad; };

Puntos operator+(Puntos base, int extra) {
    return {base.cantidad + extra};
}

int main() {
    const Puntos total = Puntos{12} + 7;
    std::cout << total.cantidad << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza redefinir la suma de dos enteros

**Clave** `rechazo-operador-enteros`
**Objetivo** Observa el rechazo de `operator+`. Dale un tipo propio a uno de los operandos, como en la receta anterior, o usa una función con otro nombre para operar dos enteros.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":1,"fragment":"operator+"}

```cpp
int operator+(int a, int b) { return a - b; }
int main() {}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Operadores unarios

**Clave** `unarios`
**Definición** Un operador unario toma un operando. Si se implementa como miembro, ese operando es el propio objeto.
**Búsqueda** operador unario, unary operator, negación, operator-
**Para recordar** Decide si la operación devuelve un valor nuevo o cambia el objeto, según el significado habitual del operador.

#### Invierte el desplazamiento

**Clave** `invertir-tramo`
**Objetivo** Aplica la negación unaria y compara el valor nuevo con el original.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 -3\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Tramo {
    int pasos;
    Tramo operator-() const { return {-pasos}; }
};

int main() {
    const Tramo ida{3};
    const Tramo vuelta = -ida;
    std::cout << ida.pasos << ' ' << vuelta.pasos << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Operadores binarios

**Clave** `binarios`
**Definición** Un operador binario toma dos operandos. Una función libre permite declarar ambos tipos explícitamente, mientras un operador miembro recibe el izquierdo como objeto.
**Búsqueda** operador binario, binary operator, operator+, operator+=
**Para recordar** Para implementar `+` puedes reutilizar `+=` sobre una copia del operando izquierdo.

#### Reutiliza la suma que modifica el acumulador

**Clave** `reutilizar-suma`
**Objetivo** Suma dos cantidades sin alterar la primera. Comprueba que ambos resultados tienen valores distintos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"350 475\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Centavos {
    int valor;
    Centavos& operator+=(Centavos otro) {
        valor += otro.valor;
        return *this;
    }
};

Centavos operator+(Centavos izquierda, Centavos derecha) {
    izquierda += derecha;
    return izquierda;
}

int main() {
    const Centavos base{350};
    const Centavos total = base + Centavos{125};
    std::cout << base.valor << ' ' << total.valor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Prefijo y sufijo

**Clave** `incremento-decremento`
**Definición** La versión prefija no recibe parámetro extra y la sufija se distingue por un parámetro `int`. Por convención, el prefijo ofrece el valor actualizado y el sufijo conserva el anterior.
**Búsqueda** operator++, operator--, prefijo, sufijo, postfix, prefix
**Para recordar** Implementa la versión sufija guardando el estado previo y delegando la actualización a la prefija.

#### Contrasta el valor anterior con el actualizado

**Clave** `comparar-prefijo-sufijo`
**Objetivo** Captura el resultado de cada variante antes de pasar a la siguiente y comprueba el estado final.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 7 7 5 5\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Contador {
    int valor;
    Contador& operator++() { ++valor; return *this; }
    Contador operator++(int) {
        const Contador anterior = *this;
        ++*this;
        return anterior;
    }
    Contador& operator--() { --valor; return *this; }
    Contador operator--(int) {
        const Contador anterior = *this;
        --*this;
        return anterior;
    }
};

int main() {
    Contador cuenta{5};
    const auto anterior = cuenta++;
    const auto vigente = ++cuenta;
    const auto previo = cuenta--;
    const auto final = --cuenta;
    std::cout << anterior.valor << ' ' << vigente.valor << ' ' << previo.valor
              << ' ' << final.valor << ' ' << cuenta.valor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Comparaciones y `<=>` (C++20)

**Clave** `comparaciones`
**Definición** El operador `<=>` compara dos valores en tres direcciones. C++20 puede usar su resultado para resolver comparaciones relacionales como `<` y `>=`.
**Búsqueda** <=>, spaceship operator, comparación de tres vías, operator<=>, comparación lexicográfica
**Para recordar** Una comparación defaulted visita los miembros en su orden de declaración. Si declaras `<=> = default` y no declaras `operator==`, el compilador puede generarlo también.

#### Ordena versiones por sus dos componentes

**Clave** `comparar-versiones`
**Objetivo** Comprueba una versión mayor, una igualdad y el resultado de tres vías al comparar versiones de la misma serie.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true true\n","stderr":"","status":0}

```cpp
#include <compare>
#include <iostream>

struct Version {
    int mayor;
    int menor;
    auto operator<=>(const Version&) const = default;
};

int main() {
    const Version anterior{1, 9}, siguiente{2, 0};
    std::cout << std::boolalpha << (anterior < siguiente) << ' '
              << (siguiente == Version{2, 0}) << ' '
              << ((siguiente <=> Version{2, 1}) < 0) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `operator[]` y `operator()`

**Clave** `acceso-llamada`
**Definición** `operator[]` define acceso por índice. `operator()` permite llamar a un objeto como una función y puede aceptar varios argumentos.
**Búsqueda** operator[], operator(), subíndice, objeto invocable, function object
**Para recordar** El operador de acceso puede devolver una referencia si permite escribir. Valida límites cuando el índice proviene de fuera del objeto.

#### Modifica por índice y combina mediante una llamada

**Clave** `acceder-y-calcular`
**Objetivo** Cambia una medición y comprueba que la llamada usa los valores actualizados.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"24 42\n","stderr":"","status":0}

```cpp
#include <array>
#include <cstddef>
#include <iostream>

class Mediciones {
    std::array<int, 3> grados{18, 20, 22};
public:
    int& operator[](std::size_t i) { return grados.at(i); }
    int operator()(std::size_t a, std::size_t b) const {
        return grados.at(a) + grados.at(b);
    }
};

int main() {
    Mediciones sala;
    sala[1] = 24;
    std::cout << sala[1] << ' ' << sala(0, 1) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `operator<<` y `operator>>`

**Clave** `streams`
**Definición** `operator<<` y `operator>>` permiten insertar o extraer un tipo propio en un flujo. Devuelven el flujo por referencia para poder encadenar operaciones.
**Búsqueda** operator<<, operator>>, stream insertion, stream extraction, failbit
**Para recordar** Al extraer un registro, lee primero en variables temporales y confirma la actualización cuando el registro sea válido.

#### Lee un registro y conserva su estado ante un error

**Clave** `leer-registro`
**Objetivo** Extrae un registro con separador de dos puntos. Prueba un separador incorrecto y comprueba que el flujo falla y el objeto conserva el dato anterior.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12:19\nError: true\n12:19\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <sstream>

struct Lectura { int id; int grados; };

std::ostream& operator<<(std::ostream& salida, const Lectura& lectura) {
    return salida << lectura.id << ':' << lectura.grados;
}

std::istream& operator>>(std::istream& entrada, Lectura& lectura) {
    int id{}, grados{};
    char separador{};
    if (entrada >> id >> separador >> grados) {
        if (separador == ':') lectura = {id, grados};
        else entrada.setstate(std::ios::failbit);
    }
    return entrada;
}

int main() {
    Lectura datos{};
    std::istringstream valida{"12:19"};
    if (!(valida >> datos)) return 1;
    std::cout << datos << '\n';
    std::istringstream invalida{"7/20"};
    invalida >> datos;
    std::cout << "Error: " << std::boolalpha << invalida.fail() << '\n' << datos << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Operadores de conversión

**Clave** `conversion`
**Definición** Un operador de conversión es una función miembro que permite convertir el objeto a otro tipo. En la declaración, el tipo de destino aparece después de `operator`.
**Búsqueda** operador de conversión, conversion operator, explicit operator bool, conversión contextual
**Para recordar** `explicit operator bool` permite usar el objeto como condición de `if`, a la vez que limita las conversiones implícitas ordinarias.

#### Consulta el estado con una conversión a bool

**Clave** `probar-estado`
**Objetivo** Usa el objeto en una condición y comprueba que `bool` no figura como conversión implícita general.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Conectado\nfalse\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

struct Enlace {
    bool activo;
    explicit operator bool() const { return activo; }
};

int main() {
    const Enlace red{true};
    if (red) std::cout << "Conectado\n";
    std::cout << std::boolalpha << std::is_convertible_v<Enlace, bool> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Plantillas

**Clave** `plantillas`

### Definición

**Clave** `definicion`
**Definición** Una plantilla define una familia de entidades a partir de parámetros conocidos al compilar, como tipos y valores.
**Búsqueda** plantilla, template, programación genérica, parametrización
**Para recordar** La misma definición sirve para varias instancias si cada tipo cumple las operaciones que usa el código.

#### Reutiliza una operación con dos tipos

**Clave** `comprobar-definicion`
**Objetivo** Observa cómo una sola función produce dos instancias con operaciones válidas para cada tipo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 3\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class T>
T duplicar(T valor) {
    return valor + valor;
}

int main() {
    std::cout << duplicar(4) << ' ' << duplicar(1.5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Plantillas de función

**Clave** `funcion-template`
**Definición** Una plantilla de función permite declarar parámetros genéricos. Los argumentos de plantilla pueden deducirse de los parámetros de la llamada.
**Búsqueda** plantilla de función, function template, template<class T>, función genérica
**Para recordar** Si dos parámetros usan el mismo `T`, la deducción debe producir un tipo compatible para ambos. Puedes indicar un tipo explícito cuando haga falta.

#### Compara valores con el mismo parámetro de tipo

**Clave** `elegir-mayor`
**Objetivo** Prueba la deducción con enteros y la elección explícita de `double` cuando las expresiones tienen tipos distintos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 4.5\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class T>
T mayor(T primero, T segundo) {
    return primero < segundo ? segundo : primero;
}

int main() {
    std::cout << mayor(3, 8) << ' ' << mayor<double>(2, 4.5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Plantillas de clase

**Clave** `clase-template`
**Definición** Una plantilla de clase genera tipos. Cada lista de argumentos puede producir un tipo distinto con sus propios miembros.
**Búsqueda** plantilla de clase, class template, tipo parametrizado, Caja<T>
**Para recordar** Al declarar fuera de la clase un método de la plantilla, escribe sus parámetros y califica el método con el tipo de plantilla.

#### Define un miembro fuera de la plantilla

**Clave** `construir-caja`
**Objetivo** Crea una caja de entero y otra de doble y consulta sus valores con la misma interfaz.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 2.5\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class T>
struct Caja {
    T valor;
    T leer() const;
};

template<class T>
T Caja<T>::leer() const {
    return valor;
}

int main() {
    const Caja<int> unidades{7};
    const Caja<double> voltaje{2.5};
    std::cout << unidades.leer() << ' ' << voltaje.leer() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Parámetros de tipo, valor y plantilla

**Clave** `parametros`
**Definición** Un parámetro de plantilla puede representar un tipo, un valor conocido al compilar o una plantilla con una forma compatible.
**Búsqueda** parámetro de tipo, parámetro de valor, non-type template parameter, template template parameter
**Para recordar** Coloca el tamaño en un parámetro de valor cuando deba formar parte del tipo. Un parámetro de plantilla permite variar el contenedor interno.

#### Combina los tres tipos de parámetro

**Clave** `parametrizar-lote`
**Objetivo** Usa un tipo para los datos, un valor para el tamaño y una plantilla para el contenedor.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 6\n","stderr":"","status":0}

```cpp
#include <array>
#include <cstddef>
#include <iostream>

template<class T, std::size_t N, template<class, std::size_t> class Contenedor>
struct Lote {
    Contenedor<T, N> datos;
};

int main() {
    const Lote<int, 3, std::array> lote{{2, 4, 6}};
    std::cout << lote.datos.size() << ' ' << lote.datos.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Deducción de argumentos y CTAD

**Clave** `deduccion`
**Definición** La deducción obtiene argumentos de plantilla a partir de los argumentos de una llamada o, para una clase, de su inicialización. Esta última se conoce como CTAD.
**Búsqueda** CTAD, class template argument deduction, deducción de argumentos, deduction guide
**Para recordar** Una guía describe qué argumentos se deducen. `auto` al declarar el objeto puede coexistir con la deducción del tipo de clase.

#### Deduce el tipo de una clase sin escribirlo

**Clave** `deducir-medida`
**Objetivo** Comprueba que `Medida{7}` produce `Medida<int>` y que `Medida{1.5}` produce `Medida<double>`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

template<class T>
struct Medida { T valor; };

template<class T>
Medida(T) -> Medida<T>;

int main() {
    auto conteo = Medida{7};
    auto voltaje = Medida{1.5};
    std::cout << std::boolalpha << std::is_same_v<decltype(conteo), Medida<int>>
              << ' ' << std::is_same_v<decltype(voltaje), Medida<double>> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Especialización

**Clave** `especializacion`
**Definición** Una especialización da otra definición a una selección de argumentos de la plantilla. Puede ser completa y, en clases y variables, también parcial.
**Búsqueda** especialización, template specialization, especialización parcial, template<>
**Para recordar** Usa sobrecargas para especializar parte del comportamiento de una familia de funciones. Las plantillas de función no admiten especialización parcial.

#### Elige la definición general o la de puntero

**Clave** `especializar-tipo`
**Objetivo** Compara una instancia de entero con una que coincide con el patrón de puntero.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"valor puntero\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string_view>

template<class T>
struct Categoria { static constexpr std::string_view nombre = "valor"; };

template<class T>
struct Categoria<T*> { static constexpr std::string_view nombre = "puntero"; };

int main() {
    std::cout << Categoria<int>::nombre << ' ' << Categoria<int*>::nombre << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Instanciación y visibilidad de definiciones

**Clave** `instanciacion`
**Definición** Al utilizar una plantilla con argumentos concretos, el compilador forma la especialización necesaria y comprueba las operaciones que dependen de esos argumentos.
**Búsqueda** instanciación, template instantiation, definición visible, plantilla en cabecera
**Para recordar** Pon la definición de la plantilla en una cabecera si distintos archivos deben instanciarla por su cuenta. La instanciación explícita es otra opción para tipos definidos de antemano.

#### Instancia una operación con argumentos compatibles

**Clave** `instanciar-suma`
**Objetivo** Comprueba el resultado de la instancia explícita para enteros y contrástalo con el diagnóstico de la receta siguiente.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class T>
T sumar_doble(T valor) { return valor + valor; }

template int sumar_doble<int>(int);

int main() {
    std::cout << sumar_doble(7) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza una instancia sin la operación de suma

**Clave** `rechazo-instanciacion`
**Objetivo** `Sensor` carece de un operador de suma compatible. Pasa un entero como en la receta anterior o define la suma para ese tipo antes de usar la plantilla.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":2,"fragment":"Sensor"}

```cpp
template<class T>
T sumar_doble(T valor) { return valor + valor; }

struct Sensor {};
int main() { (void)sumar_doble(Sensor{}); }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Alias y plantillas de variable

**Clave** `alias-variable`
**Definición** Una plantilla de alias da un nombre a un tipo que depende de parámetros. Una plantilla de variable define un valor para cada lista de argumentos.
**Búsqueda** plantilla de alias, alias template, variable template, using genérico
**Para recordar** El alias conserva el tipo al que se refiere. `inline constexpr` ayuda a definir valores de plantilla que pueden compartirse en cabeceras.

#### Expresa un tipo y un valor dependientes

**Clave** `nombrar-serie`
**Objetivo** Da un nombre a una familia de arrays y usa un valor de plantilla para decidir el tamaño.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 9\n","stderr":"","status":0}

```cpp
#include <array>
#include <cstddef>
#include <iostream>

template<class T, std::size_t N>
using Serie = std::array<T, N>;

template<std::size_t N>
inline constexpr auto doble = N * 2;

int main() {
    const Serie<int, doble<2>> valores{2, 4, 6, 9};
    std::cout << valores.size() << ' ' << valores.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Plantillas variádicas

**Clave** `variadicas`
**Definición** Un paquete de parámetros representa cero o más argumentos de plantilla. La expansión aplica un patrón a cada elemento del paquete.
**Búsqueda** plantilla variádica, variadic template, parameter pack, sizeof...
**Para recordar** `sizeof...(Tipos)` cuenta argumentos sin recorrerlos. Un paquete puede estar vacío.

#### Cuenta argumentos de tipos distintos

**Clave** `contar-paquete`
**Objetivo** Compara un paquete vacío y otro con tres valores de tipos diferentes.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 3\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class... Tipos>
constexpr auto cuenta(const Tipos&...) {
    return sizeof...(Tipos);
}

int main() {
    std::cout << cuenta() << ' ' << cuenta(7, "alarma", 2.5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Fold expressions

**Clave** `fold`
**Definición** Una fold expression combina los elementos de un paquete aplicando un operador binario repetidamente.
**Búsqueda** fold expression, expresión de plegado, fold izquierdo, paquete de argumentos
**Para recordar** Una expresión con valor inicial permite representar el caso vacío. Al usar resta o división, el lado en que pliegas afecta el resultado.

#### Suma un paquete con identidad cero

**Clave** `sumar-paquete`
**Objetivo** Comprueba que el caso sin argumentos devuelve cero y que los demás se acumulan.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0 14\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class... Tipos>
auto sumar(Tipos... valores) {
    return (0 + ... + valores);
}

int main() {
    std::cout << sumar() << ' ' << sumar(3, 4, 7) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Contenedores de la STL

**Clave** `contenedores`

### Definición

**Clave** `definicion`
**Definición** Un contenedor almacena elementos y define cómo acceder a ellos, insertarlos y recorrerlos.
**Búsqueda** STL, contenedores, contenedor secuencial, contenedor asociativo
**Para recordar** Elige según el orden que necesites, la búsqueda por clave y las operaciones que harás más a menudo.
**Ver también** `colecciones-basicas/vector`, `tipos-compuestos/std-array`, `contenedores/seleccion-contenedor`

#### Reúne un historial en orden de llegada

**Clave** `guardar-lecturas`
**Objetivo** Agrega una lectura a la secuencia y consulta su primera y última posición.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 18 22\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> lecturas{18, 21};
    lecturas.push_back(22);
    std::cout << lecturas.size() << ' ' << lecturas.front() << ' ' << lecturas.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::deque`

**Clave** `deque`
**Definición** `std::deque` es una secuencia que permite acceso por índice y crecer en ambos extremos.
**Búsqueda** std::deque, deque, double-ended queue, push_front, push_back
**Para recordar** El acceso por índice es de tiempo constante. Las inserciones al comienzo o al final son de tiempo constante, aunque pueden invalidar iteradores.

#### Agrega un registro en cada extremo

**Clave** `agregar-extremos`
**Objetivo** Inserta una lectura antigua y una nueva alrededor del valor que ya existe.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18 21 22\n","stderr":"","status":0}

```cpp
#include <deque>
#include <iostream>

int main() {
    std::deque<int> lecturas{21};
    lecturas.push_front(18);
    lecturas.push_back(22);
    std::cout << lecturas[0] << ' ' << lecturas[1] << ' ' << lecturas[2] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::list` y `forward_list`

**Clave** `list`
**Definición** `std::list` enlaza elementos en ambas direcciones. `std::forward_list` enlaza solo hacia delante.
**Búsqueda** std::list, std::forward_list, singly linked list, splice, insert_after
**Para recordar** Insertar en una posición ya conocida puede ser constante. Encontrar esa posición por recorrido puede ser lineal.

#### Inserta en una posición conocida de dos listas

**Clave** `insertar-listas`
**Objetivo** Usa `insert` antes de la posición y `insert_after` después de ella.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 3 4\n9 8 7\n","stderr":"","status":0}

```cpp
#include <forward_list>
#include <iostream>
#include <iterator>
#include <list>

int main() {
    std::list<int> orden{2, 4};
    orden.insert(std::next(orden.begin()), 3);
    for (auto it = orden.begin(); it != orden.end(); ++it) {
        std::cout << (it == orden.begin() ? "" : " ") << *it;
    }
    std::cout << '\n';
    std::forward_list<int> fila{9, 7};
    fila.insert_after(fila.begin(), 8);
    for (auto it = fila.begin(); it != fila.end(); ++it) {
        std::cout << (it == fila.begin() ? "" : " ") << *it;
    }
    std::cout << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::stack`

**Clave** `stack`
**Definición** `std::stack` adapta una secuencia para retirar primero el último elemento que se agregó.
**Búsqueda** std::stack, stack, pila, LIFO, top
**Para recordar** `top` consulta y `pop` retira sin devolver el valor. Comprueba `empty` antes de usar cualquiera.

#### Recupera la última acción antes de quitarla

**Clave** `retirar-ultima-accion`
**Objetivo** Coloca dos acciones en la pila y observa cuál queda accesible tras retirar la primera.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"editar crear\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <stack>
#include <string>

int main() {
    std::stack<std::string> acciones;
    acciones.push("crear");
    acciones.push("editar");
    const auto ultima = acciones.top();
    acciones.pop();
    std::cout << ultima << ' ' << acciones.top() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::queue`

**Clave** `queue`
**Definición** `std::queue` adapta una secuencia para retirar primero el elemento que llegó antes.
**Búsqueda** std::queue, cola, queue, FIFO, front
**Para recordar** `push` agrega al final. `front` consulta el primer elemento y `pop` lo retira.

#### Atiende las solicitudes en orden de llegada

**Clave** `atender-cola`
**Objetivo** Agrega dos solicitudes, retira la primera y comprueba cuál sigue.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"21 22\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <queue>

int main() {
    std::queue<int> turnos;
    turnos.push(21);
    turnos.push(22);
    const int atendido = turnos.front();
    turnos.pop();
    std::cout << atendido << ' ' << turnos.front() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::priority_queue`

**Clave** `priority-queue`
**Definición** `std::priority_queue` mantiene arriba el elemento que tiene mayor prioridad según el comparador.
**Búsqueda** std::priority_queue, cola de prioridad, heap, top, std::greater
**Para recordar** Consultar la cima es constante. Agregar y retirar suelen requerir un número logarítmico de comparaciones. Con `std::greater` queda arriba el menor.

#### Atiende primero el plazo más corto

**Clave** `usar-menor-prioridad`
**Objetivo** Usa una cola con `std::greater` y observa cómo cambia la cima tras el primer retiro.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 5\n","stderr":"","status":0}

```cpp
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> plazos;
    for (int dias : {9, 2, 5}) plazos.push(dias);
    const int primero = plazos.top();
    plazos.pop();
    std::cout << primero << ' ' << plazos.top() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::map` y `multimap`

**Clave** `map`
**Definición** `std::map` asocia claves únicas con valores y mantiene las claves ordenadas. `std::multimap` admite varias entradas para una clave.
**Búsqueda** std::map, std::multimap, mapa ordenado, equal_range
**Para recordar** La búsqueda de una clave es logarítmica. `operator[]` de `map` puede insertar una entrada ausente.

#### Consulta una clave única y luego sus equivalentes

**Clave** `consultar-mapas`
**Objetivo** Busca una etiqueta en el mapa y cuenta cuántas veces aparece una prioridad en el multimapa.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sensor 2\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    const std::map<int, std::string> equipos{{1, "Sensor"}, {2, "Cable"}};
    const std::multimap<int, std::string> alertas{{2, "norte"}, {1, "sur"}, {2, "centro"}};
    std::cout << equipos.at(1) << ' ' << alertas.count(2) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::set` y `multiset`

**Clave** `set`
**Definición** `std::set` mantiene claves únicas ordenadas. `std::multiset` mantiene el orden y conserva las ocurrencias repetidas.
**Búsqueda** std::set, std::multiset, conjunto ordenado, claves repetidas
**Para recordar** Usa `set` para pertenencia sin duplicados y `multiset` si la multiplicidad forma parte de los datos.

#### Compara pertenencia y multiplicidad

**Clave** `comprobar-conjuntos`
**Objetivo** Construye ambos contenedores con los mismos valores y verifica cuántos doses conservan.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 2 1\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <set>

int main() {
    const std::set<int> ids{3, 2, 2, 1};
    const std::multiset<int> conteos{3, 2, 2, 1};
    std::cout << *ids.begin() << ' ' << conteos.count(2) << ' ' << ids.count(2) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::unordered_map`

**Clave** `unordered-map`
**Definición** `std::unordered_map` asocia claves únicas con valores mediante una tabla hash y no proporciona un recorrido ordenado por clave.
**Búsqueda** std::unordered_map, tabla hash, mapa disperso, unordered map, hash
**Para recordar** La búsqueda tiene coste constante promedio y lineal en el peor caso. Consulta claves concretas cuando el orden de salida importe.

#### Acumula unidades por una clave

**Clave** `contar-unidades`
**Objetivo** Inicializa un conteo y acumula dos movimientos de la misma clave. Comprueba también una clave ausente.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 false\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <unordered_map>

int main() {
    std::unordered_map<std::string, int> unidades;
    unidades["SEN"] += 2;
    unidades["SEN"] += 3;
    std::cout << unidades.at("SEN") << ' ' << std::boolalpha << unidades.contains("USB") << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::unordered_set`

**Clave** `unordered-set`
**Definición** `std::unordered_set` guarda claves únicas y usa una función hash para buscar y comprobar pertenencia.
**Búsqueda** std::unordered_set, hash set, conjunto hash, contains
**Para recordar** La búsqueda tiene coste constante promedio y lineal en el peor caso. Usa un conjunto ordenado cuando necesites recorrer las claves en orden.

#### Descarta un identificador repetido

**Clave** `detectar-duplicado`
**Objetivo** Comprueba el indicador devuelto por dos inserciones iguales y la pertenencia posterior.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <unordered_set>

int main() {
    std::unordered_set<int> vistos;
    const bool nuevo = vistos.insert(7).second;
    const bool repetido = vistos.insert(7).second;
    std::cout << std::boolalpha << nuevo << ' ' << repetido << ' ' << vistos.contains(7) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::span`

**Clave** `span`
**Definición** `std::span` representa un tramo contiguo de elementos con tamaño conocido. La vista no posee esos elementos.
**Búsqueda** std::span, span, subspan, vista contigua, préstamo
**Para recordar** La fuente tiene que seguir viva y conservar el almacenamiento observado. El tramo permite pasar la longitud junto con la vista.

#### Modifica una parte de un array sin copiarlo

**Clave** `editar-subtramo`
**Objetivo** Toma la vista del final del array y cambia un elemento a través de ella.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 8 9\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <span>

int main() {
    std::array<int, 3> datos{2, 4, 9};
    std::span<int> vista{datos};
    auto final = vista.subspan(1);
    final[0] = 8;
    std::cout << final.size() << ' ' << datos[1] << ' ' << final[1] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Selección de contenedores

**Clave** `seleccion-contenedor`
**Definición** Para elegir un contenedor compara acceso por posición, búsqueda por clave, orden de recorrido y cambios en los elementos.
**Búsqueda** elegir contenedor, complejidad STL, secuencial y asociativo, selección de contenedores
**Para recordar** `vector` encaja en una secuencia contigua que cambia de tamaño. `array` encaja con tamaño fijo y `map` cuando necesitas recorrer claves ordenadas.
**Ver también** `colecciones-basicas/vector`, `tipos-compuestos/std-array`, `contenedores/map`

#### Distingue una posición de una clave

**Clave** `elegir-posicion-o-clave`
**Objetivo** Lee la primera medida de una serie y luego consulta una etiqueta por su clave.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18 · sensor\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    const std::vector<int> serie{18, 21, 22};
    const std::map<int, std::string> etiquetas{{8, "sensor"}, {11, "cable"}};
    std::cout << serie.front() << " · " << etiquetas.at(8) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Iteradores

**Clave** `iteradores`

### Definición

**Clave** `definicion`
**Definición** Un iterador representa una posición en una secuencia. Permite que un algoritmo recorra elementos con una interfaz común a distintos contenedores.
**Búsqueda** iterador, iterator, recorrido, intervalo semiabierto
**Para recordar** Un intervalo se expresa como `[primero, último)`. La posición final se usa como límite y no se desreferencia.

#### Reúne valores con un par de iteradores

**Clave** `recorrer-intervalo`
**Objetivo** Avanza desde el inicio hasta la posición final y suma solo los elementos del intervalo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> medidas{2, 4, 6};
    int total = 0;
    for (auto it = medidas.begin(); it != medidas.end(); ++it) total += *it;
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `begin`, `end`, `cbegin`, `cend`

**Clave** `begin-end`
**Definición** `begin` y `end` marcan el intervalo de un contenedor. `cbegin` y `cend` obtienen iteradores de lectura.
**Búsqueda** begin, end, cbegin, cend, const_iterator
**Para recordar** Comprueba si inicio y fin coinciden antes de leer el primer elemento. Coinciden para un intervalo vacío.

#### Lee el primer elemento solo si existe

**Clave** `leer-primer-elemento`
**Objetivo** Usa iteradores constantes para distinguir una colección vacía de otra con mediciones.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"vacío\nPrimero: 21\n","stderr":"","status":0}

```cpp
#include <initializer_list>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> vacio, medidas{21, 22};
    for (const auto* serie : {&vacio, &medidas}) {
        const auto inicio = serie->cbegin();
        if (inicio == serie->cend()) std::cout << "vacío\n";
        else std::cout << "Primero: " << *inicio << '\n';
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Categorías y conceptos de iterador

**Clave** `categorias`
**Definición** Las categorías describen qué operaciones admite un iterador. Los conceptos de C++20 permiten comprobar requisitos como recorrido hacia delante, bidireccional o acceso aleatorio.
**Búsqueda** categoría de iterador, iterator category, std::forward_iterator, std::random_access_iterator, contiguous iterator
**Para recordar** Un algoritmo de ordenación como `std::sort` requiere acceso aleatorio. Los iteradores de `list` son bidireccionales.

#### Comprueba tres capacidades de iterador

**Clave** `distinguir-categorias`
**Objetivo** Compara los requisitos que cumplen los iteradores de un vector, una lista y una lista de un solo enlace.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false true\n","stderr":"","status":0}

```cpp
#include <forward_list>
#include <iostream>
#include <iterator>
#include <list>
#include <vector>

int main() {
    std::cout << std::boolalpha << std::contiguous_iterator<std::vector<int>::iterator> << ' '
              << std::random_access_iterator<std::list<int>::iterator> << ' '
              << std::forward_iterator<std::forward_list<int>::iterator> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `advance`, `next`, `distance`

**Clave** `advance-distance`
**Definición** `std::advance` modifica un iterador. `std::next` devuelve otro iterador y `std::distance` cuenta el desplazamiento entre dos posiciones.
**Búsqueda** std::advance, std::next, std::distance, movimiento de iterador
**Para recordar** El cálculo es constante para iteradores de acceso aleatorio y puede ser lineal en otras categorías. Respeta los límites de la secuencia.

#### Avanza y mide lo que falta en una lista

**Clave** `medir-desplazamiento`
**Objetivo** Avanza con una copia y comprueba que el iterador original conserva su posición.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 5 2\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <iterator>
#include <list>

int main() {
    const std::list<int> datos{3, 5, 8};
    const auto primero = datos.cbegin();
    auto segundo = std::next(primero);
    std::cout << *primero << ' ' << *segundo << ' ' << std::distance(segundo, datos.cend()) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Iteradores inversos

**Clave** `reverse-iterator`
**Definición** Los iteradores inversos recorren una secuencia desde el último elemento hacia el primero. `rbegin` y `rend` delimitan ese recorrido.
**Búsqueda** reverse iterator, iterador inverso, rbegin, rend
**Para recordar** Incrementar el iterador inverso avanza hacia el comienzo de la secuencia original.

#### Lee medidas del final al inicio

**Clave** `recorrer-hacia-atras`
**Objetivo** Recorre el mismo array en sentido inverso y compáralo con el orden inicial.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9 5 2\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>

int main() {
    const std::array<int, 3> datos{2, 5, 9};
    for (auto it = datos.rbegin(); it != datos.rend(); ++it) {
        std::cout << (it == datos.rbegin() ? "" : " ") << *it;
    }
    std::cout << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Adaptadores de inserción

**Clave** `insercion`
**Definición** Adaptadores como `back_inserter` convierten escrituras por iterador en inserciones en el contenedor.
**Búsqueda** back_inserter, front_inserter, inserter, insert iterator
**Para recordar** `std::copy` hacia `back_inserter` puede agregar elementos en un vector inicialmente vacío.

#### Copia a un destino que crece

**Clave** `copiar-con-insercion`
**Objetivo** Copia una serie fija a un vector vacío sin reservar posiciones de escritura de antemano.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 8\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <iterator>
#include <vector>

int main() {
    const std::array<int, 3> datos{2, 5, 8};
    std::vector<int> destino;
    std::copy(datos.begin(), datos.end(), std::back_inserter(destino));
    std::cout << destino.size() << ' ' << destino.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Invalidación por operaciones de contenedor

**Clave** `invalidacion`
**Definición** Una modificación puede dejar iteradores, punteros y referencias sin validez según el contenedor y la operación.
**Búsqueda** invalidación de iteradores, iterator invalidation, reallocation, vector reserve
**Para recordar** Una reasignación del vector invalida sus iteradores anteriores. Guarda un índice solo si el orden y las posiciones que necesitas se conservan.

#### Recupera la posición tras reasignar

**Clave** `volver-a-obtener-iterador`
**Objetivo** Fuerza una reserva mayor que la capacidad actual y utiliza un iterador nuevo para volver al segundo elemento.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 3\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> datos{2, 5};
    const auto posicion = 1;
    datos.reserve(datos.capacity() + 1);
    datos.push_back(8);
    const auto actual = datos.cbegin() + posicion;
    std::cout << *actual << ' ' << datos.size() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Callables y lambdas

**Clave** `callables`

### Definición

**Clave** `definicion`
**Definición** Un invocable es una entidad que puede llamarse con una lista de argumentos, como una función, una lambda o un objeto con `operator()`.
**Búsqueda** callable, invocable, objeto invocable, función como argumento
**Para recordar** Un algoritmo puede recibir una operación sin fijar de antemano qué función realizará el trabajo.

#### Aplica una operación recibida como argumento

**Clave** `aplicar-operacion`
**Objetivo** Pasa una lambda a una función genérica y verifica el resultado del cálculo.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```cpp
#include <iostream>

template<class Operacion>
int aplicar(int valor, Operacion operacion) {
    return operacion(valor);
}

int main() {
    const auto triple = [](int n) { return n * 3; };
    std::cout << aplicar(4, triple) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Objetos función

**Clave** `functors`
**Definición** Un objeto función almacena estado y ofrece uno o más operadores de llamada.
**Búsqueda** functor, objeto función, function object, operator()
**Para recordar** Guarda en el objeto los parámetros que cambian entre configuraciones, como el umbral de un filtro.

#### Filtra con un umbral almacenado

**Clave** `usar-umbral`
**Objetivo** Crea un objeto con un límite y comprueba una lectura que queda debajo y otra que llega al umbral.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"false true\n","stderr":"","status":0}

```cpp
#include <iostream>

struct Aceptar {
    int umbral;
    bool operator()(int valor) const { return valor >= umbral; }
};

int main() {
    const Aceptar puede_pasar{20};
    std::cout << std::boolalpha << puede_pasar(19) << ' ' << puede_pasar(20) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Lambdas y capturas

**Clave** `lambdas`
**Definición** Una lambda crea un objeto invocable. Su lista de capturas indica qué estado externo toma por valor o por referencia.
**Búsqueda** lambda, captura, capture list, cierre, closure
**Para recordar** La captura por valor conserva una copia. La captura por referencia usa el objeto original y exige que siga vivo.

#### Compara las dos capturas sobre el mismo dato

**Clave** `comparar-capturas`
**Objetivo** Cambia la variable después de crear las lambdas y observa qué valor lee cada una.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 8\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int umbral = 3;
    const auto copia = [umbral] { return umbral; };
    const auto consulta = [&umbral] { return umbral; };
    umbral = 8;
    std::cout << copia() << ' ' << consulta() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Lambdas genéricas y `mutable`

**Clave** `lambdas-variantes`
**Definición** Un parámetro `auto` hace que la llamada a una lambda pueda instanciarse con distintos tipos. `mutable` permite modificar las capturas por valor del objeto.
**Búsqueda** lambda genérica, generic lambda, mutable, captura por valor
**Para recordar** Modificar una captura por valor cambia el estado interno de esa lambda. La variable exterior conserva su valor.

#### Reutiliza la operación y conserva un contador interno

**Clave** `usar-auto-y-mutable`
**Objetivo** Llama a la operación con valores de dos tipos y consulta el contador interno antes de leer su original.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8 3\n1 2 0\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const auto doble = [](auto n) { return n + n; };
    std::cout << doble(4) << ' ' << doble(1.5) << '\n';
    int original = 0;
    auto cuenta = [original]() mutable { return ++original; };
    std::cout << cuenta() << ' ' << cuenta() << ' ' << original << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::function`

**Clave** `function`
**Definición** `std::function` envuelve un invocable compatible con una firma determinada. Permite cambiar de implementación manteniendo el mismo tipo de interfaz.
**Búsqueda** std::function, function wrapper, borrado de tipo, type erasure
**Para recordar** Comprueba si la envoltura tiene destino antes de llamarla. Una llamada sin destino lanza `std::bad_function_call`.

#### Cambia el invocable conservando su firma

**Clave** `cambiar-operacion`
**Objetivo** Observa una envoltura vacía y después utilízala con dos lambdas distintas.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"vacía\n10 15\n","stderr":"","status":0}

```cpp
#include <functional>
#include <iostream>

int main() {
    std::function<int(int)> operacion;
    if (!operacion) std::cout << "vacía\n";
    operacion = [](int n) { return n * 2; };
    std::cout << operacion(5) << ' ';
    operacion = [](int n) { return n * 3; };
    std::cout << operacion(5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::invoke`

**Clave** `invoke`
**Definición** `std::invoke` llama a invocables con una interfaz uniforme. También permite invocar un puntero a método pasando el objeto correspondiente.
**Búsqueda** std::invoke, puntero a método, invoke, function object
**Para recordar** Para un método, pasa primero el puntero al método y después el objeto y los argumentos de la llamada.

#### Aplica un método a una instancia

**Clave** `invocar-metodo`
**Objetivo** Pasa una tarifa al puntero a método y comprueba el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"350\n","stderr":"","status":0}

```cpp
#include <functional>
#include <iostream>

int main() {
    struct Tarifa {
        int por_unidad;
        int calcular(int n) const { return por_unidad * n; }
    };
    const Tarifa preferente{70};
    std::cout << std::invoke(&Tarifa::calcular, preferente, 5) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Predicados y comparadores

**Clave** `predicados`
**Definición** Un predicado decide si se cumple una condición. Un comparador de orden decide si un elemento debe ir antes que el otro.
**Búsqueda** predicado, comparator, comparador, orden débil estricto
**Para recordar** Para ordenar, mantén un orden débil estricto. Usa `<` para ordenar números ascendentemente, pues `<=` declararía que un valor va antes que sí mismo.

#### Distingue un filtro de una regla de orden

**Clave** `separar-filtro-y-orden`
**Objetivo** Prueba una condición de disponibilidad y compárala con el criterio que ordena dos precios.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false true false\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    const auto disponible = [](int unidades) { return unidades > 0; };
    const auto mas_barato = [](int a, int b) { return a < b; };
    std::cout << std::boolalpha << disponible(2) << ' ' << disponible(0) << ' '
              << mas_barato(12, 17) << ' ' << mas_barato(12, 12) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Algoritmos estándar

**Clave** `algoritmos-stl`

### Definición

**Clave** `definicion`
**Definición** Los algoritmos estándar recorren intervalos de iteradores para buscar, ordenar, transformar o combinar elementos.
**Búsqueda** algoritmo STL, standard algorithms, <algorithm>, rango de iteradores
**Para recordar** Comprueba qué categoría de iterador exige cada algoritmo y si modifica el intervalo o escribe en otro destino.

#### Ordena un intervalo y verifica su orden

**Clave** `ordenar-intervalo`
**Objetivo** Ordena las mediciones y comprueba que el intervalo resultante es ascendente.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18 22 true\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    std::array<int, 3> lecturas{22, 18, 21};
    std::sort(lecturas.begin(), lecturas.end());
    std::cout << lecturas.front() << ' ' << lecturas.back() << ' '
              << std::boolalpha << std::is_sorted(lecturas.begin(), lecturas.end()) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `find` y `find_if`

**Clave** `find`
**Definición** `find` busca el primer valor igual al indicado. `find_if` busca el primer elemento que cumple un predicado.
**Búsqueda** std::find, std::find_if, buscar por predicado, búsqueda lineal
**Para recordar** Ambas búsquedas son lineales y devuelven el iterador final si no encuentran una coincidencia.

#### Busca un valor ausente y un umbral presente

**Clave** `encontrar-o-llegar-al-fin`
**Objetivo** Comprueba que 99 no aparece y recupera la primera lectura que pasa de 20.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"ausente\n22\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array<int, 4> datos{18, 17, 22, 25};
    if (std::find(datos.cbegin(), datos.cend(), 99) == datos.cend()) std::cout << "ausente\n";
    const auto elegido = std::find_if(datos.cbegin(), datos.cend(), [](int n) { return n > 20; });
    if (elegido != datos.cend()) std::cout << *elegido << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `count` y `count_if`

**Clave** `count`
**Definición** `count` cuenta coincidencias de un valor. `count_if` cuenta los elementos que cumplen una condición.
**Búsqueda** std::count, std::count_if, contar coincidencias, duplicados
**Para recordar** El conteo examina el intervalo completo. Para comprobar solamente si hay una coincidencia, puedes usar `find` o `any_of`.

#### Cuenta los duplicados y las lecturas altas

**Clave** `contar-repeticiones`
**Objetivo** Cuenta cuántas veces aparece 21 y mide las llamadas al predicado que identifica lecturas altas.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 3 0\n4 llamadas al predicado\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array<int, 4> datos{18, 21, 21, 22};
    int llamadas = 0;
    const auto altas = std::count_if(datos.begin(), datos.end(), [&](int n) {
        ++llamadas;
        return n > 20;
    });
    std::cout << std::count(datos.begin(), datos.end(), 21) << ' ' << altas << ' '
              << std::count(datos.begin(), datos.begin(), 21) << '\n';
    std::cout << llamadas << " llamadas al predicado\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `all_of`, `any_of`, `none_of`

**Clave** `predicados-rango`
**Definición** `all_of`, `any_of` y `none_of` comprueban si todos, alguno o ninguno de los elementos cumplen el predicado.
**Búsqueda** std::all_of, std::any_of, std::none_of, predicados sobre rango
**Para recordar** En un intervalo vacío, `all_of` y `none_of` devuelven verdadero. `any_of` devuelve falso.

#### Compara tres preguntas también en el caso vacío

**Clave** `evaluar-intervalo`
**Objetivo** Haz las mismas comprobaciones sobre lecturas mixtas y sobre un intervalo vacío.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"false true false\ntrue false true\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array<int, 3> datos{18, 21, 22};
    const auto alta = [](int n) { return n > 20; };
    const auto mostrar = [&](auto ultimo) {
        std::cout << std::boolalpha << std::all_of(datos.begin(), ultimo, alta) << ' '
                  << std::any_of(datos.begin(), ultimo, alta) << ' '
                  << std::none_of(datos.begin(), ultimo, alta) << '\n';
    };
    mostrar(datos.end());
    mostrar(datos.begin());
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `sort`, `stable_sort`

**Clave** `sort`
**Definición** `sort` ordena con un comparador y requiere iteradores de acceso aleatorio. `stable_sort` conserva el orden relativo de los elementos equivalentes según el comparador.
**Búsqueda** std::sort, std::stable_sort, orden estable, desempate, O(n log n)
**Para recordar** `sort` realiza O(n log n) comparaciones. Para fijar el orden de los empates, usa estabilidad o agrega un criterio secundario al comparador.

#### Compara estabilidad con un desempate explícito

**Clave** `ordenar-con-empates`
**Objetivo** Ordena las mismas tres alertas por prioridad. Una variante conserva el orden de llegada y la otra desempata por identificador descendente.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"BAC\nBCA\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    struct Alerta { int prioridad; char id; };
    std::array<Alerta, 3> estable{{{2, 'A'}, {1, 'B'}, {2, 'C'}}};
    auto explicito = estable;
    std::stable_sort(estable.begin(), estable.end(), [](Alerta a, Alerta b) { return a.prioridad < b.prioridad; });
    std::sort(explicito.begin(), explicito.end(), [](Alerta a, Alerta b) {
        if (a.prioridad != b.prioridad) return a.prioridad < b.prioridad;
        return a.id > b.id;
    });
    for (const auto& alerta : estable) std::cout << alerta.id;
    std::cout << '\n';
    for (const auto& alerta : explicito) std::cout << alerta.id;
    std::cout << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Reto de B3 · filtrar, ordenar y buscar productos

**Clave** `biblioteca-generica`
**Objetivo** Da a cada línea un identificador, nombre entre comillas, precio en centavos y unidades. Conserva los productos en stock con identificadores únicos, ordena por precio e id y busca el identificador 99 con una función genérica que devuelve `optional`.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 Cable USB 3500\n1 Sensor 12500\n99: ausente\n","stderr":"","status":0}
**Entrada** "1 \"Sensor\" 12500 2\n2 \"Cable USB\" 3500 3\n3 \"Adaptador\" 12500 0\n"

```cpp
#include <algorithm>
#include <iomanip>
#include <iostream>
#include <iterator>
#include <optional>
#include <string>
#include <unordered_set>
#include <utility>
#include <vector>

struct Producto {
    int id;
    std::string nombre;
    int precio_centavos;
    int unidades;
};

template<class T, class Predicado>
std::optional<T> buscar(const std::vector<T>& datos, Predicado coincide) {
    const auto encontrado = std::find_if(datos.cbegin(), datos.cend(), coincide);
    if (encontrado == datos.cend()) return std::nullopt;
    return *encontrado;
}

int main() {
    std::vector<Producto> inventario;
    std::unordered_set<int> ids;
    for (;;) {
        std::cin >> std::ws;
        if (std::cin.eof() && !std::cin.bad()) break;
        Producto fila{};
        if (!(std::cin >> fila.id >> std::quoted(fila.nombre) >> fila.precio_centavos >> fila.unidades)
            || fila.id <= 0 || fila.nombre.empty() || fila.precio_centavos < 0 || fila.unidades < 0
            || !ids.insert(fila.id).second) {
            std::cerr << "Producto inválido\n";
            return 1;
        }
        inventario.push_back(std::move(fila));
    }

    std::vector<Producto> disponibles;
    std::copy_if(inventario.cbegin(), inventario.cend(), std::back_inserter(disponibles),
        [](const Producto& fila) { return fila.unidades > 0; });
    std::sort(disponibles.begin(), disponibles.end(), [](const Producto& a, const Producto& b) {
        return std::pair{a.precio_centavos, a.id} < std::pair{b.precio_centavos, b.id};
    });
    for (const auto& fila : disponibles) {
        std::cout << fila.id << ' ' << fila.nombre << ' ' << fila.precio_centavos << '\n';
    }
    const auto buscado = buscar(disponibles, [](const Producto& fila) { return fila.id == 99; });
    std::cout << "99: " << (buscado ? buscado->nombre : "ausente") << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo <<'DATOS'
1 "Sensor" 12500 2
2 "Cable USB" 3500 3
3 "Adaptador" 12500 0
DATOS
```

### `lower_bound`, `upper_bound`, `binary_search`

**Clave** `busqueda-ordenada`
**Definición** `lower_bound` devuelve la primera posición que no precede al valor buscado y `upper_bound` la primera que lo supera. `binary_search` comprueba pertenencia.
**Búsqueda** std::lower_bound, std::upper_bound, std::binary_search, búsqueda binaria, límites de duplicados
**Para recordar** En una secuencia ordenada usa el mismo criterio para buscar. Las comparaciones son logarítmicas, aunque con iteradores no aleatorios los avances pueden ser lineales.

#### Delimita los repetidos y comprueba un ausente

**Clave** `delimitar-duplicados`
**Objetivo** Obtén las posiciones que encierran el valor repetido y verifica que otro identificador no aparece.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1 3 2 false\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array<int, 5> ids{2, 4, 4, 7, 9};
    const auto inicio = std::lower_bound(ids.cbegin(), ids.cend(), 4);
    const auto fin = std::upper_bound(ids.cbegin(), ids.cend(), 4);
    std::cout << inicio - ids.cbegin() << ' ' << fin - ids.cbegin() << ' ' << fin - inicio << ' '
              << std::boolalpha << std::binary_search(ids.cbegin(), ids.cend(), 8) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `min_element`, `max_element`

**Clave** `min-max`
**Definición** `min_element` encuentra el primer elemento mínimo y `max_element` el primero máximo según el comparador.
**Búsqueda** std::min_element, std::max_element, mínimo, máximo, rango vacío
**Para recordar** El recorrido es lineal. Comprueba el iterador final antes de leer el resultado en un intervalo que pueda estar vacío.

#### Consulta extremos y maneja un intervalo vacío

**Clave** `leer-extremos`
**Objetivo** Calcula el mínimo y máximo de lecturas. Repite la operación sobre un intervalo sin valores.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"17 25\nvacío\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array<int, 3> datos{21, 17, 25};
    const auto mostrar = [&](auto fin) {
        const auto minimo = std::min_element(datos.cbegin(), fin);
        if (minimo == fin) {
            std::cout << "vacío\n";
            return;
        }
        std::cout << *minimo << ' ' << *std::max_element(datos.cbegin(), fin) << '\n';
    };
    mostrar(datos.cend());
    mostrar(datos.cbegin());
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `transform`

**Clave** `transform`
**Definición** `transform` aplica una operación a cada elemento y escribe sus resultados en un intervalo de destino.
**Búsqueda** std::transform, transformar, map operation, destino de transformación
**Para recordar** Prepara espacio válido para todos los resultados o usa un iterador de inserción.

#### Escala una serie en un destino independiente

**Clave** `transformar-lecturas`
**Objetivo** Convierte los valores a otra escala y comprueba que el origen conserva los valores iniciales.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 20 50\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array<int, 3> original{2, 3, 5};
    std::array<int, 3> escalada{};
    std::transform(original.begin(), original.end(), escalada.begin(), [](int n) { return n * 10; });
    std::cout << original.back() << ' ' << escalada.front() << ' ' << escalada.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `copy`, `copy_if`

**Clave** `copy`
**Definición** `copy` transfiere todos los elementos. `copy_if` solo transfiere aquellos que cumplen un predicado y conserva su orden relativo.
**Búsqueda** std::copy, std::copy_if, copiar, filtrar a destino
**Para recordar** El destino necesita espacio suficiente o un adaptador que inserte elementos. No uses `copy` si el destino inicial cae dentro del intervalo de origen.

#### Copia todas las lecturas y filtra las disponibles

**Clave** `filtrar-a-vector`
**Objetivo** Usa dos destinos y comprueba el tamaño de la copia completa y de los resultados filtrados.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 2 12 19\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <iterator>
#include <vector>

int main() {
    const std::array<int, 4> datos{0, 12, 0, 19};
    std::vector<int> todos, disponibles;
    std::copy(datos.cbegin(), datos.cend(), std::back_inserter(todos));
    std::copy_if(datos.cbegin(), datos.cend(), std::back_inserter(disponibles), [](int n) { return n > 0; });
    std::cout << todos.size() << ' ' << disponibles.size() << ' '
              << disponibles.front() << ' ' << disponibles.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `remove`, `remove_if` y erase

**Clave** `erase-remove`
**Definición** `remove` y `remove_if` desplazan los elementos conservados al frente y devuelven el nuevo final lógico. `erase` elimina el tramo restante del contenedor.
**Búsqueda** erase remove, std::remove, std::remove_if, borrado de vector, erase-remove idiom
**Para recordar** El algoritmo `remove` por sí solo no reduce `size()`. Borra desde el final lógico hasta el final real.

#### Elimina ceros y valores negativos

**Clave** `borrar-valores`
**Objetivo** Quita los ceros mediante igualdad y luego elimina los negativos con un predicado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 4 9\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> datos{4, 0, -1, 6, 0, 9};
    datos.erase(std::remove(datos.begin(), datos.end(), 0), datos.end());
    datos.erase(std::remove_if(datos.begin(), datos.end(), [](int n) { return n < 0; }), datos.end());
    std::cout << datos.size() << ' ' << datos.front() << ' ' << datos.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `unique`

**Clave** `unique`
**Definición** `unique` conserva un representante por cada tramo de elementos equivalentes consecutivos. Devuelve un nuevo final lógico.
**Búsqueda** std::unique, duplicados consecutivos, deduplicar, nuevo final lógico
**Para recordar** Ordena primero si quieres juntar todos los iguales y puedes cambiar el orden. Después de `unique`, usa `erase` si necesitas reducir el contenedor.

#### Conserva valores iguales separados por otro dato

**Clave** `compactar-consecutivos`
**Objetivo** Elimina los duplicados seguidos y verifica que todavía hay un 2 a cada lado del 5.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 2 5 2\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ids{2, 2, 5, 2, 2};
    ids.erase(std::unique(ids.begin(), ids.end()), ids.end());
    std::cout << ids.size() << ' ' << ids[0] << ' ' << ids[1] << ' ' << ids[2] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `for_each`

**Clave** `for-each`
**Definición** `for_each` llama a una operación con cada elemento de un intervalo. La operación puede modificarlo si recibe una referencia mutable.
**Búsqueda** std::for_each, aplicar operación, recorrer, efecto por elemento
**Para recordar** Usa un recorrido explícito o `find_if` si necesitas cortar al encontrar una coincidencia.

#### Actualiza todos los valores por referencia

**Clave** `ajustar-muestras`
**Objetivo** Incrementa cada lectura sin crear otro contenedor y consulta los extremos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19 23\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    std::array<int, 3> lecturas{18, 21, 22};
    std::for_each(lecturas.begin(), lecturas.end(), [](int& lectura) { ++lectura; });
    std::cout << lecturas.front() << ' ' << lecturas.back() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `accumulate`

**Clave** `accumulate`
**Definición** `accumulate` combina los elementos en orden, comenzando con un valor inicial.
**Búsqueda** std::accumulate, reducción secuencial, valor inicial, sumar elementos
**Para recordar** El tipo del valor inicial determina el tipo del acumulador. Usa `0.0` para conservar fracciones al sumar dobles.

#### Compara acumuladores entero y decimal

**Clave** `sumar-fracciones`
**Objetivo** Suma la misma secuencia con dos tipos de valor inicial y observa cuál conserva las fracciones.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 4.75\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <numeric>

int main() {
    const std::array<double, 3> medidas{1.25, 2.0, 1.5};
    std::cout << std::accumulate(medidas.begin(), medidas.end(), 0) << ' '
              << std::accumulate(medidas.begin(), medidas.end(), 0.0) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `reverse`, `rotate`

**Clave** `reverse-rotate`
**Definición** `reverse` invierte un intervalo. `rotate` reubica la posición indicada al frente y conserva el orden interno de los dos tramos.
**Búsqueda** std::reverse, std::rotate, rotar, invertir
**Para recordar** Para rotar una posición a la izquierda, elige como punto medio el segundo elemento si la secuencia tiene al menos dos.

#### Invierte una cola y luego rota su primer elemento

**Clave** `invertir-y-rotar`
**Objetivo** Imprime la serie después de invertirla y otra vez después de rotarla a la izquierda.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4321\n3214\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    std::array<int, 4> datos{1, 2, 3, 4};
    const auto imprimir = [&] {
        for (int n : datos) std::cout << n;
        std::cout << '\n';
    };
    std::reverse(datos.begin(), datos.end());
    imprimir();
    std::rotate(datos.begin(), datos.begin() + 1, datos.end());
    imprimir();
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Utilidades de biblioteca

**Clave** `utilidades`

### Definición

**Clave** `definicion`
**Definición** La biblioteca estándar ofrece tipos y funciones para representar resultados, agrupar valores y resolver operaciones frecuentes.
**Búsqueda** utilidades STL, biblioteca estándar, vocabulary types, resultado opcional
**Para recordar** Elige un tipo que exprese el contrato del resultado. Usa `optional` cuando una consulta pueda terminar sin un valor.
**Ver también** `utilidades/optional`, `utilidades/variant`

#### Devuelve el primer elemento solo si existe

**Clave** `consultar-valor-opcional`
**Objetivo** Consulta un array de medidas y un array vacío mediante la misma función.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"19\nsin lectura\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <optional>
#include <span>

int main() {
    const auto primero = [](std::span<const int> datos) -> std::optional<int> {
        if (datos.empty()) return std::nullopt;
        return datos.front();
    };
    const std::array<int, 2> lecturas{19, 21};
    const std::array<int, 0> vacio{};
    for (auto valor : {primero(lecturas), primero(vacio)}) {
        if (valor) std::cout << *valor << '\n';
        else std::cout << "sin lectura\n";
    }
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `pair` y `tuple`

**Clave** `pair-tuple`
**Definición** `pair` reúne dos valores y `tuple` agrupa una cantidad fija de valores que pueden tener tipos distintos.
**Búsqueda** std::pair, std::tuple, std::get, tupla, structured binding
**Para recordar** Usa nombres de miembros con `struct` si los campos requieren significado de dominio más allá de su posición.
**Ver también** `tipos-compuestos/structured-bindings`

#### Lee una pareja y descompón una tupla

**Clave** `agrupar-datos`
**Objetivo** Consulta la primera posición de la pareja y asigna nombres a los tres campos de la tupla.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18 · Sensor 21 true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <tuple>
#include <utility>

int main() {
    const std::pair extremos{18, 22};
    const std::tuple datos{std::string{"Sensor"}, 21, true};
    const auto& [nombre, grados, activo] = datos;
    std::cout << extremos.first << " · " << nombre << ' ' << grados << ' ' << std::boolalpha << activo << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `optional`

**Clave** `optional`
**Definición** `optional<T>` contiene un valor de tipo T o representa su ausencia mediante `nullopt`.
**Búsqueda** std::optional, std::nullopt, value_or, valor ausente, has_value
**Para recordar** Consulta el estado antes de desreferenciar o usa `value_or` para proporcionar un valor de respaldo.

#### Busca una medición presente y otra ausente

**Clave** `elegir-valor-o-respaldo`
**Objetivo** Muestra el dato encontrado y el valor de respaldo elegido cuando no hay coincidencia.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7 -1\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <optional>

int main() {
    const std::array<int, 3> datos{4, 7, 12};
    const auto buscar = [&](int clave) -> std::optional<int> {
        const auto posicion = std::find(datos.begin(), datos.end(), clave);
        if (posicion == datos.end()) return std::nullopt;
        return *posicion;
    };
    std::cout << buscar(7).value_or(-1) << ' ' << buscar(99).value_or(-1) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `variant` y `visit`

**Clave** `variant`
**Definición** `variant` representa una de varias alternativas de tipos conocidas. `visit` aplica una operación a la alternativa activa.
**Búsqueda** std::variant, std::visit, tagged union, alternativa activa
**Para recordar** El visitante debe aceptar todas las alternativas posibles. Usa `get_if` si solo necesitas comprobar una en particular.

#### Procesa una lectura numérica y un estado textual

**Clave** `visitar-dos-alternativas`
**Objetivo** Cambia la alternativa activa y deja que el mismo visitante imprima ambas formas.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"21\nsin señal\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <variant>

int main() {
    std::variant<int, std::string> dato{21};
    const auto mostrar = [](const auto& valor) { std::cout << valor << '\n'; };
    std::visit(mostrar, dato);
    dato = std::string{"sin señal"};
    std::visit(mostrar, dato);
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `any`

**Clave** `any`
**Definición** `any` guarda un único valor copiable de un tipo que puede decidirse en ejecución. `any_cast` recupera el valor si el tipo coincide.
**Búsqueda** std::any, std::any_cast, type erasure, bad_any_cast
**Para recordar** La variante de `any_cast` que recibe un puntero devuelve nulo si el tipo no coincide. Si conoces todas las alternativas, considera `variant`.

#### Consulta un valor sin lanzar ante un tipo distinto

**Clave** `comprobar-tipo-guardado`
**Objetivo** Extrae el entero y comprueba que una extracción como cadena no encuentra un valor compatible.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\nsin texto\n","stderr":"","status":0}

```cpp
#include <any>
#include <iostream>
#include <string>

int main() {
    const std::any resultado{7};
    if (const auto* entero = std::any_cast<int>(&resultado)) std::cout << *entero << '\n';
    if (!std::any_cast<std::string>(&resultado)) std::cout << "sin texto\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `<cmath>`

**Clave** `cmath`
**Definición** La cabecera `cmath` incluye funciones matemáticas como `sqrt`, `hypot`, `ceil` y `floor`.
**Búsqueda** cmath, sqrt, hypot, ceil, floor, redondeo
**Para recordar** Comprueba el dominio de la operación. Para presentar una cantidad decimal, elige una precisión de salida que tenga sentido para la medida.

#### Calcula una diagonal y redondea hacia arriba

**Clave** `medir-diagonal`
**Objetivo** Calcula la diagonal de lados 3 y 4 y redondea hacia arriba un precio expresado en unidades.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5 4\n","stderr":"","status":0}

```cpp
#include <cmath>
#include <iostream>

int main() {
    const double diagonal = std::hypot(3.0, 4.0);
    std::cout << diagonal << ' ' << std::ceil(3.2) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `<numeric>`

**Clave** `numeric`
**Definición** La cabecera `numeric` reúne operaciones como `iota`, `gcd`, `lcm` y `accumulate`.
**Búsqueda** numeric, iota, gcd, lcm, máximo común divisor, mínimo común múltiplo
**Para recordar** `iota` escribe valores consecutivos en un rango existente. `gcd` y `lcm` operan sobre enteros representables.
**Ver también** `algoritmos-stl/accumulate`

#### Rellena una serie y compara dos relaciones numéricas

**Clave** `generar-serie`
**Objetivo** Rellena el array desde 4 y calcula el divisor y múltiplo comunes de dos enteros pequeños.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4 6 6 36\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <numeric>

int main() {
    std::array<int, 3> ids{};
    std::iota(ids.begin(), ids.end(), 4);
    std::cout << ids.front() << ' ' << ids.back() << ' ' << std::gcd(18, 12) << ' ' << std::lcm(18, 12) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `<random>`

**Clave** `random`
**Definición** La cabecera `random` separa el motor que genera valores seudoaleatorios de la distribución que los transforma.
**Búsqueda** random, mt19937, uniform_int_distribution, semilla, distribución
**Para recordar** Una semilla fija ayuda a reproducir pruebas. La secuencia exacta de una distribución puede variar entre bibliotecas, así que comprueba propiedades como el intervalo.

#### Comprueba límites y repetibilidad con semilla fija

**Clave** `verificar-distribucion`
**Objetivo** Crea dos motores y dos distribuciones iguales. Comprueba que las tiradas coinciden y siempre quedan entre 1 y 6.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <random>

int main() {
    std::mt19937 motor_a{47}, motor_b{47};
    std::uniform_int_distribution<int> dado_a{1, 6}, dado_b{1, 6};
    bool igual = true, en_intervalo = true;
    for (int i = 0; i < 10; ++i) {
        const int a = dado_a(motor_a);
        const int b = dado_b(motor_b);
        igual = igual && a == b;
        en_intervalo = en_intervalo && a >= 1 && a <= 6;
    }
    std::cout << std::boolalpha << igual << ' ' << en_intervalo << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `<chrono>`

**Clave** `chrono`
**Definición** La cabecera `chrono` permite representar duraciones y puntos en el tiempo con unidades expresadas en los tipos.
**Búsqueda** chrono, duration, duration_cast, milliseconds, steady_clock
**Para recordar** Usa `steady_clock` para medir intervalos. Convertir a una unidad entera más gruesa descarta la fracción.

#### Convierte una duración sin depender del reloj

**Clave** `convertir-duracion`
**Objetivo** Suma dos duraciones conocidas y compara el conteo en milisegundos y en segundos enteros.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1750 1\n","stderr":"","status":0}

```cpp
#include <chrono>
#include <iostream>

int main() {
    using namespace std::chrono;
    const auto total = milliseconds{1500} + milliseconds{250};
    std::cout << total.count() << ' ' << duration_cast<seconds>(total).count() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `<regex>`

**Clave** `regex`
**Definición** Las expresiones regulares describen patrones de texto. `regex_match` exige que coincida el texto completo y `regex_search` puede encontrar una parte.
**Búsqueda** regex, regex_match, regex_search, expresión regular, grupo de captura
**Para recordar** Usa cadenas literales sin escapes de C++ para leer el patrón con facilidad. Consulta los grupos solo si la coincidencia fue válida.

#### Valida un código y extrae el sufijo

**Clave** `validar-codigo`
**Objetivo** Captura dos dígitos en un código confirmado y comprueba que un carácter adicional impide la coincidencia completa.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"07 false\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <regex>

int main() {
    const std::regex patron{R"(SEN-([0-9]{2}))"};
    std::cmatch partes;
    if (!std::regex_match("SEN-07", partes, patron)) return 1;
    std::cout << partes[1] << ' ' << std::boolalpha << std::regex_match("SEN-07X", patron) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::format` (C++20)

**Clave** `format`
**Definición** `std::format` construye texto a partir de una plantilla con campos de reemplazo. C++20 incorpora la función en la cabecera `format`.
**Búsqueda** std::format, <format>, formato de texto, format specification, reemplazo
**Para recordar** Los campos de formato permiten fijar ancho y precisión. Comprueba que la biblioteca estándar de tu compilador incluya `<format>`.

#### Alinea un código y fija la precisión de una medida

**Clave** `comprobar-format`
**Objetivo** Rellena el identificador hasta cuatro dígitos con ceros y muestra el voltaje con un decimal.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y una biblioteca estándar que incluya <format>.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ref 0007 · 2.5 V\n","stderr":"","status":0}

```cpp
#include <format>
#include <iostream>

int main() {
    const auto etiqueta = std::format("Ref {:04d} · {:.1f} V", 7, 2.5);
    std::cout << etiqueta << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## C++ moderno avanzado

**Clave** `cpp-moderno`

### Definición

**Clave** `definicion`
**Definición** C++20 amplía las plantillas con restricciones y añade Rangos, módulos y corutinas. C++23 incorpora, entre otras utilidades, `std::expected` y las funciones de salida de `<print>`.
**Búsqueda** C++20, C++23, C++ moderno avanzado, estándar mínimo, soporte de biblioteca
**Para recordar** Identifica el estándar mínimo y comprueba que tu biblioteca estándar incluya las cabeceras y las funciones de la receta.
**Ver también** `plantillas/definicion`, `utilidades/definicion`

#### Cuenta las lecturas del rango con un predicado

**Clave** `contar-lecturas`
**Objetivo** Pasa el arreglo completo al algoritmo y cuenta las lecturas de al menos 20.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2 de 4\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    const std::array lecturas{18, 21, 24, 17};
    const auto altas = std::ranges::count_if(lecturas, [](int n) { return n >= 20; });
    std::cout << altas << " de " << lecturas.size() << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `if constexpr`

**Clave** `if-constexpr`
**Definición** `if constexpr` usa una condición de compilación. En una plantilla, una rama descartada tras sustituir el tipo queda fuera de la instanciación.
**Búsqueda** if constexpr, rama descartada, compilación condicional por tipo
**Para recordar** Las dos ramas deben poder analizarse como código C++. Haz que las operaciones que dependen del tipo permanezcan en su rama.
**Ver también** `plantillas/instanciacion`

#### Selecciona la conversión que corresponde al tipo

**Clave** `elegir-conversion`
**Objetivo** Representa un entero con std::to_string y copia una vista de texto en la otra instanciación.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"24\nsensor\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <string_view>
#include <type_traits>

template<class T>
std::string etiqueta(const T& dato) {
    if constexpr (std::is_integral_v<T>) {
        return std::to_string(dato);
    } else {
        return std::string{dato};
    }
}

int main() {
    std::cout << etiqueta(24) << '\n' << etiqueta(std::string_view{"sensor"}) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `consteval`, `constinit`

**Clave** `consteval-constinit`
**Definición** Las llamadas inmediatas a una función `consteval` deben evaluarse como expresiones constantes. `constinit` exige inicialización estática para una variable de duración estática o de hilo.
**Búsqueda** consteval, constinit, función inmediata, inicialización estática, evaluación constante
**Para recordar** Usa `consteval` para exigir evaluación constante y `constinit` para controlar el momento de inicialización. Una variable `constinit` puede cambiar si su tipo permite escritura.
**Ver también** `tipos-variables/constexpr`

#### Inicializa un contador y luego cambia su valor

**Clave** `inicializar-contador`
**Objetivo** Evalúa una conversión en compilación, comprueba el resultado con static_assert y modifica el contador durante la ejecución.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n9\n","stderr":"","status":0}

```cpp
#include <iostream>

consteval int canales_por_equipo(int equipos) { return equipos * 4; }

static_assert(canales_por_equipo(2) == 8);
constinit int canales = canales_por_equipo(2);

int main() {
    std::cout << canales << '\n';
    ++canales;
    std::cout << canales << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Type traits

**Clave** `type-traits`
**Definición** Los type traits consultan o transforman un tipo durante la compilación. `is_integral_v<T>` produce un booleano y `remove_cvref_t<T>` quita la referencia y los calificadores de primer nivel.
**Búsqueda** type traits, type_traits, remove_cvref_t, is_same_v, is_integral_v
**Para recordar** Normaliza el tipo cuando quieras clasificar el valor subyacente. Conserva los calificadores y referencias si son parte de la propiedad que buscas.
**Ver también** `callables/lambdas-variantes`

#### Compara el tipo original y su forma normalizada

**Clave** `normalizar-tipo`
**Objetivo** Comprueba que const int& es una referencia y que su tipo normalizado es int.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true false true\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <type_traits>

int main() {
    using Entrada = const int&;
    using Valor = std::remove_cvref_t<Entrada>;
    static_assert(std::is_same_v<Valor, int>);
    std::cout << std::boolalpha
              << std::is_reference_v<Entrada> << ' '
              << std::is_integral_v<Entrada> << ' '
              << std::is_integral_v<Valor> << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Perfect forwarding y `std::forward`

**Clave** `forward`
**Definición** Una plantilla con un parámetro `T&&` de tipo deducido puede reenviar argumentos con `std::forward<T>`. El reenvío preserva la categoría de valor al llamar a la función de destino.
**Búsqueda** perfect forwarding, std::forward, forwarding reference, T&& deducido, categoría de valor
**Para recordar** Un parámetro con nombre es una expresión lvalue. Usa el mismo `T` deducido al reenviar y deja que la función de destino decida si consume el argumento.
**Ver también** `copia-movimiento/move`, `copia-movimiento/rvalue`

#### Conserva la categoría al delegar la llamada

**Clave** `reenviar-categoria`
**Objetivo** Envía una cadena con nombre y una cadena temporal a la misma envoltura y observa qué sobrecarga recibe cada una.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"lvalue\nrvalue\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <string>
#include <utility>

const char* categoria(const std::string&) { return "lvalue"; }
const char* categoria(std::string&&) { return "rvalue"; }

template<class T>
const char* delegar(T&& texto) {
    return categoria(std::forward<T>(texto));
}

int main() {
    const std::string sensor = "Temperatura";
    std::cout << delegar(sensor) << '\n' << delegar(std::string{"Presión"}) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Concepts y `requires`

**Clave** `concepts`
**Definición** Un concept nombra una restricción comprobable en compilación. Una expresión `requires` comprueba que determinadas expresiones sean válidas y puede restringir su tipo de resultado.
**Búsqueda** Concepts, requires, C++ concept, restricción de plantilla, compound requirement
**Para recordar** Expresa en la interfaz el contrato que necesita tu algoritmo. Una llamada que incumple la restricción recibe un diagnóstico de resolución o de restricción.
**Ver también** `plantillas/funcion-template`

#### Lee un objeto cuyo método devuelve un entero

**Clave** `leer-medida`
**Objetivo** Combina un concept estándar con una expresión requires que comprueba la llamada y su tipo de resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"21\n","stderr":"","status":0}

```cpp
#include <concepts>
#include <iostream>

template<class T>
concept EnteroMedible = std::integral<T> && !std::same_as<T, bool>;

template<class T>
concept Medible = requires(const T& objeto) {
    { objeto.valor() } -> EnteroMedible;
};

struct Sensor { int valor() const { return 21; } };
struct Estado { bool valor() const { return true; } };

int leer(const Medible auto& objeto) { return objeto.valor(); }

static_assert(Medible<Sensor>);
static_assert(!Medible<Estado>);

int main() { std::cout << leer(Sensor{}) << '\n'; }
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Rechaza un argumento de texto

**Clave** `rechazar-texto`
**Objetivo** Observa el rechazo de una llamada con texto. Sustituye "21" por 21 para satisfacer EnteroMedible.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"line":9,"fragment":"EnteroMedible"}

```cpp
#include <concepts>

template<class T>
concept EnteroMedible = std::integral<T> && !std::same_as<T, bool>;

int tomar(EnteroMedible auto n) { return n; }

int main() {
    return tomar("21") == 21 ? 0 : 1;
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -fsyntax-only main.cpp
```

### Ranges

**Clave** `ranges`
**Definición** Un rango tiene un inicio y un final. Los algoritmos de `std::ranges` aceptan el rango completo y varios admiten una proyección para operar con una propiedad de cada elemento.
**Búsqueda** Ranges, std::ranges::sort, std::ranges::find, proyección, sentinel
**Para recordar** Usa una proyección para ordenar o buscar por un miembro sin copiarlo a otro contenedor. Comprueba el iterador de fin antes de leer una coincidencia.
**Ver también** `algoritmos-stl/sort`, `iteradores/begin-end`

#### Ordena y localiza lecturas por su valor

**Clave** `ordenar-proyeccion`
**Objetivo** Ordena tres registros por su campo valor y busca la etiqueta de la lectura 18 por la misma proyección.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"18\n21\n24\nSensor B\n","stderr":"","status":0}

```cpp
#include <algorithm>
#include <array>
#include <iostream>

struct Muestra { const char* sensor; int valor; };

int main() {
    std::array datos{Muestra{"A", 24}, Muestra{"B", 18}, Muestra{"C", 21}};
    std::ranges::sort(datos, {}, &Muestra::valor);
    for (const auto& lectura : datos) std::cout << lectura.valor << '\n';
    const auto result = std::ranges::find(datos, 18, &Muestra::valor);
    if (result != datos.end()) std::cout << "Sensor " << result->sensor << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Views y evaluación perezosa

**Clave** `views`
**Definición** Los adaptadores de `std::views` permiten encadenar operaciones sobre un rango. Una vista con `filter` y `transform` produce los elementos conforme se recorre, sin construir una colección con todos los resultados.
**Búsqueda** views, std::views::filter, std::views::transform, evaluación perezosa, pipeline
**Para recordar** Si la vista referencia un contenedor, conserva ese contenedor vivo mientras la uses. Materializa los valores si deben sobrevivir al rango de origen.
**Ver también** `cpp-moderno/ranges`, `contenedores/span`

#### Mide cuándo se ejecuta la transformación

**Clave** `recorrer-vista`
**Objetivo** Compón un filtro y una transformación, mide las llamadas antes del recorrido y compara los valores obtenidos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Antes: 0\n9\n12\nDespués: 2\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <ranges>

int main() {
    const std::array lecturas{11, 18, 21, 24};
    int transformadas = 0;
    auto vista = lecturas
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([&transformadas](int n) {
            ++transformadas;
            return n / 2;
        });
    std::cout << "Antes: " << transformadas << '\n';
    for (int valor : vista) std::cout << valor << '\n';
    std::cout << "Después: " << transformadas << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Módulos C++20

**Clave** `modules`
**Definición** Un módulo nombrado define una interfaz importable. `export module` identifica su unidad de interfaz principal y `export` marca lo que pueden usar los importadores.
**Búsqueda** módulos C++20, export module, import, archivo cppm, interfaz compilada, BMI, CMI, PCM
**Para recordar** Construye la interfaz antes del importador y enlaza el código del módulo. Regenera la interfaz compilada si cambian el compilador, las opciones o las fuentes.
**Ver también** `preprocesador/traduccion-enlazado`, `preprocesador/include`

#### Importa un módulo desde dos archivos

**Clave** `importar-mediciones`
**Objetivo** Descarga ambos archivos y compila la interfaz de mediciones antes de ejecutar el importador.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC con -fmodules-ts o Clang con módulos de C++20. La receta incluye la opción comprobada en Apple Clang 21. Ejecuta los comandos en Bash desde la carpeta del ZIP.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Muestra: 17\n","stderr":"","status":0}

```cpp
#include <iostream>

import mediciones;

int main() {
    std::cout << "Muestra: " << lectura_base() << '\n';
}
```

```cpp mediciones.cppm
export module mediciones;

namespace {
constexpr int base = 17;
}

export int lectura_base() { return base; }
```

```bash
(
    compilador=${CXX:-c++}
    version=$("$compilador" --version) || exit 1
    case "$version" in
        *clang*)
            opciones=()
            case "$version" in
                *"Apple clang"*) opciones=(-Xclang -fcxx-modules) ;;
            esac
            "$compilador" -std=c++20 "${opciones[@]}" --precompile mediciones.cppm -o mediciones.pcm &&
                "$compilador" -std=c++20 "${opciones[@]}" -fprebuilt-module-path=. main.cpp mediciones.pcm -o ejemplo
            ;;
        *)
            "$compilador" -std=c++20 -fmodules-ts -x c++ -c mediciones.cppm -o mediciones.o &&
                "$compilador" -std=c++20 -fmodules-ts main.cpp mediciones.o -o ejemplo
            ;;
    esac && ./ejemplo
)
```

### Coroutines: `co_await`, `co_yield`, `co_return`

**Clave** `coroutines`
**Definición** Una corutina puede suspenderse y conservar su estado hasta que alguien la reanude. `co_await` usa un awaiter, `co_yield` entrega un valor a través de la promesa y `co_return` termina el cuerpo.
**Búsqueda** coroutines, corutinas, co_await, co_yield, co_return, coroutine_handle, promise_type
**Para recordar** El tipo de retorno define cómo se reanuda y destruye la corutina. Una corutina puede avanzar en el mismo hilo.
**Ver también** `copia-movimiento/raii`

#### Extrae dos lecturas de una corutina suspendida

**Clave** `reanudar-lecturas`
**Objetivo** Crea una corutina inicialmente suspendida, reanúdala bajo demanda y destruye su estado mediante RAII.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con corutinas de C++20 y la cabecera <coroutine>. La receta reanuda la corutina en el hilo que la consume.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inicio\nPreparando\n18\n21\nFin\n","stderr":"","status":0}

```cpp
#include <coroutine>
#include <exception>
#include <iostream>
#include <optional>
#include <utility>

class Lecturas {
public:
    struct promise_type;
    using Handle = std::coroutine_handle<promise_type>;

    struct promise_type {
        std::optional<int> actual;
        Lecturas get_return_object() { return Lecturas{Handle::from_promise(*this)}; }
        std::suspend_always initial_suspend() noexcept { return {}; }
        std::suspend_always final_suspend() noexcept { return {}; }
        std::suspend_always yield_value(int dato) noexcept {
            actual = dato;
            return {};
        }
        void return_void() noexcept {}
        void unhandled_exception() { std::terminate(); }
    };

    Lecturas(const Lecturas&) = delete;
    Lecturas(Lecturas&& otra) noexcept : estado(std::exchange(otra.estado, {})) {}
    ~Lecturas() { if (estado) estado.destroy(); }

    std::optional<int> extraer() {
        while (estado && !estado.done()) {
            estado.promise().actual.reset();
            estado.resume();
            if (estado.promise().actual) return estado.promise().actual;
        }
        return std::nullopt;
    }

private:
    explicit Lecturas(Handle h) : estado(h) {}
    Handle estado;
};

Lecturas generar() {
    std::cout << "Preparando\n";
    co_await std::suspend_always{};
    co_yield 18;
    co_yield 21;
    co_return;
}

int main() {
    auto lecturas = generar();
    std::cout << "Inicio\n";
    while (const auto valor = lecturas.extraer()) std::cout << *valor << '\n';
    std::cout << "Fin\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### C++23: `std::expected`

**Clave** `expected`
**Definición** `std::expected<T, E>` contiene un valor de tipo `T` o un error de tipo `E`. Construye un error con `std::unexpected` y comprueba primero qué caso contiene el objeto.
**Búsqueda** std::expected, std::unexpected, C++23 expected, __cpp_lib_expected, manejo explícito de errores
**Para recordar** Después de comprobar el resultado, usa `*` para leer el valor o `error()` para obtener el error. Para esta API, busca `__cpp_lib_expected` desde `<version>`.
**Ver también** `utilidades/optional`, `excepciones/error-code`

#### Valida una cantidad sin lanzar excepciones

**Clave** `validar-entrada`
**Objetivo** Devuelve el valor de una cantidad positiva o distingue un problema de lectura de un valor fuera del dominio.
**Archivo** `main.cpp`
**Perfil** `cpp23-hosted`
**Requisitos** GCC o Clang con C++23 y una biblioteca que defina __cpp_lib_expected >= 202202L.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cantidad: 24\nError: entero inválido\nError: debe ser positiva\n","stderr":"","status":0}

```cpp
#include <charconv>
#include <array>
#include <expected>
#include <iostream>
#include <string_view>
#include <system_error>

std::expected<int, std::string_view> cantidad(std::string_view texto) {
    if (texto.empty()) return std::unexpected{std::string_view{"entero inválido"}};
    int valor{};
    const char* fin = texto.data() + texto.size();
    const auto [cursor, codigo] = std::from_chars(texto.data(), fin, valor);
    if (codigo != std::errc{} || cursor != fin) {
        return std::unexpected{std::string_view{"entero inválido"}};
    }
    if (valor <= 0) return std::unexpected{std::string_view{"debe ser positiva"}};
    return valor;
}

int main() {
    for (std::string_view texto : std::array<std::string_view, 3>{"24", "7x", "-1"}) {
        const auto resultado = cantidad(texto);
        if (resultado) std::cout << "Cantidad: " << *resultado << '\n';
        else std::cout << "Error: " << resultado.error() << '\n';
    }
}
```

```bash
c++ -std=c++23 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### C++23: `std::print`, `std::println`

**Clave** `print`
**Definición** `std::print` escribe una plantilla formateada en un flujo. `std::println` añade un salto de línea. Las sobrecargas de `<print>` pueden recibir un `FILE*` como `stderr`.
**Búsqueda** std::print, std::println, <print>, C++23 print, __cpp_lib_print, salida formateada
**Para recordar** El formato reutiliza los campos de `std::format`. Comprueba `__cpp_lib_print` desde `<version>` antes de depender de la función.
**Ver también** `utilidades/format`, `entrada-salida/cerr-clog`

#### Formatea una medida y separa los canales de salida

**Clave** `formatear-salida`
**Objetivo** Combina print con println y escribe un diagnóstico independiente en stderr.
**Archivo** `main.cpp`
**Perfil** `cpp23-hosted`
**Requisitos** GCC o Clang con C++23 y una biblioteca que defina __cpp_lib_print >= 202207L. Con libstdc++ de GCC 14 en Windows, añade -lstdc++exp al enlace.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Equipo 007 · 2.5 V\n","stderr":"Canal diagnóstico\n","status":0}

```cpp
#include <cstdio>
#include <print>

int main() {
    std::print("Equipo {:03d}", 7);
    std::println(" · {:.1f} V", 2.5);
    std::println(stderr, "Canal {}", "diagnóstico");
}
```

```bash
c++ -std=c++23 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

## Concurrencia

**Clave** `concurrencia`

### Definición

**Clave** `definicion`
**Definición** La concurrencia permite coordinar tareas con periodos de ejecución que se solapan. La biblioteca estándar proporciona hilos y primitivas para compartir trabajo y resultados.
**Búsqueda** concurrencia, sincronización, hilos C++, trabajador, resultados por hilo
**Para recordar** Reparte la propiedad de los datos y reúne los resultados en un punto de sincronización.
**Ver también** `callables/lambdas`, `copia-movimiento/raii`

#### Reúne resultados de dos tareas independientes

**Clave** `reunir-resultados`
**Objetivo** Haz que cada hilo escriba en una posición propia. Suma los resultados en el hilo principal después de join.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"39\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <thread>

int main() {
    std::array resultados{0, 0};
    std::thread primero([&] { resultados[0] = 18; });
    std::thread segundo([&] { resultados[1] = 21; });
    primero.join();
    segundo.join();
    std::cout << resultados[0] + resultados[1] << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::thread` y `join`

**Clave** `thread`
**Definición** `std::thread` inicia un hilo que ejecuta una función. `join()` espera a que termine y sincroniza su finalización con el hilo que lo llamó.
**Búsqueda** std::thread, join, joinable, unir un hilo, -pthread
**Para recordar** Asegúrate de unir el hilo antes de destruir un objeto `std::thread` que todavía es joinable. Las referencias capturadas deben seguir vivas mientras el hilo las usa.

#### Lee el resultado después de unir el hilo

**Clave** `esperar-lectura`
**Objetivo** Calcula una lectura en un hilo y muéstrala después de que join termine.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"20\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <thread>

int main() {
    int lectura = 0;
    std::thread lector([&] { lectura = 12 + 8; });
    lector.join();
    std::cout << lectura << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### `std::jthread` y cancelación cooperativa

**Clave** `jthread`
**Definición** `std::jthread` puede pasar un `std::stop_token` a la tarea. Su destructor solicita la parada y une el hilo cuando sigue siendo joinable.
**Búsqueda** std::jthread, request_stop, stop_token, cancelación cooperativa, condition_variable_any
**Para recordar** Escoge un punto donde la tarea compruebe la parada o una espera que acepte el token. La petición depende de la cooperación de la tarea.

#### Despierta una espera al solicitar la parada

**Clave** `cancelar-espera`
**Objetivo** Coordina el inicio con una promesa, solicita la parada y comprueba la respuesta antes de leer el estado.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true\n","stderr":"","status":0}

```cpp
#include <condition_variable>
#include <future>
#include <iostream>
#include <mutex>
#include <stop_token>
#include <thread>

int main() {
    std::mutex mutex;
    std::condition_variable_any espera;
    std::promise<void> inicio;
    auto listo = inicio.get_future();
    bool cancelado = false;

    std::jthread tarea([&](std::stop_token token) {
        std::unique_lock lock{mutex};
        inicio.set_value();
        const bool termino = espera.wait(lock, token, [] { return false; });
        cancelado = !termino && token.stop_requested();
    });

    listo.wait();
    tarea.request_stop();
    tarea.join();
    std::cout << std::boolalpha << cancelado << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### Data races y modelo de memoria

**Clave** `data-race`
**Definición** Existe una data race cuando dos accesos conflictivos a la misma ubicación pueden ejecutarse concurrentemente, al menos uno es no atómico, y falta una relación de sincronización que los ordene. En C++ produce comportamiento indefinido.
**Búsqueda** data race, carrera de datos, happens-before, modelo de memoria, acceso compartido
**Para recordar** Protege la ubicación con el mismo mutex, usa un tipo atómico donde corresponda o reparte la propiedad de los datos.
**Ver también** `memoria/ub`, `concurrencia/mutex`

#### Protege todas las actualizaciones del contador

**Clave** `evitar-carrera`
**Objetivo** Dos hilos actualizan un contador con la misma exclusión mutua. El principal lee el total después de unirlos.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"200\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex acceso;
    int cuenta = 0;
    const auto turno = [&] {
        for (int i = 0; i < 100; ++i) {
            const std::lock_guard lock{acceso};
            ++cuenta;
        }
    };
    std::thread a(turno);
    std::thread b(turno);
    a.join();
    b.join();
    std::cout << cuenta << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### `mutex`, `lock_guard`, `scoped_lock`

**Clave** `mutex`
**Definición** Un mutex permite dar acceso exclusivo a una región crítica. `lock_guard` libera el bloqueo al salir de su ámbito y `scoped_lock` puede adquirir varios mutex en la misma operación.
**Búsqueda** std::mutex, lock_guard, scoped_lock, exclusión mutua, deadlock, región crítica
**Para recordar** Mantén la región crítica pequeña. Cuando una operación necesita varios mutex, adquiere el conjunto completo en el mismo punto.

#### Transfiere unidades en ambos sentidos y conserva el total

**Clave** `transferir-con-bloqueos`
**Objetivo** Protege el par de saldos durante cada transferencia y cuenta las operaciones con un mutex independiente.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9 16 25\n2 operaciones\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    int norte = 10;
    int sur = 15;
    int operaciones = 0;
    std::mutex acceso_norte, acceso_sur, acceso_operaciones;
    const auto transferir = [&](int& origen, int& destino, int unidades) {
        {
            const std::scoped_lock saldos{acceso_norte, acceso_sur};
            origen -= unidades;
            destino += unidades;
        }
        const std::lock_guard contador{acceso_operaciones};
        ++operaciones;
    };
    std::thread a([&] { transferir(norte, sur, 4); });
    std::thread b([&] { transferir(sur, norte, 3); });
    a.join();
    b.join();
    std::cout << norte << ' ' << sur << ' ' << norte + sur << '\n';
    std::cout << operaciones << " operaciones\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### `condition_variable`

**Clave** `condition-variable`
**Definición** Una variable de condición permite dormir mientras se espera un cambio en el estado compartido. La variante de `wait` con predicado reevalúa la condición bajo el mutex.
**Búsqueda** std::condition_variable, wait, notify_one, predicado, despertar espurio
**Para recordar** Actualiza los datos y la condición con el mismo mutex. La notificación avisa del cambio y el predicado decide cuándo continuar.

#### Entrega una lectura a un consumidor

**Clave** `esperar-con-predicado`
**Objetivo** Publica una lectura e informa al consumidor con notify_one. El predicado también permite seguir si la publicación llegó primero.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

```cpp
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex acceso;
    std::condition_variable disponible;
    int lectura = 0;
    bool lista = false;

    std::thread productor([&] {
        {
            const std::lock_guard lock{acceso};
            lectura = 24;
            lista = true;
        }
        disponible.notify_one();
    });

    int copia;
    {
        std::unique_lock lock{acceso};
        disponible.wait(lock, [&] { return lista; });
        copia = lectura;
    }
    productor.join();
    std::cout << copia << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### `atomic`

**Clave** `atomic`
**Definición** `std::atomic<T>` ofrece operaciones atómicas sobre un valor. `fetch_add` realiza la lectura y la modificación como una sola operación.
**Búsqueda** std::atomic, fetch_add, memory_order_relaxed, contador atómico
**Para recordar** El orden relajado sirve para un contador independiente. Si necesitas publicar otros datos entre hilos, establece una sincronización apropiada.
**Ver también** `concurrencia/data-race`

#### Cuenta operaciones concurrentes sin perder incrementos

**Clave** `contar-operaciones`
**Objetivo** Ejecuta mil incrementos en cada trabajador. Comprueba el total después de unir los dos hilos.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2000\n","stderr":"","status":0}

```cpp
#include <atomic>
#include <iostream>
#include <thread>

int main() {
    std::atomic<int> cuenta{0};
    const auto contar = [&] {
        for (int i = 0; i < 1000; ++i) {
            cuenta.fetch_add(1, std::memory_order_relaxed);
        }
    };
    std::thread a(contar);
    std::thread b(contar);
    a.join();
    b.join();
    std::cout << cuenta.load(std::memory_order_relaxed) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

### `future`, `promise`, `async`

**Clave** `future-async`
**Definición** `std::promise` establece un valor o una excepción en un estado compartido. `std::future` permite recuperar ese resultado y `std::async` crea un futuro a partir de una función.
**Búsqueda** std::future, std::promise, std::async, launch::async, get, estado compartido
**Para recordar** Usa `get()` para recuperar el resultado y propagar posibles excepciones. Elige `std::launch::async` si necesitas solicitar ejecución asíncrona explícita.

#### Recibe un valor prometido y otro asíncrono

**Clave** `combinar-resultados`
**Objetivo** Entrega la primera lectura con promise y la segunda con async. Muestra el total una vez disponibles ambos valores.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** GCC o Clang con C++20, una biblioteca estándar con hilos y una terminal POSIX. El comando usa -pthread.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"39\n","stderr":"","status":0}

```cpp
#include <future>
#include <iostream>
#include <thread>
#include <utility>

int main() {
    std::promise<int> promesa;
    auto primera = promesa.get_future();
    auto segunda = std::async(std::launch::async, [] { return 21; });
    std::jthread tarea([p = std::move(promesa)]() mutable { p.set_value(18); });
    const int total = primera.get() + segunda.get();
    std::cout << total << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors -pthread main.cpp -o ejemplo &&
    ./ejemplo
```

## Interoperabilidad y plataforma

**Clave** `interoperabilidad`

### Definición

**Clave** `definicion`
**Definición** La interoperabilidad permite que un programa C++ use componentes construidos con otros lenguajes o con APIs de una plataforma. La interfaz compartida gobierna los tipos, el enlace y la propiedad de los recursos.
**Búsqueda** interoperabilidad C++, frontera C, plataforma, interfaz binaria
**Para recordar** Elige tipos que ambos lados entiendan y documenta quién asigna, usa y libera cada recurso.
**Ver también** `preprocesador/traduccion-enlazado`, `interoperabilidad/extern-c`

#### Adapta a un contenedor C++ una función con puntero y longitud

**Clave** `adaptar-puntero-y-longitud`
**Objetivo** Pasa un búfer y su longitud explícita a una interfaz con la forma habitual de C.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```cpp
#include <array>
#include <cstddef>
#include <iostream>

int total(const int* lecturas, std::size_t cantidad) {
    int resultado = 0;
    for (std::size_t i = 0; i < cantidad; ++i) resultado += lecturas[i];
    return resultado;
}

int main() {
    const std::array lecturas{2, 7, 3};
    std::cout << total(lecturas.data(), lecturas.size()) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### C frente a C++

**Clave** `c-vs-cpp`
**Definición** C y C++ tienen reglas y bibliotecas propias. En una integración cada unidad se compila en su lenguaje, y el programa C++ puede envolver una interfaz C con tipos y gestión de vida de su biblioteca.
**Búsqueda** C frente a C++, dialecto, C17, C++20, RAII, biblioteca C
**Para recordar** Usa un encabezado compatible en la frontera entre lenguajes. Mantén las plantillas y los tipos de la STL del lado de C++.
**Ver también** `interoperabilidad/extern-c`

#### Muestra un resultado C++ con una función de la biblioteca de C

**Clave** `imprimir-desde-cstdio`
**Objetivo** Usa std::array y std::size_t del lado C++, y pasa el tamaño con el formato de std::printf.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lecturas: 3\n","stderr":"","status":0}

```cpp
#include <array>
#include <cstdio>

int main() {
    const std::array valores{18, 21, 24};
    std::printf("Lecturas: %zu\n", valores.size());
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `extern "C"`

**Clave** `extern-c`
**Definición** `extern "C"` declara enlace de lenguaje C para una interfaz desde C++. Un encabezado compartido puede condicionar ese bloque con `__cplusplus`.
**Búsqueda** extern "C", extern C, name mangling, enlazar C y C++, __cplusplus, objeto C
**Para recordar** Compila los archivos C con el driver de C y enlaza el resultado con el driver de C++.
**Ver también** `preprocesador/linkage-odr`

#### Enlaza una función C desde C++

**Clave** `enlazar-objeto-c`
**Objetivo** Compila la implementación C y enlázala con el importador C++ que incluye el mismo encabezado.
**Archivo** `main.cpp`
**Perfil** `cpp20-mixed`
**Requisitos** Compiladores compatibles de C17 y C++20, y una terminal POSIX.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Canales activos: 2\n","stderr":"","status":0}

```cpp
#include "medicion.h"
#include <iostream>

int main() {
    std::cout << "Canales activos: " << contar_canales(3u) << '\n';
}
```

```c medicion.h
#ifndef ALLDOC_MEDICION_H
#define ALLDOC_MEDICION_H

#ifdef __cplusplus
extern "C" {
#endif

unsigned contar_canales(unsigned mascara);

#ifdef __cplusplus
}
#endif

#endif
```

```c medicion.c
#include "medicion.h"

unsigned contar_canales(unsigned mascara) {
    return (mascara & 1u) + ((mascara >> 1u) & 1u);
}
```

```bash
cc -std=c17 -Wall -Wextra -pedantic-errors -c medicion.c -o medicion.o &&
    c++ -std=c++20 -Wall -Wextra -pedantic-errors main.cpp medicion.o -o ejemplo &&
    ./ejemplo
```

### `malloc` y `free`

**Clave** `malloc-free`
**Definición** `malloc` reserva almacenamiento y `free` lo libera. En C++20 ese almacenamiento puede iniciar implícitamente la vida de tipos adecuados como `int`. Los tipos con construcción no trivial requieren gestionar también la construcción y destrucción.
**Búsqueda** std::malloc, std::free, malloc, free, propiedad, deleter
**Para recordar** Empareja `malloc` con `free` y `new` con `delete`. Para conservar RAII al recibir memoria de C, usa un propietario con el liberador apropiado.
**Ver también** `copia-movimiento/unique-ptr`, `memoria/new-delete`

#### Libera automáticamente un bloque obtenido con malloc

**Clave** `adoptar-bloque-c`
**Objetivo** Comprueba la reserva y administra el bloque con unique_ptr y un liberador std::free.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

```cpp
#include <cstdlib>
#include <iostream>
#include <memory>

int main() {
    std::unique_ptr<int, decltype(&std::free)> lectura{
        static_cast<int*>(std::malloc(sizeof(int))), &std::free
    };
    if (!lectura) return 1;
    *lectura = 24;
    std::cout << *lectura << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### `const_cast` y `reinterpret_cast`

**Clave** `casts-avanzados`
**Definición** `const_cast` ajusta calificadores como `const`. `reinterpret_cast` permite conversiones de bajo nivel con reglas propias de alineación y acceso.
**Búsqueda** const_cast, reinterpret_cast, aliasing, representación de objeto, cv qualifiers
**Para recordar** Solo escribe después de quitar `const` si el objeto original es mutable. Una conversión de puntero por sí sola no autoriza desreferenciarlo como cualquier tipo.
**Ver también** `tipos-variables/static-cast`, `memoria/ub`

#### Recupera la mutabilidad y lee un byte de la representación

**Clave** `convertir-con-precondiciones`
**Objetivo** Recupera una referencia al objeto mutable original. Lee la representación de un char a través de unsigned char.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"21 true\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    int lectura = 18;
    const int& vista = lectura;
    const_cast<int&>(vista) = 21;

    const char codigo = 'S';
    const auto* byte = reinterpret_cast<const unsigned char*>(&codigo);
    std::cout << lectura << ' ' << std::boolalpha
              << (*byte == static_cast<unsigned char>(codigo)) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Portabilidad, ABI y alineación

**Clave** `abi`
**Definición** La ABI define convenciones binarias como llamadas, símbolos, alineación y disposición de datos. El tamaño y los desplazamientos de una estructura pueden variar por compilador u objetivo.
**Búsqueda** ABI, portabilidad, alignof, offsetof, alineación, padding, estándar de disposición
**Para recordar** Verifica una ABI concreta al intercambiar binarios. Para un fichero o protocolo usa campos serializados con una representación explícita.
**Ver también** `archivos/binario`

#### Comprueba propiedades de alineación sin fijar desplazamientos

**Clave** `comprobar-disposicion`
**Objetivo** Comprueba las restricciones para un tipo de disposición estándar sin depender del tamaño concreto de sus campos.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"true true\n","stderr":"","status":0}

```cpp
#include <cstddef>
#include <iostream>
#include <type_traits>

struct Medida {
    char canal;
    int valor;
};

int main() {
    static_assert(std::is_standard_layout_v<Medida>);
    static_assert(offsetof(Medida, canal) == 0);
    std::cout << std::boolalpha
              << (offsetof(Medida, valor) % alignof(int) == 0) << ' '
              << (sizeof(Medida) % alignof(Medida) == 0) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Sockets POSIX y Winsock

**Clave** `sockets`
**Definición** Los sockets son recursos del sistema operativo. POSIX usa descriptores y `close`. Winsock requiere inicialización y usa `SOCKET`, `closesocket` y `WSACleanup`.
**Búsqueda** sockets POSIX, socketpair, Winsock, WSAStartup, closesocket, Ws2_32
**Para recordar** Comprueba los códigos de retorno y cierra los recursos con la API de su plataforma. Las dos recetas usan recursos locales al proceso.

#### Intercambia un byte con un par de sockets POSIX

**Clave** `intercambiar-byte-posix`
**Objetivo** Crea un par local conectado, envía un byte, comprueba que se recibe y cierra ambos descriptores.
**Archivo** `main.cpp`
**Perfil** `cpp20-posix`
**Requisitos** Linux o macOS con GCC o Clang en C++20 y socketpair de POSIX.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Recibido: S\n","stderr":"","status":0}

```cpp
#include <iostream>
#include <sys/socket.h>
#include <unistd.h>

int main() {
    int extremos[2];
    if (socketpair(AF_UNIX, SOCK_STREAM, 0, extremos) == -1) return 1;

    const char enviado = 'S';
    char recibido = '\0';
    const auto envio = send(extremos[0], &enviado, 1, 0);
    const auto recepcion = envio == 1 ? recv(extremos[1], &recibido, 1, 0) : -1;
    const int cerrar_envio = close(extremos[0]);
    const int cerrar_recepcion = close(extremos[1]);
    if (recepcion != 1 || cerrar_envio != 0 || cerrar_recepcion != 0) return 2;

    std::cout << "Recibido: " << recibido << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

#### Inicializa y cierra un socket Winsock

**Clave** `iniciar-winsock`
**Objetivo** Inicializa Winsock 2.2, crea un socket IPv4, ciérralo y libera Winsock.
**Archivo** `main.cpp`
**Perfil** `cpp20-win32`
**Requisitos** Windows, MSVC con C++20 y el SDK de Windows. Ejecuta los comandos en Developer Command Prompt.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Winsock listo\n","stderr":"","status":0}

```cpp
#include <winsock2.h>
#include <iostream>

int main() {
    WSADATA datos{};
    if (WSAStartup(MAKEWORD(2, 2), &datos) != 0) return 1;

    const SOCKET canal = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
    if (canal == INVALID_SOCKET) {
        WSACleanup();
        return 2;
    }

    const int cierre = closesocket(canal);
    const int limpieza = WSACleanup();
    if (cierre == SOCKET_ERROR || limpieza == SOCKET_ERROR) return 3;
    std::cout << "Winsock listo\n";
}
```

```bash
cl /nologo /std:c++20 /EHsc /W4 main.cpp /Fe:ejemplo.exe /link Ws2_32.lib &&
    ejemplo.exe
```

## Herramientas de proyecto

**Clave** `herramientas`

### Definición

**Clave** `definicion`
**Definición** Las herramientas de proyecto convierten fuentes en un ejecutable, configuran dependencias y ayudan a observar, comprobar y medir el programa.
**Búsqueda** herramientas C++, toolchain, build, compilación, tests, depuración
**Para recordar** Registra los comandos y la versión de las herramientas con las que comprobaste el resultado.
**Ver también** `preprocesador/traduccion-enlazado`

#### Construye un ejecutable pequeño con advertencias

**Clave** `compilar-con-advertencias`
**Objetivo** Compila y enlaza una sola unidad con advertencias activadas y ejecuta el resultado.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Suma: 63\n","stderr":"","status":0}

```cpp
#include <array>
#include <iostream>
#include <numeric>

int main() {
    const std::array lecturas{18, 21, 24};
    std::cout << "Suma: " << std::accumulate(lecturas.begin(), lecturas.end(), 0) << '\n';
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### GCC, Clang y MSVC

**Clave** `compiladores`
**Definición** GCC, Clang y MSVC son familias de compiladores. En GCC se usa `g++` y en Clang `clang++` para enlazar C++. En MSVC el driver es `cl`.
**Búsqueda** GCC, g++, Clang, clang++, MSVC, cl, /std:c++20, _MSVC_LANG
**Para recordar** Registra la versión y selecciona el modo explícitamente. Para compilar esta ficha con MSVC puedes usar `cl /nologo /std:c++20 /EHsc main.cpp` desde Developer Command Prompt.

#### Comprueba el modo de compilación con una aserción

**Clave** `comprobar-modo`
**Objetivo** Comprueba en compilación que el modo es C++20 o posterior y ejecuta el binario.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Modo compatible con C++20\n","stderr":"","status":0}

```cpp
#include <iostream>

#if defined(_MSVC_LANG)
constexpr auto modo = _MSVC_LANG;
#else
constexpr auto modo = __cplusplus;
#endif

static_assert(modo >= 202002L);

int main() {
    std::cout << "Modo compatible con C++20\n";
}
```

```bash
c++ -std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors main.cpp -o ejemplo &&
    ./ejemplo
```

### Make y CMake

**Clave** `build`
**Definición** Make ejecuta reglas escritas en un Makefile. CMake configura y genera un sistema de construcción para un proyecto descrito en `CMakeLists.txt`.
**Búsqueda** Make, Makefile, CMake, CMakeLists.txt, cmake --build, CMAKE_CXX_STANDARD
**Para recordar** Configura en un directorio de build separado para mantener las fuentes y los artefactos independientes.
**Ver también** `preprocesador/traduccion-enlazado`

#### Construye el mismo programa con Make y CMake

**Clave** `construir-con-make-y-cmake`
**Objetivo** Usa el proyecto descargable para compilar la misma unidad con ambas herramientas y comparar sus salidas.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GNU Make, CMake 3.20 o posterior, GCC o Clang y una terminal POSIX.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lecturas: 3\nLecturas: 3\n","stderr":"","status":0}

```cpp
#include <iostream>

int main() {
    std::cout << "Lecturas: 3\n";
}
```

```makefile Makefile
CXXFLAGS = -std=c++20 -Wall -Wextra -Wpedantic

ejemplo: main.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
```

```cmake CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(lecturas LANGUAGES CXX)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
add_executable(ejemplo main.cpp)
```

```bash
make -s CXX="${CXX:-c++}" &&
    ./ejemplo &&
    cmake -S . -B build -DCMAKE_CXX_STANDARD=20 >/dev/null &&
    cmake --build build >/dev/null &&
    ./build/ejemplo
```

### Dependencias y paquetes

**Clave** `paquetes`
**Definición** Una dependencia proporciona cabeceras, bibliotecas o herramientas que usa el proyecto. Con CMake, `find_package` puede cargar la configuración de un paquete y exponer sus targets.
**Búsqueda** dependencias C++, paquetes, find_package, imported target, CONFIG, gestor de paquetes
**Para recordar** Registra las versiones y el origen de las dependencias externas. Vincula el target provisto por el paquete para heredar sus requisitos de uso.
**Ver también** `herramientas/build`

#### Consume el target de un paquete incluido en el proyecto

**Clave** `consumir-paquete-local`
**Objetivo** CMake busca la configuración incluida en el ZIP y propaga el directorio de cabeceras del paquete a la aplicación.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** CMake 3.20 o posterior, GCC o Clang y una terminal POSIX. El paquete de cabeceras se incluye en el ZIP.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Calibrada: 30\n","stderr":"","status":0}

```cpp
#include <medicion.h>
#include <iostream>

int main() {
    std::cout << "Calibrada: " << ajustar_lectura(28) << '\n';
}
```

```cmake CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(paquete_local LANGUAGES CXX)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
find_package(medicion CONFIG REQUIRED PATHS "${CMAKE_CURRENT_SOURCE_DIR}/paquete" NO_DEFAULT_PATH)
add_executable(ejemplo main.cpp)
target_link_libraries(ejemplo PRIVATE medicion::ajuste)
```

```cmake paquete/medicion-config.cmake
add_library(medicion::ajuste INTERFACE IMPORTED)
set_target_properties(medicion::ajuste PROPERTIES
    INTERFACE_INCLUDE_DIRECTORIES "${CMAKE_CURRENT_LIST_DIR}/../include")
```

```c include/medicion.h
#ifndef ALLDOC_PAQUETE_MEDICION_H
#define ALLDOC_PAQUETE_MEDICION_H

inline int ajustar_lectura(int valor) {
    return valor + 2;
}

#endif
```

```bash
cmake -S . -B build -DCMAKE_CXX_STANDARD=20 >/dev/null &&
    cmake --build build >/dev/null &&
    ./build/ejemplo
```

### Depuración

**Clave** `debug`
**Definición** Un depurador permite localizar funciones y examinar el programa mientras se ejecuta. Compilar con `-g` conserva información de depuración y `-O0` facilita relacionarla con el código fuente.
**Búsqueda** depuración C++, LLDB, GDB, breakpoint, frame variable, símbolos
**Para recordar** Detén el programa en una función y examina el marco seleccionado. Usa `frame variable` en LLDB o `info locals` en GDB después de ejecutar hasta ese punto.

#### Resuelve un punto de interrupción por nombre

**Clave** `localizar-punto-de-interrupcion`
**Objetivo** Guarda el informe del depurador en depuracion.txt, comprueba que se resolvió el punto y ejecuta el binario.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang, una terminal POSIX y GDB o LLDB.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"22\n","stderr":"","status":0}

```cpp
#include <iostream>

int calcular(int lectura) { return lectura + 2; }

int main() {
    std::cout << calcular(20) << '\n';
}
```

```bash
c++ -std=c++20 -g -O0 main.cpp -o ejemplo &&
    if command -v gdb >/dev/null 2>&1; then
        gdb -nx -batch -ex 'break calcular' -ex 'info breakpoints' ./ejemplo > depuracion.txt
    else
        lldb --batch -o 'breakpoint set --name calcular' -o 'breakpoint list' ./ejemplo > depuracion.txt
    fi &&
    grep -Eq 'Breakpoint [0-9]+(:| at)' depuracion.txt &&
    ./ejemplo
```

### Sanitizadores ASan y UBSan

**Clave** `sanitizers`
**Definición** AddressSanitizer instrumenta accesos para detectar errores de memoria. UndefinedBehaviorSanitizer instrumenta operaciones para detectar ciertas clases de comportamiento indefinido.
**Búsqueda** ASan, UBSan, AddressSanitizer, UndefinedBehaviorSanitizer, heap-buffer-overflow, signed integer overflow
**Para recordar** Un informe indica qué ocurrió en el recorrido probado. Corrige el defecto y repite la ejecución instrumentada.
**Ver también** `memoria/errores-memoria`, `memoria/ub`

#### Detecta una lectura fuera del vector con ASan

**Clave** `detectar-acceso-fuera`
**Objetivo** Ejecuta la lectura intencional del índice 3 con AddressSanitizer. Después corrige el índice a 2 y repite con ASan.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** Clang con runtime de AddressSanitizer y una terminal POSIX.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"ejecucion","fragment":"heap-buffer-overflow"}

```cpp
#include <cstddef>
#include <vector>

int main() {
    const std::vector datos{1, 2, 3};
    volatile std::size_t indice = 3;
    return datos[indice] == 3 ? 0 : 1;
}
```

```bash
clang++ -std=c++20 -g -O1 -fno-omit-frame-pointer -fsanitize=address main.cpp -o ejemplo &&
    ASAN_OPTIONS=detect_leaks=0:abort_on_error=0 ./ejemplo
```

#### Detecta un desbordamiento con UBSan

**Clave** `detectar-desbordamiento`
**Objetivo** Ejecuta la suma intencional sobre el máximo de int con UBSan. Después cambia el incremento a cero para comprobar la corrección.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** Clang con runtime de UndefinedBehaviorSanitizer y una terminal POSIX.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"phase":"ejecucion","fragment":"signed integer overflow"}

```cpp
#include <limits>

int main() {
    volatile int incremento = 1;
    const int limite = std::numeric_limits<int>::max();
    const int resultado = limite + incremento;
    return resultado == limite ? 0 : 1;
}
```

```bash
clang++ -std=c++20 -g -O1 -fno-sanitize-recover=all -fsanitize=undefined main.cpp -o ejemplo &&
    ./ejemplo
```

### Pruebas unitarias

**Clave** `pruebas`
**Definición** Una prueba unitaria comprueba un comportamiento de una función o componente aislado. CTest puede ejecutar los casos registrados en CMake y comunicar cuáles fallaron.
**Búsqueda** pruebas unitarias, CTest, add_test, casos inválidos, regresión, código de salida
**Para recordar** Incluye entradas válidas e inválidas. Usa un código de salida que indique si la aserción pasó, incluso en una compilación Release.
**Ver también** `herramientas/build`

#### Ejecuta dos pruebas de dominio con CTest

**Clave** `comprobar-con-ctest`
**Objetivo** Registra un caso válido y un caso con entrada inválida. Consulta pruebas.log para ver el informe de CTest.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** CMake y CTest 3.20 o posteriores, GCC o Clang y una terminal POSIX.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Dos pruebas correctas\n","stderr":"","status":0}

```cpp
#include <optional>
#include <string_view>

std::optional<int> convertir(int decenas) {
    if (decenas < 0 || decenas > 100) return std::nullopt;
    return decenas * 10;
}

int main(int argc, char** argv) {
    if (argc != 2) return 2;
    const std::string_view caso{argv[1]};
    if (caso == "valido") return convertir(3) == 30 ? 0 : 1;
    if (caso == "invalido") return !convertir(-1) ? 0 : 1;
    return 2;
}
```

```cmake CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(pruebas_unidad LANGUAGES CXX)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
enable_testing()
add_executable(comprobar main.cpp)
add_test(NAME cantidad_valida COMMAND comprobar valido)
add_test(NAME cantidad_invalida COMMAND comprobar invalido)
```

```bash
cmake -S . -B build -DCMAKE_CXX_STANDARD=20 >/dev/null &&
    cmake --build build >/dev/null &&
    ctest --test-dir build --output-on-failure > pruebas.log &&
    grep -Fq '100% tests passed, 0 tests failed out of 2' pruebas.log &&
    printf 'Dos pruebas correctas\n'
```

### Optimización y medición

**Clave** `optimizacion`
**Definición** Las opciones de optimización cambian cómo el compilador genera el programa. Una medición útil fija el trabajo, comprueba el resultado y repite las corridas en condiciones comparables.
**Búsqueda** optimización, benchmark, -O0, -O2, medición, checksum
**Para recordar** Primero comprueba que las variantes producen el mismo resultado. Mide con una entrada representativa y registra el compilador, sus opciones y el entorno.
**Ver también** `utilidades/chrono`

#### Compara la misma operación con dos niveles de optimización

**Clave** `comparar-niveles`
**Objetivo** Construye dos variantes y dales el mismo número de lecturas. Después puedes medirlas por separado con time ./base 1000 y time ./optimizado 1000.
**Archivo** `main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20 y la biblioteca estándar de C++.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Suma: 50500\nSuma: 50500\n","stderr":"","status":0}

```cpp
#include <charconv>
#include <cstdint>
#include <iostream>
#include <string_view>
#include <system_error>

int main(int argc, char** argv) {
    if (argc != 2) return 1;
    int lecturas = 0;
    const std::string_view entrada{argv[1]};
    const auto fin = entrada.data() + entrada.size();
    const auto [cursor, error] = std::from_chars(entrada.data(), fin, lecturas);
    if (error != std::errc{} || cursor != fin || lecturas < 1 || lecturas > 1'000'000) return 2;
    std::int64_t suma = 0;
    for (int i = 0; i < lecturas; ++i) suma += (i % 100) + 1;
    std::cout << "Suma: " << suma << '\n';
}
```

```bash
c++ -std=c++20 -O0 main.cpp -o base &&
    c++ -std=c++20 -O2 main.cpp -o optimizado &&
    ./base 1000 &&
    ./optimizado 1000
```

## Ejercicios integradores

**Clave** `ejercicios`

### Definición

**Clave** `definicion`
**Definición** Los retos integradores reúnen los ejemplos de consola, colecciones, archivos y diseño de clases. Cada reto incluye una entrada reproducible y un resultado que permite comprobar el programa.
**Búsqueda** ejercicios integradores, retos de C++, práctica de C++, proyecto final
**Para recordar** Ejecuta primero la semilla y luego cambia una condición, como una entrada vacía, un identificador repetido o un fichero ausente.
**Ver también** `ejercicios/resumen-mediciones`, `ejercicios/inventario`, `ejercicios/inventario-archivos`, `ejercicios/equipos-polimorficos`, `ejercicios/biblioteca-generica`, `ejercicios/proyecto-cmake`

### Resumen de mediciones

**Clave** `resumen-mediciones`
**Definición** El reto parte de una cantidad de mediciones, valida cada una y calcula cuenta, suma, máximo y media con acumuladores.
**Búsqueda** reto de mediciones, acumuladores, máximo, media, validar stdin
**Para recordar** Con la semilla `4 12 0 12 4`, espera cuenta 4, suma 28, máximo 12 y media 7. Repite con una medición faltante o sobrante.
**Ver también** `control-flujo/patrones-secuencias`

### Inventario en memoria

**Clave** `inventario`
**Definición** El reto construye una colección de productos y calcula su valor en centavos. Cada producto tiene un identificador positivo único, un nombre y cantidades no negativas.
**Búsqueda** reto inventario en memoria, total de inventario, 35500 centavos, buscar producto
**Para recordar** La semilla de tres productos suma 35500 centavos. Comprueba una entrada vacía, una fila duplicada y una búsqueda del identificador 99 antes de acceder al resultado.
**Ver también** `colecciones-basicas/definicion`, `colecciones-basicas/busqueda-lineal`

### Inventario persistente

**Clave** `inventario-archivos`
**Definición** El reto carga un CSV simple, verifica sus campos y guarda los mismos productos en otra ruta. El valor se calcula en centavos y se conserva el orden de las filas.
**Búsqueda** inventario persistente, inventario CSV, lectura y escritura, fila malformada, ida y vuelta CSV
**Para recordar** Descarga y construye el proyecto CMake enlazado abajo. Desde su raíz, ejecuta `./build/app datos/productos.csv copia.csv` y compara ambos archivos con `cmp datos/productos.csv copia.csv`.
**Nota** Usa la cabecera `id,nombre,precio_centavos,unidades` y una fila por producto. El CSV usa campos separados por coma y nombres sin comillas, comas ni saltos. El programa acepta LF y CRLF y escribe con LF. Prueba un archivo ausente, una fila incompleta y un id repetido. El programa valida la entrada antes de guardar la copia.
**Ver también** `ejercicios/proyecto-cmake`, `archivos/lectura-lineas`

### Equipos polimórficos

**Clave** `equipos-polimorficos`
**Definición** El reto trata un sensor y un actuador a través de la interfaz de un equipo. La colección conserva la propiedad de los objetos y ejecuta el método virtual de cada tipo concreto.
**Búsqueda** reto equipos polimórficos, interfaz Equipo, Sensor, Actuador, destrucción virtual
**Para recordar** Agrega un tercer equipo y comprueba que el recorrido sirve para los tres tipos. Observa que se usa el destructor de cada equipo al liberar la colección.
**Ver también** `polimorfismo/destructor-virtual`, `polimorfismo/virtual-pura`

### Biblioteca genérica

**Clave** `biblioteca-generica`
**Definición** El reto filtra productos con existencias, ordena por precio e identificador y ofrece una búsqueda genérica con un resultado opcional.
**Búsqueda** reto biblioteca genérica, filtrar ordenar buscar, std::optional, precio e identificador
**Para recordar** La semilla coloca Cable USB antes de Sensor. Adaptador queda fuera por falta de existencias y el id 99 devuelve ausencia. Prueba dos precios iguales para comprobar el desempate.
**Ver también** `algoritmos-stl/sort`, `utilidades/optional`

### Proyecto modular con CMake

**Clave** `proyecto-cmake`
**Definición** El proyecto separa la aplicación, la biblioteca de inventario y las pruebas. CMake ensambla los targets y CTest ejecuta los casos de valor, validación y persistencia.
**Búsqueda** proyecto modular con CMake, CTest inventario, biblioteca inventario, proyecto descargable C++20, fallo de enlace
**Para recordar** Desde la raíz del ZIP, construye en `build` y consulta `pruebas.log` para ver los casos de CTest. `./build/app` usa el inventario en memoria y `./build/app datos/productos.csv copia.csv` ejecuta el recorrido por archivo.
**Nota** Para reproducir el fallo de enlace, ejecuta `c++ -std=c++20 -Iinclude src/main.cpp -o app-sin-biblioteca`. El encabezado declara las funciones, pero el enlazador necesita sus definiciones. Corrige con `c++ -std=c++20 -Iinclude src/main.cpp src/inventario.cpp src/inventario_csv.cpp -o app` o usa el target `app` de CMake.
**Ver también** `ejercicios/inventario-archivos`, `herramientas/build`, `herramientas/pruebas`

#### Construye y prueba el inventario modular

**Clave** `construir-inventario`
**Objetivo** Compila desde el ZIP, ejecuta las cinco pruebas de CTest y comprueba que las variantes de memoria y CSV dan 35500 centavos. Compara la semilla con copia.csv.
**Archivo** `src/main.cpp`
**Perfil** `cpp20-hosted`
**Requisitos** GCC o Clang con C++20, CMake y CTest 3.20 o posteriores, y una terminal POSIX con generador CMake de configuración única.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"35500\n35500\n","stderr":"","status":0}
**Archivos de entrada** ["datos/productos.csv"]
**Archivos esperados** {"copia.csv":"id,nombre,precio_centavos,unidades\n1,Sensor,12500,2\n2,Cable USB,3500,3\n3,Adaptador,12500,0\n"}

```cpp
#include "inventario.hpp"

#include <exception>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <system_error>

namespace fs = std::filesystem;

namespace {
class CopiaTemporal {
public:
    explicit CopiaTemporal(const fs::path& ruta)
        : carpeta{ruta}, archivo{carpeta / "productos.csv"} {
        if (!fs::create_directory(carpeta)) {
            throw std::runtime_error{"Ya existe una carpeta de copia temporal"};
        }
    }
    CopiaTemporal(const CopiaTemporal&) = delete;
    CopiaTemporal& operator=(const CopiaTemporal&) = delete;
    ~CopiaTemporal() {
        std::error_code ignorado;
        fs::remove(archivo, ignorado);
        fs::remove(carpeta, ignorado);
    }

    const fs::path& ruta() const { return archivo; }

private:
    fs::path carpeta;
    fs::path archivo;
};

std::int64_t copiar(const fs::path& origen, const fs::path& destino) {
    std::ifstream entrada{origen, std::ios::binary};
    if (!entrada) throw std::runtime_error{"No se pudo abrir el CSV de entrada"};
    const auto filas = leer_csv(entrada);
    const auto total = valor_total(filas);
    entrada.close();
    if (fs::exists(destino) && fs::equivalent(origen, destino)) {
        throw std::invalid_argument{"Usa una ruta distinta para la copia"};
    }

    auto carpeta_temporal = destino;
    carpeta_temporal += ".temporal";
    const CopiaTemporal temporal{carpeta_temporal};
    std::ofstream salida{temporal.ruta(), std::ios::binary};
    if (!salida) throw std::runtime_error{"No se pudo crear la copia CSV"};
    escribir_csv(salida, filas);
    salida.close();
    if (!salida) throw std::runtime_error{"No se pudo cerrar la copia CSV"};
    fs::rename(temporal.ruta(), destino);
    return total;
}
} // namespace

int main(int argc, char** argv) {
    try {
        if (argc == 1) {
            const std::vector<Producto> semilla{
                {1, "Sensor", 12500, 2},
                {2, "Cable USB", 3500, 3},
                {3, "Adaptador", 12500, 0},
            };
            std::cout << valor_total(semilla) << '\n';
        } else if (argc == 3) {
            const auto total = copiar(argv[1], argv[2]);
            std::cout << total << '\n';
        } else {
            std::cerr << "Uso: app [entrada.csv copia.csv]\n";
            return 2;
        }
    } catch (const std::exception& error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
```

```cpp include/inventario.hpp
#ifndef ALLDOC_CPP_INVENTARIO_HPP
#define ALLDOC_CPP_INVENTARIO_HPP

#include <cstdint>
#include <iosfwd>
#include <string>
#include <vector>

struct Producto {
    int id;
    std::string nombre;
    int precio_centavos;
    int unidades;

    bool operator==(const Producto&) const = default;
};

std::int64_t valor_total(const std::vector<Producto>& productos);
std::vector<Producto> leer_csv(std::istream& entrada);
void escribir_csv(std::ostream& salida, const std::vector<Producto>& productos);

#endif
```

```cpp src/inventario.cpp
#include "inventario.hpp"

#include <limits>
#include <stdexcept>
#include <unordered_set>

std::int64_t valor_total(const std::vector<Producto>& productos) {
    std::unordered_set<int> ids;
    std::int64_t total = 0;
    constexpr auto maximo = std::numeric_limits<std::int64_t>::max();

    for (const auto& producto : productos) {
        if (producto.id <= 0 || producto.nombre.empty()
            || producto.precio_centavos < 0 || producto.unidades < 0) {
            throw std::invalid_argument{"Producto inválido"};
        }
        if (!ids.insert(producto.id).second) {
            throw std::invalid_argument{"Identificador repetido"};
        }
        const std::int64_t precio = producto.precio_centavos;
        if (precio != 0 && producto.unidades > maximo / precio) {
            throw std::overflow_error{"Valor fuera de rango"};
        }
        const auto importe = precio * producto.unidades;
        if (importe > maximo - total) throw std::overflow_error{"Valor fuera de rango"};
        total += importe;
    }
    return total;
}
```

```cpp src/inventario_csv.cpp
#include "inventario.hpp"

#include <array>
#include <charconv>
#include <istream>
#include <ostream>
#include <stdexcept>
#include <string_view>
#include <system_error>
#include <utility>

namespace {
constexpr std::string_view cabecera = "id,nombre,precio_centavos,unidades";

bool leer_linea(std::istream& entrada, std::string& linea) {
    if (!std::getline(entrada, linea)) return false;
    if (!linea.empty() && linea.back() == '\r') linea.pop_back();
    return true;
}

bool separar(std::string_view linea, std::array<std::string_view, 4>& campos) {
    for (std::size_t i = 0; i < campos.size() - 1; ++i) {
        const auto coma = linea.find(',');
        if (coma == std::string_view::npos) return false;
        campos[i] = linea.substr(0, coma);
        linea.remove_prefix(coma + 1);
    }
    campos.back() = linea;
    return linea.find(',') == std::string_view::npos;
}

bool entero(std::string_view texto, int& valor) {
    if (texto.empty()) return false;
    const auto fin = texto.data() + texto.size();
    const auto [cursor, error] = std::from_chars(texto.data(), fin, valor);
    return error == std::errc{} && cursor == fin;
}

bool nombre_csv(std::string_view nombre) {
    return !nombre.empty() && nombre.find_first_of(",\"\r\n") == std::string_view::npos;
}
} // namespace

std::vector<Producto> leer_csv(std::istream& entrada) {
    std::string linea;
    if (!leer_linea(entrada, linea) || linea != cabecera) {
        throw std::invalid_argument{"Cabecera CSV inválida"};
    }

    std::vector<Producto> productos;
    for (std::size_t numero = 2; leer_linea(entrada, linea); ++numero) {
        std::array<std::string_view, 4> campos{};
        Producto producto{};
        if (!separar(linea, campos) || !nombre_csv(campos[1])
            || !entero(campos[0], producto.id) || !entero(campos[2], producto.precio_centavos)
            || !entero(campos[3], producto.unidades)) {
            throw std::invalid_argument{"Fila CSV inválida en línea " + std::to_string(numero)};
        }
        producto.nombre = campos[1];
        productos.push_back(std::move(producto));
    }
    if (entrada.bad() || !entrada.eof()) throw std::runtime_error{"No se pudo leer el CSV"};
    return productos;
}

void escribir_csv(std::ostream& salida, const std::vector<Producto>& productos) {
    salida << cabecera << '\n';
    for (const auto& producto : productos) {
        if (!nombre_csv(producto.nombre)) throw std::invalid_argument{"Nombre inválido para CSV"};
        salida << producto.id << ',' << producto.nombre << ',' << producto.precio_centavos
               << ',' << producto.unidades << '\n';
    }
    if (!salida) throw std::runtime_error{"No se pudo escribir la copia CSV"};
}
```

```cpp tests/inventario_test.cpp
#include "inventario.hpp"

#include <limits>
#include <sstream>
#include <stdexcept>
#include <string_view>

int main(int argc, char** argv) {
    if (argc != 2) return 2;
    const std::string_view caso{argv[1]};
    if (caso == "total") {
        const std::vector<Producto> semilla{
            {1, "Sensor", 12500, 2}, {2, "Cable USB", 3500, 3}, {3, "Adaptador", 12500, 0}
        };
        return valor_total(semilla) == 35500 ? 0 : 1;
    }
    if (caso == "vacio") return valor_total({}) == 0 ? 0 : 1;
    if (caso == "invalido") {
        try {
            (void)valor_total({{1, "Sensor", 12500, -1}});
        } catch (const std::invalid_argument&) {
            return 0;
        }
        return 1;
    }
    if (caso == "desbordamiento") {
        constexpr int grande = std::numeric_limits<int>::max();
        try {
            (void)valor_total({{1, "A", grande, grande}, {2, "B", grande, grande},
                               {3, "C", grande, grande}});
        } catch (const std::overflow_error&) {
            return 0;
        }
        return 1;
    }
    if (caso == "csv") {
        std::istringstream entrada{"id,nombre,precio_centavos,unidades\r\n2,Cable USB,3500,3\r\n"};
        const auto productos = leer_csv(entrada);
        if (productos != std::vector<Producto>{{2, "Cable USB", 3500, 3}}) return 1;
        std::ostringstream salida;
        escribir_csv(salida, productos);
        std::istringstream copia{salida.str()};
        return leer_csv(copia) == productos && valor_total(productos) == 10500 ? 0 : 1;
    }
    return 2;
}
```

```cmake CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(inventario LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(inventario STATIC src/inventario.cpp src/inventario_csv.cpp)
target_include_directories(inventario PUBLIC include)

add_executable(app src/main.cpp)
target_link_libraries(app PRIVATE inventario)

enable_testing()
add_executable(inventario_test tests/inventario_test.cpp)
target_link_libraries(inventario_test PRIVATE inventario)
add_test(NAME valor_total COMMAND inventario_test total)
add_test(NAME inventario_vacio COMMAND inventario_test vacio)
add_test(NAME producto_invalido COMMAND inventario_test invalido)
add_test(NAME valor_fuera_de_rango COMMAND inventario_test desbordamiento)
add_test(NAME ida_y_vuelta_csv COMMAND inventario_test csv)
```

```bash
cmake -S . -B build -DCMAKE_CXX_STANDARD=20 -DCMAKE_BUILD_TYPE=Release >/dev/null &&
    cmake --build build >/dev/null &&
    ctest --test-dir build --output-on-failure > pruebas.log &&
    ./build/app &&
    ./build/app datos/productos.csv copia.csv &&
    cmp datos/productos.csv copia.csv
```

## Fuentes

- [SDD de C++ y bibliografía](cpp-sdd.md)
- [WG21 N4860, funciones y referencias](https://isocpp.org/files/papers/N4860.pdf)
- [Borrador C++20 N4861, reglas de una llamada](https://timsong-cpp.github.io/cppwp/n4861/expr.call)
- [Borrador C++20 N4861, extracción de números](https://timsong-cpp.github.io/cppwp/n4861/istream.formatted.arithmetic)
- [Borrador C++20 N4861, duración de vida](https://timsong-cpp.github.io/cppwp/n4861/basic.life)
- [Borrador C++20 N4861, destrucción durante excepciones](https://timsong-cpp.github.io/cppwp/n4861/except.ctor)
- [Borrador C++20 N4861, regla de una definición](https://timsong-cpp.github.io/cppwp/n4861/basic.def.odr)
- [Borrador C++20 N4861, flujos y archivos](https://timsong-cpp.github.io/cppwp/n4861/input.output)
- [Borrador C++20 N4861, construcción y destrucción de clases](https://timsong-cpp.github.io/cppwp/n4861/class.cdtor)
- [Borrador C++20 N4861, funciones virtuales](https://timsong-cpp.github.io/cppwp/n4861/class.virtual)
- [Borrador C++20 N4861, sobrecarga de operadores](https://timsong-cpp.github.io/cppwp/n4861/over.oper)
- [Borrador C++20 N4861, conversiones con dynamic_cast](https://timsong-cpp.github.io/cppwp/n4861/expr.dynamic.cast)
- [Borrador C++20 N4861, argumentos explícitos de plantilla](https://timsong-cpp.github.io/cppwp/n4861/temp.arg.explicit)
- [Borrador C++20 N4861, algoritmos de ordenación](https://timsong-cpp.github.io/cppwp/n4861/alg.sorting)
- [Borrador C++20 N4861, búsquedas binarias](https://timsong-cpp.github.io/cppwp/n4861/alg.binary.search)
- [Borrador C++20 N4861, formato de texto](https://timsong-cpp.github.io/cppwp/n4861/format)
- [Borrador C++20 N4861, restricciones y Concepts](https://timsong-cpp.github.io/cppwp/n4861/temp.constr)
- [Borrador C++20 N4861, adaptadores de rangos](https://timsong-cpp.github.io/cppwp/n4861/range.adaptors)
- [Borrador C++20 N4861, corutinas](https://timsong-cpp.github.io/cppwp/n4861/dcl.fct.def.coroutine)
- [Clang, módulos de C++](https://clang.llvm.org/docs/StandardCPlusPlusModules.html)
- [GCC 15.2, módulos de C++](https://gcc.gnu.org/onlinedocs/gcc-15.2.0/gcc/C_002b_002b-Modules.html)
- [Borrador C++23 N4950, expected](https://timsong-cpp.github.io/cppwp/n4950/expected)
- [Borrador C++23 N4950, funciones print](https://timsong-cpp.github.io/cppwp/n4950/print.fun)
- [GCC 14, soporte de print](https://gcc.gnu.org/gcc-14/changes.html)
- [Borrador C++20 N4861, biblioteca de hilos](https://timsong-cpp.github.io/cppwp/n4861/thread)
- [Borrador C++20 N4861, modelo de memoria y carreras de datos](https://timsong-cpp.github.io/cppwp/n4861/intro.races)
- [Borrador C++20 N4861, enlace de lenguaje](https://timsong-cpp.github.io/cppwp/n4861/dcl.link)
- [Borrador C++20 N4861, almacenamiento de malloc](https://timsong-cpp.github.io/cppwp/n4861/c.malloc)
- [The Open Group, socketpair](https://pubs.opengroup.org/onlinepubs/9799919799/functions/socketpair.html)
- [Microsoft Learn, inicialización de Winsock](https://learn.microsoft.com/en-us/windows/win32/winsock/initializing-winsock)
- [CMake, find_package](https://cmake.org/cmake/help/latest/command/find_package.html)
- [CMake, registro de pruebas con add_test](https://cmake.org/cmake/help/latest/command/add_test.html)
- [Clang, AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html)
- [Clang, UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html)
- [CMake 3.20, bibliotecas](https://cmake.org/cmake/help/v3.20/command/add_library.html)
- [C++20, conversión numérica con from_chars](https://timsong-cpp.github.io/cppwp/n4861/charconv.from.chars)
