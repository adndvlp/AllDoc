# C

C17 es la edición de referencia de estas fichas. Cada receta indica cómo compilar su código y qué observar al ejecutarlo.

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

- El borrador público de C11 describe el paso de argumentos, la dirección y la indirección que usan estas recetas en C17. [WG14 N1570, §§ 6.5.2.2 y 6.5.3.2](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
- GCC documenta la selección explícita del modo C17. [Opciones del dialecto de C](https://gcc.gnu.org/onlinedocs/gcc/C-Dialect-Options.html)
