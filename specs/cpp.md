# C++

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

## Fuentes

- [SDD de C++ y bibliografía](cpp-sdd.md)
- [WG21 N4860, funciones y referencias](https://isocpp.org/files/papers/N4860.pdf)
