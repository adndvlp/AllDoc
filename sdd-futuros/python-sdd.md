# AllDoc — SDD de Python

**Estado:** propuesta para revisión, sin implementación de AllDoc. **Fecha:** 29 de noviembre de 2026. **Fuente editorial futura:** `specs/python.md`. **Identidad:** `python`.

Este SDD establece alcance, claves, dependencias, comportamiento de práctica y entregas verificables. Los ejemplos incluidos son originales y los resultados son criterios de aceptación salvo donde se registra una ejecución real. Las etiquetas **Fuente**, **Decisión** y **Pendiente** distinguen evidencia documental, diseño propuesto y verificación futura.

## 1. Punto de partida y alcance

### 1.1 Objetivo y versión

**Decisión.** Python será una referencia de consulta rápida y práctica, desde el primer script hasta proyectos modulares, programación orientada a objetos, protocolos del lenguaje, tipado, biblioteca estándar y aplicaciones de datos. No se exige saber otro lenguaje; basta manejar archivos y un navegador. Para prácticas locales se necesita una terminal, CPython y, cuando corresponda, un entorno virtual.

- **Lenguaje:** Python 3.14 como referencia editorial; CPython 3.14.x convencional como intérprete local. No se pretende enseñar cada implementación ni cada módulo de la biblioteca estándar. La versión menor queda fija, el parche exacto se registra en cada verificación.
- **Intérprete:** CPython traduce el código a bytecode y lo ejecuta; el bytecode, recuento de referencias y detalles del GIL no son garantías generales de Python. PyPy y MicroPython son implementaciones alternativas, no perfiles de práctica equivalentes. [R1, R2]
- **Navegador:** candidato Pyodide 314.0.8 (CPython 3.14, WebAssembly/Emscripten), publicado el 13-11-2026 según su changelog. Se prefiere compatibilidad con CPython y ecosistema científico frente a un motor que implemente un subconjunto. No se habilitará práctica sin acreditación. [R6–R10]
- **Herramientas:** `python`, REPL, `python -m`, `venv`, `pip`, PyPI, `pyproject.toml`, herramientas de análisis estático y testing. No se confunden con sintaxis del lenguaje. [R2, R5]
- **Compatibilidad:** ejemplos comunes compatibles con 3.10+ cuando sea posible, pero sin prometer soporte de versiones antiguas. Etiquetar mínimos específicos: f-strings (3.6), orden de inserción de `dict` garantizado (3.7), `/` en parámetros (3.8), `list[str]` y unión de diccionarios (3.9), `match` y `X | Y` en tipos (3.10), `ExceptionGroup`/`except*` y `TaskGroup` (3.11), parámetros de tipo y `type` (3.12), anotaciones diferidas y t-strings (3.14). Las compilaciones sin GIL se documentan aparte, no se presuponen en el runtime del navegador. [R1–R4]
- **Plataformas:** Windows (PowerShell), macOS y Linux para CPython local; Emscripten para navegador. No prometer equivalencia de rutas, permisos, terminal, procesos, sockets, zona horaria o extensiones binarias. Python 2 queda únicamente como nota de migración.

### 1.2 Inventario de fuentes adjuntas y destino

Se toma como columna vertebral la progresión de Delgado, Sánchez Alberca y la tercera edición de Think Python. Los materiales intermedios, científicos y de información amplían esa estructura. Los números de capítulos y páginas indicados corresponden a los índices de los propios materiales, no al visor PDF cuando difiere.

| ID / archivo adjunto | Edición, alcance consultado | Destino / uso editorial |
| --- | --- | --- |
| F01 `python-aprende-sergio-delgado-quintero.pdf` | Sergio Delgado Quintero, *Aprende Python*, 12-12-2022; caps. 1–9 | Base de fundamentos, tipos, control, estructuras, modularidad, texto, ciencia de datos y scraping; separar funciones, clases, excepciones e imports en grupos propios. |
| F02 `manual-de-python-aprende-con-alf.pdf` | Alfredo Sánchez Alberca, *Manual de Python*; edición no identificada; índice, caps. 1–19 | Consulta por operaciones: cadenas, listas, tuplas, diccionarios, funciones, programación funcional, archivos, clases, datetime, NumPy, pandas y matplotlib. Desglosar métodos buscables y actualizar APIs. |
| F03 `python-inventa-juegos.pdf` | Al Sweigart, 3.ª edición, traducción ES.0.1, 2008–2015 | Ejercicios de adivinación, bucles, cadenas, listas, depuración y juegos; crear retos propios, no trasladar el código del libro. Interfaces gráficas en aplicaciones, no en núcleo. |
| F04 `python-apuntes.pdf` | Manuel Vergara, 2023, temas 1–17 | Progresión de proyectos, `match`, pathlib, clases, decoradores, generadores, regex, colecciones, pruebas y entornos; aplicaciones Django, visión, voz y ML como ramas posteriores. No replicar apuntes personales sin comprobación. |
| F05 `python-introduccion-programacion-3.pdf` | Marzal, Gracia y García, UJI, 1.ª ed. 2014 | Algoritmos, expresiones, programas, control, secuencias, funciones y archivos; ejemplos de búsqueda, matrices como listas y recursión. Actualizar instalación y editor. |
| F06 `python-calculo-cientifico.pdf` | A. Garcimartín, 2022; Python básico, NumPy, matplotlib, tópicos adicionales | Arrays, operaciones vectorizadas, gráficos, SymPy; corregir caracterización de `set` del apartado de colecciones y precisar acceso de `dict`. |
| F07 `python-ejercicios-basicos.pdf` | Martínez Mimbrera y Díaz Jiménez, v1, 20-01-2026, U. Jaén | Familias de ejercicios de E/S, aritmética, control, funciones, secuencias y matrices. Construir pruebas de borde y retos nuevos. |
| F08 `python-inmersion.pdf` | Mark Pilgrim, traducción 2009, Python 3 temprano | Unicode/bytes, comprensiones, iteradores, regex, archivos, XML, JSON y empaquetado; conservar conceptos, no usar 2to3 ni procedimientos de 2009 como actuales. |
| F09 `python-intermedio.pdf` | Yasoob Ullah Khalid, traducción v0.1, 16-03-2021; §§3.1–3.26 | `*args`, `**kwargs`, generadores, funciones de orden superior, decoradores, mutabilidad, `__slots__`, colecciones, enumerados, introspección, caché, context managers y extensiones C. Distinguir corrutinas por generadores de `async def`. |
| F10 `python-manual-basico.pdf` | José Miguel Ruiz Torres, iniciación a Python 3; instalación 3.2.3 | Primer programa, variables, `print`, `input`, condicionales y `while`; reemplazar instaladores y recomendaciones obsoletas. |
| F11 `python-explorando-informacion.pdf` | Charles R. Severance, *Python para todos: Explorando la información con Python 3*, traducción 02-04-2020, caps. 1–16 | Texto, archivos, regex, red, servicios, JSON/XML, objetos, SQLite y visualización; introducir datasets locales antes de la red. |
| F12 `python-pensar-programador.pdf` | Downey, Elkner y Meyers, 1.ª ed. 2002, Python 2 | Algoritmos, resolución de problemas y descomposición; no tomar su sintaxis ni APIs como modernas. |
| F13 `think-python-en-espanol.pdf` | Allen B. Downey, 3.ª edición, traducción de midudev; caps. 1–19 | Progresión reciente de funciones, recursión, iteración, texto, estructuras, archivos, clases, herencia y pruebas; conservar énfasis en `doctest` y `unittest`. |
| F14 `python-para-todos.pdf` | Raúl González Duque; ejemplos de Python 2.5 | Orientación a objetos, funcional, sockets, hilos, serialización, bases de datos y pruebas; sustituir sintaxis Python 2, APIs antiguas y `distutils` por herramientas actuales. |
| F15 `fuentes-para-hacer-crawl-y-scrap.txt` | Cinco enlaces de tutoriales/cursos/libros | Se utilizó el enlace al tutorial oficial, fijando `/3.14/`. Los otros enlaces (OpenTechSchool, curso científico de mgaitan, Leanpub, Open Textbook Library) quedan como ampliación, no como fuentes verificadas en esta revisión. |

**Correcciones y huecos explícitos.** En F06, apartado «Colecciones», `set` aparece descrito como inmutable; en Python es mutable y `frozenset` es la variante inmutable. El diccionario permite acceso por clave, no por posición; sus valores pueden repetirse. En F12/F14 los ejemplos `print` como sentencia, `raw_input`, `xrange`, `unicode`, clases de estilo antiguo y división entera de Python 2 no se publicarán como Python 3. En F08/F09 deben revisarse referencias a migración, corrutinas y empaquetado. En F02, operaciones antiguas de pandas se contrastarán con la versión elegida (p. ej., no `DataFrame.append`). Las anotaciones no constituyen validación de tipos automática. Añadir a partir de R1–R5: tipos modernos, patrones, expresiones de asignación, errores agrupados, protocolo de iteración, `dataclass`, asincronía, herramientas actuales de distribución y seguridad de deserialización.

**Licencias.** Los adjuntos incluyen condiciones GPL, GFDL y distintas CC, varias con restricciones NC/SA. Se utilizan como referencias de conceptos e índices, no se reproducen ejercicios, explicaciones, figuras ni código de los libros. Toda adaptación literal futura exige revisar compatibilidad, atribución y licencia del material específico; no asumir que todos los adjuntos admiten redistribución comercial.

### 1.3 Bloques de publicación

| Bloque | Objetivo | Salida inicial |
| --- | --- | --- |
| A | Fundamentos, sintaxis, operadores, control, colecciones, funciones y errores | Fichas y ejemplos locales autocontenidos; puede publicarse sin motor. |
| B | Modularidad, objetos, protocolos, funcional y tipos | Fichas y proyectos pequeños locales; práctica integrada solo si se verifica. |
| C | Biblioteca estándar, archivos, datos, pruebas y tooling | Semilla común, proyectos reproducibles y procedimientos locales. |
| D | Concurrencia, red, scraping y aplicaciones científicas | Extensiones por familia, carga selectiva de paquetes; casos de servidor/native locales. |
| E | Aplicaciones y proyectos avanzados | Puentes a áreas de herramientas; sin duplicar fichas. |

## 2. Temario y dependencias

### 2.1 Árbol canónico

Cada fila es un grupo, en orden pedagógico, con título visible y clave. La lista ordenada dentro de cada fila constituye sus fichas hijas, con título visible y clave entre paréntesis. Todas empiezan con **Definición (`definicion`)**: concepto, propósito, mapa de variantes y prerrequisitos; la clave de grupo no es una ficha adicional. Los IDs `G01`… son solo referencias del plan, nunca rutas ni títulos visibles. Las variantes se explican en su ficha común; donde varios métodos comparten una ficha se indexan sus nombres exactos en Búsqueda. El inventario de cada fila es normativo para el primer cierre de ese grupo; ampliaciones posteriores no cambian claves existentes.

| Grupo / clave | Fichas en orden (tras Definición) | Prerrequisitos | Bloque / fuentes |
| --- | --- | --- | --- |
| G01 Introducción a Python (`introduccion`) | Qué es Python (`que-es-python`); CPython e implementaciones (`implementaciones`); Instalación y versión (`instalacion`); REPL (`repl`); Scripts `.py` (`scripts`); Primer programa (`hola-mundo`); PEP 8 y legibilidad (`estilo`) | Ninguno | A / F01 F02 F05 F10 F13 R2 |
| G02 Sintaxis y variables (`sintaxis-variables`) | Identificadores y palabras reservadas (`identificadores`); Indentación y bloques (`indentacion`); Comentarios (`comentarios`); Expresiones y sentencias (`expresiones-sentencias`); Asignación `=` (`asignacion`); Asignación múltiple (`asignacion-multiple`); Asignación aumentada (`asignacion-aumentada`); Constantes por convención (`constantes`); `del` (`del`); Expresión `:=` (`walrus`) | G01 | A / F01 F04 F05 F11 F13 R1 |
| G03 Tipos y objetos (`tipos-objetos`) | Tipado dinámico (`tipado-dinamico`); `int` (`int`); `float` (`float`); `complex` (`complex`); `bool` (`bool`); `None` (`none`); `type()` (`type`); `isinstance()` (`isinstance`); Conversión de tipos (`conversion`); Identidad y referencias (`identidad`); Mutabilidad e inmutabilidad (`mutabilidad`); Hashabilidad (`hashabilidad`); `id()` (`id`); `repr()` y `str()` (`repr-str`) | G02 | A / F01 F02 F06 F09 F13 R1 R3 |
| G04 Operadores (`operadores`) | Aritméticos (`aritmeticos`); División `/`, `//` y `%` (`division-modulo`); Potencia `**` (`potencia`); Comparación y encadenamiento (`comparacion`); `and`, `or`, `not` (`logicos`); Truthiness (`truthiness`); `is` / `is not` (`identidad`); `in` / `not in` (`pertenencia`); Operadores de bits (`bits`); Precedencia (`precedencia`); Expresión condicional (`ternario`) | G03 | A / F01 F02 F05 F06 F09 R1 |
| G05 Cadenas (`cadenas`) | `str` y literales (`str`); Escapes, raw y multilínea (`literales`); Índices y slicing (`slicing`); Concatenación y repetición (`concatenacion`); `len()` (referencia a G13); `find()` / `index()` (`find-index`); `count()` (`count`); `startswith()` / `endswith()` (`startswith-endswith`); `replace()` (`replace`); `strip()` / `lstrip()` / `rstrip()` (`strip`); `split()` / `rsplit()` (`split`); `join()` (`join`); `upper()` / `lower()` / `casefold()` (`mayusculas-minusculas`); `isalpha()` / `isdigit()` / `isspace()` (`validacion`); `f-string` (`f-string`); `format()` y formato `%` (`format`); Mini lenguaje de formato (`especificadores`); `ord()` / `chr()` (`ord-chr`); Unicode y normalización (`unicode`); t-strings (`t-string`) | G03 G04 | A / F01 F02 F08 F11 F13 R1 R3 R4 |
| G06 Entrada y salida (`entrada-salida`) | `print()` (`print`); `sep` y `end` (`sep-end`); `input()` (`input`); Conversión de entrada (`conversion-entrada`); stdin, stdout, stderr (`streams`); Salida formateada (`salida-formateada`) | G03 G05 | A / F02 F03 F07 F10 R2 R3 |
| G07 Condicionales (`condicionales`) | `if` (`if`); `elif` (`elif`); `else` (`else`); Condiciones anidadas (`anidados`); `match` / `case` (`match`); Patrones de secuencia y mapeo (`patrones`); Capturas, guardas y `_` (`guardas`); `pass` (`pass`) | G04 G06; patrones de colección se amplían tras G09–G12 | A / F01 F04 F05 F13 R1 |
| G08 Bucles (`bucles`) | `while` (`while`); `for` (`for`); `range()` (`range`); `break` (`break`); `continue` (`continue`); `else` de bucle (`else`); Bucles anidados (`anidados`); `enumerate()` (`enumerate`); Búsqueda y acumuladores (`acumuladores`) | G04 G07 | A / F01 F02 F03 F05 F09 F13 R1 |
| G09 Listas (`listas`) | Creación `list()` (`list`); Índices y slicing (`slicing`); `append()` (`append`); `extend()` (`extend`); `insert()` (`insert`); `remove()` (`remove`); `pop()` (`pop`); `clear()` (`clear`); `index()` / `count()` (`index-count`); `sort()` (`sort`); `reverse()` (`reverse`); `copy()` y slicing de copia (`copy`); Asignación a slices (`asignacion-slice`); Listas anidadas y matrices (`matrices`) | G03 G05 G08 | A / F01 F02 F04 F05 F07 F13 R3 |
| G10 Tuplas (`tuplas`) | `tuple()` y tupla unitaria (`tuple`); Índices y slicing (`slicing`); `count()` / `index()` (`count-index`); Packing/unpacking y `*` (`unpacking`); Inmutabilidad superficial (`inmutabilidad`); Retornos múltiples (referencia a G15 `return`) | G09 | A / F01 F02 F06 F13 R1 R3 |
| G11 Diccionarios (`diccionarios`) | `dict()` (`dict`); Acceso por clave (`acceso`); `get()` (`get`); `keys()` (`keys`); `values()` (`values`); `items()` (`items`); `update()` (`update`); `setdefault()` (`setdefault`); `pop()` / `popitem()` (`pop-popitem`); `clear()` / `del` (`eliminar`); `copy()` (`copy`); `fromkeys()` (`fromkeys`); Unión `\|` / `\|=` (`union`); Orden y claves hashables (`orden-claves`); Diccionarios anidados (`anidados`) | G09 G10 | A / F01 F02 F11 F13 R3 |
| G12 Conjuntos (`conjuntos`) | `set()` (`set`); `frozenset()` (`frozenset`); `add()` / `update()` (`add-update`); `remove()` / `discard()` (`remove-discard`); `pop()` / `clear()` (`pop-clear`); Unión (`union`); Intersección (`interseccion`); Diferencia (`diferencia`); Diferencia simétrica (`diferencia-simetrica`); Subconjuntos y disjuntos (`relaciones`); Eliminar duplicados (`deduplicar`) | G09 G11 | A / F01 F04 F09 R3 |
| G13 Funciones incorporadas (`builtins`) | `len()` (`len`, incluye ejemplo de cadenas); `sum()` (`sum`); `min()` / `max()` (`min-max`); `sorted()` (`sorted`); `reversed()` (`reversed`); `any()` / `all()` (`any-all`); `zip()` (`zip`); `abs()` / `round()` (`abs-round`); `divmod()` (`divmod`); `bin()` / `oct()` / `hex()` (`bases`); `help()` / `dir()` (`help-dir`); `enumerate()` (referencia a G08) | G08–G12 | A / F01 F02 F04 F05 R3 |
| G14 Comprensiones (`comprensiones`) | List comprehension (`list-comprehension`); Dict comprehension (`dict-comprehension`); Set comprehension (`set-comprehension`); Filtros y condiciones (`filtros`); Comprensiones anidadas (`anidadas`) | G07–G12 | A / F02 F04 F08 F09 R1 |
| G15 Funciones (`funciones`) | `def` y llamada (`def`); `return` (`return`); Parámetros y argumentos (`parametros-argumentos`); Posicionales y nombrados (`posicionales-nombrados`); Valores por defecto (`default`); Solo posicional `/` y solo keyword `*` (`restricciones`); `*args` (`args`); `**kwargs` (`kwargs`); Desempaquetar argumentos (`unpacking`); Ámbito LEGB (`ambito`); `global` (`global`); `nonlocal` (`nonlocal`); Funciones como objetos (`funciones-objetos`); Docstrings (`docstrings`); Recursión (`recursion`) | G02 G08–G11 | A / F01 F02 F09 F13 R1 R2 |
| G16 Errores y excepciones (`excepciones`) | `SyntaxError` / `IndentationError` (`sintaxis`); Leer traceback (`traceback`); `NameError` / `UnboundLocalError` (`name-error`); `TypeError` / `ValueError` (`type-value-error`); `IndexError` / `KeyError` (`index-key-error`); `try` / `except` (`try-except`); `else` / `finally` (`else-finally`); `raise` (`raise`); Encadenamiento `from` (`encadenamiento`); Excepciones propias (`personalizadas`, ejemplo de clase tras G19); `ExceptionGroup` / `except*` (`exception-group`); `assert` (`assert`) | G15 | A / F01 F02 F09 F11 R1 R2 |
| G17 Módulos y paquetes (`modulos-paquetes`) | `import` (`import`); `from ... import` (`from-import`); Alias `as` (`alias`); `__name__` y `__main__` (`main`); Archivos y módulos propios (`modulos-propios`); `__init__.py` (`init`); Imports relativos y absolutos (`imports-relativos`); `sys.path` (`sys-path`); Caché `sys.modules` (`sys-modules`); Imports circulares (`circulares`); `python -m` (`python-m`) | G15 G16 | B / F01 F02 F08 F14 R1 R2 |
| G18 Copias y protocolos de iteración (`iteracion`) | Alias vs copia (`alias-copia`); `copy.copy()` (`shallow-copy`); `copy.deepcopy()` (`deepcopy`); Iterable e iterador (`iterable-iterador`); `iter()` (`iter`); `next()` / `StopIteration` (`next`); `yield` (`yield`); Generadores y agotamiento (`generadores`); Generator expression (`generator-expression`); `yield from` (`yield-from`) | G09–G16 G17 | B / F08 F09 F13 R1 R3 |
| G19 Clases y objetos (`clases`) | `class` (`class`); Instancia y `self` (`self`); `__init__` (`init`); `__new__` (`new`); Atributos de instancia (`atributos-instancia`); Atributos de clase (`atributos-clase`); Métodos de instancia (`metodos`); `@classmethod` (`classmethod`); `@staticmethod` (`staticmethod`); `@property` y setter (`property`); Convenciones `_` y name mangling (`encapsulacion`); `getattr()` / `setattr()` / `hasattr()` (`atributos-dinamicos`); `__slots__` (`slots`); `dataclass` y `field` (`dataclass`); `Enum` (`enum`) | G15 G17 | B / F01 F02 F04 F09 F13 F14 R1 R3 |
| G20 Herencia y composición (`herencia`) | Herencia simple (`herencia-simple`); `super()` (`super`); Sobrescritura (`override`); Herencia múltiple y MRO (`mro`); Polimorfismo y duck typing (`polimorfismo`); Composición (`composicion`); `abc.ABC` / `abstractmethod` (`abstractas`); `isinstance()` / `issubclass()` (`comprobaciones`) | G19 | B / F02 F04 F13 F14 R1 R3 |
| G21 Modelo de datos (`modelo-datos`) | `__str__` / `__repr__` (`str-repr`); `__eq__` y comparaciones (`comparaciones`); `__hash__` (`hash`); `__len__` / `__bool__` (`len-bool`); `__getitem__` / `__setitem__` (`getitem-setitem`); `__contains__` (`contains`); `__iter__` / `__next__` (`iter-next`); `__call__` (`call`); Sobrecarga de operadores (`operadores`); Descriptores (`descriptores`); Metaclases (`metaclases`) | G18–G20 | B / F08 F09 F14 R1 |
| G22 Programación funcional (`funcional`) | `lambda` (`lambda`); Orden superior (`orden-superior`); Closures (`closures`); Decoradores (`decoradores`); `functools.wraps()` (`wraps`); `map()` (`map`); `filter()` (`filter`); `functools.reduce()` (`reduce`); `partial()` (`partial`); `cache()` / `lru_cache()` (`cache`); `singledispatch()` (`singledispatch`) | G15 G17 G18 | B / F02 F09 F14 R3 |
| G23 Gestores de contexto (`context-managers`) | `with` (`with`); `__enter__` / `__exit__` (`enter-exit`); `contextlib.contextmanager` (`contextmanager`); `ExitStack` (`exitstack`); Liberación de recursos (`recursos`) | G16 G18 G21 | B / F09 R1 R3 |
| G24 Tipado y anotaciones (`tipado`) | Anotaciones de variables y funciones (`anotaciones`); Genéricos de colecciones (`colecciones`); Uniones y `None` (`uniones`); `Any` / `object` (`any-object`); Alias `type` (`type-alias`); `TypeVar` y parámetros de tipo (`genericos`); `Callable` (`callable`); `Literal` (`literal`); `TypedDict` (`typeddict`); `Protocol` (`protocol`); `Self` (`self`); Anotaciones diferidas en 3.14 (`diferidas`); Comprobación estática vs runtime (`type-checking`) | G15 G19 G20 | B / R3 R4 (ampliación) |
| G25 Bytes y archivos (`archivos`) | `bytes` (`bytes`); `bytearray` / `memoryview` (`bytearray-memoryview`); `encode()` / `decode()` (`encode-decode`); `open()` y modos (`open`); `with open` (`with-open`); `read()` / `readline()` / `readlines()` (`read`); `write()` / `writelines()` (`write`); `seek()` / `tell()` (`seek-tell`); Texto UTF-8 y binario (`texto-binario`); `pathlib.Path` (`pathlib`); Directorios y glob (`directorios`); `os` y `shutil` (`os-shutil`); `tempfile` (`tempfile`); `io.StringIO` / `BytesIO` (`io`) | G17 G23 | C / F01 F02 F04 F08 F11 R3 |
| G26 Expresiones regulares (`regex`) | Patrones raw (`patrones`); Clases, cuantificadores y anclas (`sintaxis`); `re.search()` (`search`); `re.match()` (`match`); `re.fullmatch()` (`fullmatch`); `re.findall()` (`findall`); `re.finditer()` (`finditer`); Grupos y capturas (`grupos`); `re.sub()` (`sub`); `re.split()` (`split`); `re.compile()` y flags (`compile`) | G05 G17 G18 | C / F04 F08 F11 F13 R3 |
| G27 Matemáticas y números (`matematicas`) | `math` (`math`); `math.isclose()` (`isclose`); `decimal.Decimal` (`decimal`); `fractions.Fraction` (`fractions`); `statistics` (`statistics`); `random.Random` y semilla (`random`); `choice()` / `shuffle()` / `randint()` (`random-operaciones`); `secrets` (`secrets`) | G03 G04 G17 | C / F03 F05 F06 F07 R3 |
| G28 Fechas y tiempos (`fechas-tiempos`) | `date` (`date`); `time` (`time`); `datetime` (`datetime`); `timedelta` (`timedelta`); `strftime()` / `strptime()` (`formatos`); ISO 8601 (`iso8601`); `timezone` y `zoneinfo` (`zonas`); `time.monotonic()` / `perf_counter()` (`medir-tiempo`) | G17 G19 | C / F02 F04 R3 |
| G29 Colecciones e iteradores especializados (`colecciones-stdlib`) | `Counter` (`counter`); `defaultdict` (`defaultdict`); `deque` (`deque`); `namedtuple` (`namedtuple`); `ChainMap` (`chainmap`); `OrderedDict` (`ordereddict`); `itertools.chain` (`chain`); `islice` (`islice`); `product` (`product`); `combinations` / `permutations` (`combinatoria`); `groupby` (`groupby`); `heapq` (`heapq`); `bisect` (`bisect`); `array.array` (`array`) | G17 G18 G19 | C / F09 F08 R3 |
| G30 Formatos y serialización (`formatos-datos`) | `csv.reader()` / `writer()` (`csv`); `DictReader` / `DictWriter` (`csv-dict`); `json.loads()` / `dumps()` (`json-cadenas`); `json.load()` / `dump()` (`json-archivos`); `xml.etree.ElementTree` (`xml`); `tomllib` (`toml`); `pickle` solo datos confiables (`pickle`); `zipfile` / `gzip` (`compresion`); `hashlib` (`hashlib`) | G25 G26 | C / F04 F08 F11 F14 R3 |
| G31 SQLite desde Python (`sqlite3`) | `connect()` (`connect`); `execute()` y parámetros (`execute`); `executemany()` (`executemany`); `fetchone()` / `fetchall()` (`fetch`); Cursor y `row_factory` (`cursor`); Transacciones `commit()` / `rollback()` (`transacciones`); `close()` y contexto (`close`); Base en memoria y archivo (`memoria-archivo`); Integración con SQL de AllDoc (`integracion-sql`) | G16 G23 G25 G30; SQL básico para consultas | C / F11 F13 F14 R3 |
| G32 Depuración y pruebas (`pruebas`) | Errores de lógica (`errores-logica`); `breakpoint()` / `pdb` (`pdb`); `logging` (`logging`); `unittest.TestCase` (`unittest`); `assertEqual()` / `assertRaises()` (`assertions`); Fixtures y mocks (`fixtures-mocks`); `doctest` (`doctest`); `pytest` (`pytest`); Parametrización (`parametrizacion`); TDD y regresiones (`tdd`) | G15 G16 G17 G19 | C / F03 F04 F09 F13 F14 R3 |
| G33 Entornos y distribución (`proyectos-paquetes`) | `venv` (`venv`); `python -m pip` (`pip`); PyPI y wheels (`pypi-wheels`); Dependencias fijadas (`dependencias`); `pyproject.toml` (`pyproject`); Layout `src` y tests (`estructura`); Build de wheel/sdist (`build`); Instalación editable (`editable`); CLI y `argparse` (`argparse`); `sys.argv` (`argv`); Linters y formateadores (`lint-format`); mypy/Pyright (`type-checkers`); Extensiones C (`extensiones-c`) | G17 G24 G32 | C / F04 F08 F09 F14 R5 |
| G34 Concurrencia y asincronía (`concurrencia`) | Procesos, hilos y tareas (`modelos`); GIL y free-threading (`gil`); `threading.Thread` (`thread`); `Lock` y `Queue` (`sincronizacion`); `multiprocessing` (`multiprocessing`); `concurrent.futures` (`futures`); `async def` / `await` (`async-await`); `asyncio.run()` (`asyncio-run`); `create_task()` / `gather()` (`tareas`); `TaskGroup` (`taskgroup`); Cancelación y timeouts (`cancelacion`); `async for` / `async with` (`async-protocols`) | G16 G18 G23 G32 | D / F09 F14 R3 R4 |
| G35 Redes y servicios (`redes`) | HTTP y JSON (`http`); `urllib.request` (`urllib`); `requests` (`requests`); Timeouts y errores HTTP (`errores-http`); APIs y paginación (`apis`); `socket` (`socket`); Variables de entorno y secretos (`secretos`) | G25 G30 G33 | D / F01 F11 F14 |
| G36 Scraping (`scraping`) | HTML y extracción (`html`); `html.parser` (`html-parser`); Beautiful Soup (`beautifulsoup`); Selectores CSS (`selectores`); Paginación y límites (`paginacion`); `robots.txt` y autorización (`robots`); Selenium y contenido dinámico (`selenium`); Exportación reproducible (`exportacion`) | G26 G30 G35 | D / F01 F04 F11 |
| G37 NumPy (`numpy`) | `ndarray`, `shape`, `dtype` (`ndarray`); `array()` / `arange()` / `linspace()` (`creacion`); Indexación y slicing (`slicing`); Máscaras (`mascaras`); `reshape()` / transposición (`reshape`); Vistas y copias (`vistas-copias`); Broadcasting (`broadcasting`); Ufuncs y vectorización (`ufuncs`); Reducción por `axis` (`axis`); `@` y `linalg` (`linalg`); `default_rng()` (`random`) | G09 G17 G27 G33 | D / F01 F02 F06 |
| G38 pandas (`pandas`) | `Series` (`series`); `DataFrame` (`dataframe`); `read_csv()` (`read-csv`); Índices y columnas (`indices`); `loc` (`loc`); `iloc` (`iloc`); Filtrado (`filtrado`); Tipos y conversión (`dtypes`); Nulos y `isna()` (`nulos`); `fillna()` / `dropna()` (`fillna-dropna`); Duplicados (`duplicados`); Ordenar (`sort-values`); `groupby()` / `agg()` (`groupby`); `merge()` (`merge`); `concat()` (`concat`); `pivot_table()` / `melt()` (`pivot-melt`); Fechas (`fechas`); `to_csv()` (`to-csv`); Copy-on-Write y asignación (`copy-on-write`) | G25 G30 G37 | D / F01 F02 |
| G39 Visualización y cálculo científico (`visualizacion-cientifica`) | Matplotlib Figure/Axes (`figure-axes`); `plot()` (`plot`); `scatter()` (`scatter`); `bar()` (`bar`); `hist()` (`hist`); Etiquetas y leyendas (`etiquetas`); Subplots (`subplots`); `savefig()` (`savefig`); Jupyter notebooks (`jupyter`); SciPy: integración y optimización (`scipy`); SymPy: cálculo simbólico (`sympy`) | G27 G37 G38 (para tablas) | D / F01 F02 F06 F11 |
| G40 Aplicaciones y proyectos (`aplicaciones`) | Analizador de texto (`analizador-texto`); Juego de consola (`juego-consola`); CLI de inventario (`cli-inventario`); Juegos con pygame (`pygame`); Interfaces tkinter (`tkinter`); Aplicación web Django (`django`); Introducción a ML (`machine-learning`); Visión y voz (`vision-voz`) | A–D según proyecto | E / F03 F04 F07 F11 F13 |

**Reglas de identidad.** G13 `len` se reserva como ficha de función general; G05 `len` se representa por enlace a G13 con ancla de ejemplo de cadena, no como una segunda ficha independiente. `enumerate` de G13 enlaza a G08; el retorno múltiple de G10 enlaza al concepto G15 `return`. Los tres enlaces son referencias del árbol, no claves nuevas publicables. El mismo método en tipos distintos (p. ej. `list.pop` y `dict.pop`) sí tiene semántica distinta y claves bajo su grupo. Definir relaciones y enlaces hacia SQL, Git, testing, Jupyter y librerías de datos antes de crear contenido duplicado. Si ya existe una identidad canónica en otra área de AllDoc, reutilizarla mediante el catálogo y verificar aliases/rutas existentes en punto 1.

### 2.2 Ejercicios integradores

| Cierre | Reto original | Requisitos | Resultado verificable |
| --- | --- | --- | --- |
| A | Analizar una lista de compras con funciones, condicionales y diccionarios; rechazar cantidades negativas | CPython, entradas embebidas; sin archivos | Total 6800 centavos para dos libretas de 2500 y un lápiz de 1800; `ValueError` con -1. |
| B | Modelar productos y pedidos con `dataclass`, propiedades y un iterador de líneas; agregar anotaciones | G17–G24; proyecto `inventario` de §4 | Total idéntico a A; dos instancias no comparten lista mutable; iterador se agota. |
| C | Leer semilla de catálogo y movimientos, validar filas, resumir ingresos y guardar JSON; probar con `unittest` | Datos de §4, UTF-8, stdlib | Total neto 9300 centavos; 1 fila inválida, 1 duplicada, sin cambios en archivos originales. |
| D | Unir datos con pandas, calcular agregaciones, generar gráfico y contrastar con SQLite | Semilla y paquetes fijados; opción local | Totales por categoría iguales al cálculo stdlib, gráfico con dos barras, sin depender del orden no garantizado. |
| E | CLI reutilizable con subcomando `resumen` y salida JSON; extensión opcional de interfaz web | Proyecto modular, terminal local; servidor para Django | `python -m inventario` o entry point muestra mismo resumen; tests de entradas válidas e inválidas. |

No se exige construir una aplicación externa para aprender las fichas del núcleo. Cada proyecto avanza desde una versión mínima funcional a otra con nuevos conceptos; los ejemplos de juegos usan datos y semillas fijadas o entradas precargadas.

## 3. Contrato editorial y navegación

**Decisión.** `specs/python.md` es la fuente versionada, `##` grupo, `###` ficha, `####` ejemplo. Usar Markdown plano y bloques `python`/`bash`/`text`/`toml`/`json` con propósito. La primera ficha de cada grupo es `### Definición`. Cada ficha contiene **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** cuando proceda. Las variantes conservan la API en inglés, y explicaciones en español. No copiar fragmentos del REPL con `>>>` en código ejecutable. En proyectos distinguir archivos y directorio de trabajo. Incluir mínimo de Python, paquetes y entradas; resultado esperado es salida literal o predicado comprobable, con estado de evidencia separado.

**Muestra editorial propuesta** (el parser real se verifica en punto 1; la sintaxis exacta de metadatos se adapta sin perder claves ni semántica):

````markdown
## Listas

### Definición

**Clave:** definicion

**Definición:** Una lista es una secuencia mutable de objetos. Conserva el orden y admite valores repetidos.

**Búsqueda:** list, lista, secuencia, colección mutable, []

**Para recordar:** Los índices comienzan en cero.

#### Crear una lista

**Objetivo:** Mostrar el primer valor de una lista.

**Requisitos:** Python 3.14; sin paquetes ni archivos.

```python
colores = ["azul", "verde"]
print(colores[0])
```

**Resultado esperado:**

```text
azul
```

### append()

**Clave:** append

**Definición:** `list.append(x)` añade un elemento al final de la lista existente.

**Búsqueda:** append, list.append, agregar elemento, añadir al final, None, mutación

**Para recordar:** Modifica la lista y retorna `None`.

**Nota:** No sustituye a `extend()`, que incorpora los elementos de un iterable.

#### Añadir un elemento

**Objetivo:** Observar la mutación y el valor retornado.

**Requisitos:** Python 3.14; sin paquetes ni archivos.

```python
colores = ["azul", "verde"]
resultado = colores.append("rojo")
print(colores)
print(resultado)
```

**Resultado esperado:**

```text
['azul', 'verde', 'rojo']
None
```
````

La clave de grupo `listas` se deriva o registra según el catálogo existente; nunca según un slug variable de una traducción. Fuente semántica R3 (tipos incorporados). Incluir errores intencionales como ejemplo de ficha `excepciones/index-key-error`: `print([10][1])`, resultado referencia `IndexError: list index out of range` y línea 1; corregir con índice `0` o validar rango. No inventar un traceback: el runner muestra el real y la prueba compara clase y posición cuando sea posible. Evitar `assert` como validación de entradas en programas productivos (`-O` puede omitirlo).

### 3.1 Rutas, claves y búsqueda

- Raíz `/apuntes/lenguajes/python/`; ficha `/apuntes/lenguajes/python/listas/append/`; definición `/apuntes/lenguajes/python/listas/definicion/`. La raíz abre una vista de índice o redirige a introducción/definición según la convención vigente. Grupo sin ficha redirige a su Definición si el router lo permite; no generar doble página. Anchors de ejemplos estables, p. ej. `#anadir-un-elemento`.
- Identidad lógica propuesta `python/listas/append`; ejemplos `python/listas/append/anadir-un-elemento`. Mantener IDs al cambiar títulos. Favoritos, recientes y búsqueda resuelven el mismo ID, incluso desde aliases de otras áreas. Los grupos empiezan contraídos salvo el que contiene la ficha directa/activa; Back/Forward restaura selección. La expansión de usuario se conserva conforme al menú existente.
- Indexar sintaxis literal (`**kwargs`, `:=`, `//`, `__init__`, `df.loc`, `except*`), términos españoles/ingleses, tildes normalizadas y diagnósticos (`ModuleNotFoundError`, `KeyError`). No eliminar puntuación significativa; `is` no debe confundirse con cualquier palabra que lo contenga. Priorizar coincidencia exacta de API y luego equivalentes. Ficha destino de `list.append` no es `str.join`.
- Cada ejemplo conserva metadatos lógicos `exampleId`, `minPython`, `environment`, `requirements`, `entrypoint`, `files`, `stdin`, `datasetId`, `expected`, `verificationStatus`, `engineVersion`. La representación física se ajustará al contrato de práctica existente; no introducir un parser paralelo. Si una ficha contiene variantes locales y candidatas, el CTA se asigna por ejemplo, nunca por grupo completo.
- Resultados: conjuntos se imprimen ordenados cuando se requiere comparación literal; no fijar `id()`, hashes o tiempo real. Usar `random.Random(semilla)` y verificar propiedades estables si la secuencia puede variar; fechas explícitas y UTC; `math.isclose()` para flotantes; datos y encoding declarados. Las tablas de pandas se validan por filas, columnas y valores, no por espacios de `repr`. La salida de errores se muestra tal como sale del runtime, sin traducción ficticia.

**Pendiente:** no se dispone de `guia-apuntes-herramientas.md`, `sql-sdd.md`, `rust-sdd.md`, `practice-sdd.md`, `practice-runtime-deployment.md` ni del repositorio. Estas rutas y metadatos son un contrato lógico propuesto, no una constatación de los nombres internos actuales.

## 4. Datos, archivos y proyectos

### 4.1 Estrategia de datos

**Decisión.** Modelo híbrido: ejemplos de sintaxis autocontenidos (variables, funciones, colecciones, clases); una semilla versionada para archivos, regex, bases de datos y ciencia de datos. Evitar obligar a cargar la semilla para `print(2 + 2)`. Datos de práctica inventados, sin información personal, credenciales ni dependencias de Internet.

Semilla propuesta `python-inventario-v1`, con archivos UTF-8 sin BOM, saltos LF, encabezados CSV, fechas ISO y precios enteros en centavos. Rutas relativas dentro de un directorio de proyecto; en navegador se materializan en un filesystem virtual, no en el disco del lector. Las siguientes tablas son el contenido completo de los CSV (separados por coma en los archivos reales).

`data/productos.csv`

```csv
id,nombre,categoria,precio_centavos,stock
P01,Libreta,papelería,2500,12
P02,Lápiz,papelería,1800,0
P03,Taza,hogar,3200,5
P04,Termo,hogar,4500,2
P05,Regla,papelería,1000,3
```

`data/movimientos.csv`

```csv
id,producto_id,fecha,tipo,cantidad
M01,P01,2026-01-10,venta,2
M02,P02,2026-01-10,venta,1
M03,P03,2026-01-11,venta,2
M04,P03,2026-01-12,devolucion,1
M05,P01,2026-01-13,devolucion,1
M06,P02,2026-01-13,venta,1
M06,P02,2026-01-13,venta,1
M07,P04,2026-01-14,venta,
```

- Productos: ID único no vacío (`str`), nombre/categoría (`str` Unicode), precio no negativo (`int`), stock no negativo (`int`, fotografía independiente, no derivarlo de estos movimientos históricos).
- Movimientos: ID único lógico, FK `producto_id`, fecha (`date`), tipo (`venta`/`devolucion`), cantidad entero positivo; vacío se considera inválido, no cero. Duplicado idéntico se conserva en fuente cruda y se contabiliza una sola vez; duplicado conflictivo se rechaza como error de validación. La relación es producto 1:N movimientos.
- Casos límite: stock cero P02; dos productos sin movimientos válidos P04/P05; caracteres acentuados; devolución; cantidad ausente; repetición de ID; preparar fixtures adicionales para ID desconocido, precio negativo, cantidad 0, fecha inválida y archivo inexistente. No alterar la semilla para simular errores.
- `data/catalogo.json`: lista de los cinco productos con los cinco campos y tipos anteriores, generada de forma determinista desde el CSV. `data/registro.txt`: dos líneas `INFO M01 venta P01` y `WARN M07 cantidad ausente` (LF final). `data/catalogo.html`: HTML estático local con `<ul id="catalogo"><li data-id="P01">Libreta</li><li data-id="P02">Lápiz</li></ul>`. `data/catalogo.xml`: `<catalogo><producto id="P01">Libreta</producto><producto id="P02">Lápiz</producto></catalogo>`. `data/respuesta.json`: `{"items":[{"id":"P01"},{"id":"P02"}],"next":null}` para simular respuesta de API sin servidor. `output/` empieza vacío.
- `data/inventario.sqlite`: derivado de los CSV válidos con script de semilla, no una base manual opaca. Esquema propuesto: `productos(id TEXT PRIMARY KEY NOT NULL, nombre TEXT NOT NULL, categoria TEXT NOT NULL, precio_centavos INTEGER NOT NULL CHECK(precio_centavos >= 0), stock INTEGER NOT NULL CHECK(stock >= 0))`; `movimientos(id TEXT PRIMARY KEY NOT NULL, producto_id TEXT NOT NULL REFERENCES productos(id), fecha TEXT NOT NULL, tipo TEXT NOT NULL CHECK(tipo IN ('venta','devolucion')), cantidad INTEGER NOT NULL CHECK(cantidad > 0))`. Activar `PRAGMA foreign_keys=ON` por conexión antes de transacciones. Validar fecha y deduplicar con Python antes de insertar; transacciones explícitas y parámetros `?`, nunca interpolación de valores.

Operaciones verificables: contar 5 productos y 8 filas crudas; validar 6 movimientos, detectar 1 inválido y 1 duplicado; cruzar por ID, contar 2 categorías, hallar productos sin movimiento válido (P04/P05), stock cero (P02); ingresos netos en centavos por categoría y total, separar ventas/devoluciones. Fórmula `precio_centavos * cantidad * (1 si venta, -1 si devolución)`; resultado papelería 6100, hogar 3200, total **9300**. Total de ventas 15000, devoluciones 5700. La base se contrasta con las agregaciones en Python y pandas. El resultado de los ejercicios C y D debe coincidir con esta semilla.

### 4.2 Estado y reinicio

| Estado | Al cambiar de ficha/ejemplo | Al ejecutar de nuevo | Al reiniciar entorno |
| --- | --- | --- | --- |
| Borrador de código y archivos editables | Guardar por ID de ejemplo; recuperar al volver | Ejecutar snapshot actual, sin sobrescribir editor | Se conserva; restaurar ejemplo es acción distinta y confirmada si hay cambios |
| Variables, objetos, imports del usuario | No se comparten entre ejemplos | Contexto de ejecución nuevo; limpieza fuerte descrita en §6 | Se descartan |
| Datos de semilla | Disponibles para ejemplos que los declaren | Restaurar copia inicial salvo sesión explícita de proyecto | Restaurar versión original |
| Archivos generados | Solo sesión del proyecto que los creó; no mezclar ejemplos | Modo script: reconstruir copia; modo proyecto: snapshot declarado | Eliminar derivados; conservar borradores editables/exportaciones del usuario |
| Motor y paquetes | Puede quedar caliente para el mismo perfil si es seguro | Reusar artefactos/cache; no prometer aislamiento de un namespace como si fuese un sandbox | Terminar Worker y cargar motor limpio cuando se solicite |
| Resultado | Asociado al ID/revisión; marcar obsoleto si el código cambia | Reemplazar por resultado de nueva revisión | Limpiar resultado o mantener historial solo según contrato vigente |

Por defecto cada ejecución tiene su propio contexto y semilla. Los ejemplos de varios archivos conservan el árbol de archivos del editor, no un REPL global. Si se incorpora sesión persistente para SQLite/archivos, será explícita, dentro de un proyecto y con control `Restablecer datos`; no compartir memoria SQL WASM y `sqlite3` Python como si fueran la misma conexión. Se puede compartir el dataset lógico o exportar/importar un archivo compatible con pruebas de esquema y versión.

### 4.3 Proyectos y comandos

**Proyecto A: script individual.** `main.py`, sin dependencias. Desde su carpeta: `python main.py`. En Unix puede ser `python3 main.py`; en Windows `py -3.14 main.py` antes de activar venv. El código se ejecuta como script, no se copian los prompts de REPL.

**Proyecto B/C: inventario.** Árbol propuesto, todas las rutas relativas a la raíz `inventario-demo/`:

```text
inventario-demo/
  main.py                  # entrada simple: importa funciones y muestra resumen
  inventario/
    __init__.py            # paquete regular
    __main__.py            # CLI con argparse (se añade en G33)
    modelos.py             # Product, Movimiento: dataclass y validaciones
    lectura.py             # csv.DictReader, fechas, detección de filas inválidas
    resumen.py             # función pura de totales y agrupaciones
  data/                    # semillas completas de §4.1
  output/                  # resumen.json y gráficos derivados
  tests/
    test_resumen.py        # total, categorías, error y casos vacíos
  pyproject.toml           # metadatos y backend cuando se trate packaging
  requirements-data.txt    # dependencias externas exactas del perfil científico
```

`main.py` importa `inventario.lectura` y `inventario.resumen`, lee `data/` desde raíz del proyecto, imprime total y genera `output/resumen.json`. No requiere paquetes externos en B/C. `__main__.py` llama la misma función de resumen (sin duplicar lógica). `pyproject.toml` se añade en el punto de distribución, con `[build-system]`, `[project]`, `requires-python = ">=3.14"`, versión y entry point; elegir backend y fijarlo en el lock de desarrollo. En la ficha de layout `src` mostrar variante con `src/inventario/`, instalar editable antes de importar; no mover los archivos sin cambiar instrucciones.

Comandos desde raíz (seleccionar variante por plataforma, no ejecutar ambas activaciones):

```bash
python --version
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# PowerShell: .venv\Scripts\Activate.ps1
python main.py
python -m unittest discover -s tests -v
# Cuando exista la CLI:
python -m inventario resumen
# Cuando se publique pyproject.toml y el entorno de build:
python -m pip install -e .
python -m build
```

Para PowerShell con política de ejecución restrictiva, no cambiar la política del equipo: usar directamente `.venv\Scripts\python.exe`. `python -m build` requiere instalar el paquete `build` en el entorno de desarrollo y fijar su versión. En local, los paquetes científicos se instalan desde un lock con hashes compatible con el SO y Python (resolver y comprobar en punto 16): `python -m pip install -r requirements-data.txt`. No reutilizar wheels WASM como wheels nativas.

**Proyecto D:** añadir `analisis.py` (pandas, NumPy, matplotlib con backend `Agg` y `savefig('output/resumen.png')`); verificar tamaño no nulo y datos de dos barras. **Proyecto E:** CLI local, juegos gráficos y aplicación Django como recetas independientes con sus propios archivos y comandos. Para Django, documentar `manage.py`, configuración, modelos, URLs, vistas, templates, migraciones y tests; iniciar con `python manage.py migrate` y `python manage.py runserver` solo en entorno de desarrollo. Para scraping y HTTP, comenzar con HTML/JSON de la semilla; ejemplos en red requieren endpoint explícito, permiso y timeouts. Nunca requerir un servicio de pago ni API key para aprobar el núcleo.

## 5. Ejecución y alternativas de navegador

### 5.1 Evaluación de motores

| Alternativa | Versión / destino / licencia | Capacidad y costo | Decisión |
| --- | --- | --- | --- |
| Pyodide | 314.0.8, CPython 3.14, wasm32/Emscripten; MPL-2.0 para Pyodide, PSF y licencias de componentes por separado [R6–R10] | Intérprete y gran parte de stdlib, filesystem virtual, wheels pure Python y wheels compatibles WASM, catálogo científico; carga inicial y memoria mayores que un intérprete reducido; paquetes a demanda. Medir tamaño real, no asumir cifras. | Candidato principal. Ejecutar texto editado como script CPython en Worker dedicado. |
| PyScript sobre Pyodide | Documentación 2026.6.1 [R11]; capa de integración, no intérprete distinto; revisar licencia de distribución concreta | Facilita DOM, configuración y Workers; añade recursos y abstracciones al panel que ya usa React/CodeMirror. Compatibilidad depende de versión de Pyodide embebida. | No necesario para núcleo; reconsiderar si facilita un perfil de interfaz y cumple aislamiento. |
| PyScript sobre MicroPython | Documentación 2026.6.1 [R11], MicroPython WASM; licencia del runtime y de la capa por verificar antes de distribuir | Menor carga, biblioteca estándar reducida, no sustituye a CPython ni su ecosistema de paquetes. | Alternativa solo para un perfil explícito de MicroPython, no fallback silencioso. |
| Brython | Serie 3.14, candidato 3.14.1 según documentación de instalación [R12]; licencia BSD del proyecto, confirmar archivo de la release | Traduce Python a JS para navegador; `brython.js` y `brython_stdlib.js`, APIs DOM, subconjunto de stdlib y módulos reimplementados. No garantizar extensiones CPython ni diagnósticos idénticos. Medir bundles, CSP y ejecución sin `unsafe-eval` en el sitio principal. | No seleccionar para referencia CPython; considerar para scripting web separado. |
| CPython nativo | 3.14.x; PSF [R1–R4] | SO, terminal, procesos y paquetes nativos según plataforma. | Referencia local para todos los ejemplos compatibles; alternativa cuando navegador no esté acreditado. |
| Colab / Jupyter con kernel remoto | Versión del kernel variable; F13 menciona ambos entornos | Editor en navegador, pero el proceso Python puede correr en servidor. Jupyter local requiere kernel instalado. | Recurso externo, no evidencia de ejecución integrada. |

**Fuente:** el catálogo 314.0.8 lista NumPy 2.4.6, pandas 3.0.2, matplotlib 3.10.8, pytest 9.0.2, Jedi 0.19.2 y otros paquetes. La rama 314 incorpora `sqlite3` de serie según notas de versión. Disponibilidad en catálogo no equivale a que funcionen todos sus backends, llamadas, subprocesos, red o UI. Las limitaciones de la plataforma incluyen módulos ausentes como `venv`, `ensurepip`, `tkinter` y `turtle`; probar módulos individuales y sus operaciones. [R7–R9]

**Decisión.** No habilitar `pip install` arbitrario ni `micropip.install` contra PyPI/CDN en el panel. Empaquetar las dependencias autorizadas de cada perfil y su cierre transitivo, fijar versión, ABI y hash; cargar desde origen de assets controlado. `requests`, Selenium y clientes DB no se consideran compatibles por el solo hecho de que importen: la operación determina la viabilidad. Si el paquete se usa sin red (parsear HTML, operaciones numéricas), comprobar esa variante separadamente.

### 5.2 Matriz por familia de ejemplos

**Estado actual:** ninguno acreditado en navegador de AllDoc. `E` = **Ejecutar en tu entorno** (CTA vigente). `P` = **Probar este ejemplo** únicamente tras pasar la prueba indicada y publicar evidencia. No se sustituirá un resultado con salida simulada.

| Familia | Requisitos | Evidencia disponible / acción ahora → futura | Prueba pendiente |
| --- | --- | --- | --- |
| G01–G16, sintaxis, tipos, funciones y errores | CPython stdlib, `main.py` sin paquetes | Proveedor declara CPython WASM; E → P | Ejecutar/editar, `SyntaxError`, `ZeroDivisionError`, `TypeError`, ubicación, stderr y offline. |
| G06 `input()` | stdin precargado y UTF-8 | API `setStdin` documentada [R10]; E → P | Dos líneas incluida vacía, EOF, prompts y conversión inválida; no simular interacción bloqueante. |
| G17 imports y archivos múltiples; G18–G24 | FS virtual, módulos propios; tipos sin checker | Candidato; E → P | Import relativo/absoluto, `__main__`, aislamiento de caché; `yield`, `with`, decoradores, anotación 3.14. |
| G24 análisis estático | mypy/Pyright local o paquete compatible | Distinto de runtime; E; candidato futuro solo con prueba específica | Diagnóstico estático real, versión y posición; Python no rechaza una llamada solo por anotaciones. |
| G25 archivos texto/binario | `FS`, seed UTF-8 y datos locales | FS virtual documentado [R7]; E → P | Escritura, lectura, ruta inexistente, reset, import multiarchivo, exportación con tamaño limitado. Operaciones nativas quedan E. |
| G26–G30 stdlib, fechas, compresión, JSON/XML | Datos fijos, módulos concretos | Candidato E → P | Pruebas de borde, `Decimal`, zonas/UTC, zip pequeño, red bloqueada; `pickle` solo fixture confiable. |
| G31 `sqlite3` | Módulo real, DB en memoria o FS | Incluido según changelog [R8]; E → P | Crear tablas, parámetros, FK, rollback, persistencia de archivo y paridad 9300. No requiere servidor. |
| G32 `unittest` / `doctest` | Stdlib, test sin terminal interactiva | Candidato E → P | Un test falla y otro pasa; código de salida, reporte real; `pdb` interactivo queda E. |
| G32 pytest | Paquete y plugins autorizados | Catálogo [R9]; E → P tras prueba independiente | Test con `assert` fallido, parametrización y sin plugins/red implícita. |
| G33 `venv`, `pip`, packaging, CLI de terminal, extensiones C | CPython nativo, gestor, compilador cuando aplique | Local E | Crear venv, instalar lock, build wheel e instalación en entorno limpio; CLI con argumentos explícitos. Variante de `argparse` con argv inyectado puede ser P. |
| G34 `async def`, `await`, tareas sin E/S externa | Bucle de eventos de Pyodide | Candidato E → P | Adaptar `asyncio.run()` local al bucle integrado mediante runner async, conservar semántica del ejemplo; probar tareas y cancelación. |
| G34 hilos, procesos, subintérpretes y paralelismo | CPython nativo / build adecuado | E | Prueba de sincronización sin depender de orden; `if __name__ == '__main__'` para multiprocessing. |
| G35 HTTP real, sockets y APIs | Red, CORS, servicio, credenciales cuando aplique | E | Timeout, respuestas 2xx/4xx en fixture de servidor local; sin secretos en navegador. No abrir red general como requisito del perfil. |
| G36 `html.parser` / Beautiful Soup offline | HTML semilla; `beautifulsoup4` si aplica | Candidato E → P | Dos nombres extraídos; selector y fixture vacío. Selenium / navegación real: E. |
| G37 NumPy | Wheel WASM con dependencias, versión fijada | Catálogo [R9]; E → P | `shape`, broadcasting, slicing, `linalg`, tolerancias y memoria. |
| G38 pandas | NumPy, pandas, semilla | Catálogo [R9]; E → P | Nulos, joins, agrupación 9300, tipos, escritura, asignación `.loc`; no confiar en `repr`. |
| G39 matplotlib, SciPy y SymPy | Wheels WASM; matplotlib backend `Agg` | Catálogo/paquetes compatibles por verificar [R9]; E → P por paquete | PNG real de código editado, cerrar figuras, límites; SciPy y SymPy pruebas separadas. Jupyter externo E. |
| G40 juego de consola y CLI sin OS especial | stdin precargado o funciones puras | Candidato E → P | Entrada válida/inválida y resultado reproducible, no terminal interactiva falsa. |
| G40 pygame, tkinter, Django, ML, visión/voz | GUI, servidor, hardware o paquetes pesados | E | Prueba local específica; pygame-ce WASM aparece en catálogo pero su renderizado/eventos necesitan perfil distinto; ML offline pequeño podría acreditarse individualmente. |

### 5.3 Prueba técnica acotada (punto 5)

Implementar una página de prueba aislada, no una ficha productiva. Cargar motor únicamente al pulsar preparar. Probar código de usuario, no una función precalculada. Propuesta de API: `loadPyodide({indexURL})`, `setStdout`, `setStderr`, `setStdin` y filesystem para escribir `main.py`; llamar un bootstrap fijo que compile con nombre `main.py` y ejecute el texto con semántica de script (`__name__='__main__'`, `__file__`, argv), preservando indentación. El código viaja como dato al Worker, nunca concatenado en JS o interpolado en un string Python. Para async, un modo explícito y evaluado por separado. [R7, R10]

| ID | Acción | Resultado de aceptación |
| --- | --- | --- |
| M01 | `print(6 * 7)` | stdout real `42`, estado correcto, versión de motor e intérprete. |
| M02 | Editar `7` a `8`, volver a ejecutar | `48`, ID de ejecución y revisión nuevos, sin cambiar la ficha. |
| M03 | `if True print('x')` y luego `print(1/0)` | `SyntaxError` y `ZeroDivisionError` reales, traceback y línea 1, recuperación. |
| M04 | Precargar motor, bloquear Internet (incluido origen de assets), ejecutar edición de M02 en Worker ya listo | `48`, cero solicitudes nuevas de red; repetir con import de stdlib precargada. Distinguir ejecución caliente de recarga offline completa, que no se promete. |
| M05 | `print(input())` con entrada `hola`, luego ejecución con stdin agotado | `hola`, `EOFError` real para entrada no disponible. |
| M06 | Bucle infinito, cancelar; luego ejecutar `print('ok')` | UI no bloqueada, Worker termina y se recupera sin perder código. No afirmar que la cancelación elimina todos los efectos externos sin prueba de aislamiento. |
| M07 | `print('áé')`, salida parcial, stderr y `raise` después de imprimir | Preserva Unicode, salida anterior, diagnóstico real; no escape HTML ni ejecución de salida. |
| M08 | Intentos de acceder a parent, credenciales del sitio y red no autorizada | Sin DOM del sitio principal, sin cookies/almacenamiento del sitio ni llamadas salientes permitidas; probar mensajes falsos y origen incorrecto. |
| M09 | Ejecutar script con variables, mutar un módulo y volver a ejecutar otro | Estado inicial conforme a §4; ninguna contaminación entre ejemplos. |
| M10 | Cargar `numpy` desde assets y ejecutar `np.array([1,2]).sum()`; bloquear red tras carga y editar a `[1,3]` | 3 → 4, import y cálculo reales. Paquetes no acreditados mantienen CTA local. |

Registrar por prueba: fecha, commit, navegador/versión, SO/dispositivo y RAM cuando se conozca, `sys.version`, `sys.platform`, versión Pyodide, lista/hashes de artefactos, bytes transferidos comprimidos y sin comprimir por recurso, número de solicitudes, preparación fría y caliente (mediana y p95 de al menos 5 corridas, con muestra explícita), tiempo de ejecución, memoria WASM/medición disponible y límites observados; exportar traza de red y reportes. Matriz objetivo Chrome/Edge y Firefox escritorio, Safari macOS y iOS, Chrome Android; versiones reales se fijan en la evidencia. Probar en móvil real o emulado y marcar qué es emulación. No extrapolar memoria cuando el navegador no expone métrica.

**Puerta:** M01–M09 deben aprobar en plataformas que se anuncien compatibles, incluida recuperación; M10 solo bloquea científico. Si no pasa hosting, CSP, aislamiento o consumo aceptable, conservar E, documentar causa y ajustar candidato sin bloquear contenido. No afirmar que un resultado de Node, CLI o Python nativo acredita el navegador.

### 5.4 Hosting, CSP y recursos

- Cloudflare Pages aloja la UI; Workers Static Assets aloja archivos inmutables por versión (`/python/314.0.8/…`, nombre exacto según contrato), no ejecuta código Python de usuarios. Worker del navegador y Cloudflare Worker son entidades distintas. Descargar distribución oficial y construir manifest: JS/MJS, WASM, stdlib, lock y wheels, licencias y SHA-256. Verificar headers y dependencias dinámicas en red. [R7, R13]
- Límite documentado de Static Assets: 25 MiB por archivo. Revisar tamaño individual real antes del despliegue, no únicamente el total comprimido; si algún artefacto supera límite, no asumir que partirlo sirve al loader: evaluar origen alternativo aprobado o empaquetado compatible y repetir prueba offline. No publicar CDN como fallback silencioso. [R13]
- CORS para orígenes concretos necesarios, sin credenciales; servir `.wasm` con `application/wasm`, JS como módulo válido, tipos apropiados para ZIP/wheels, `X-Content-Type-Options: nosniff`; `Cache-Control: public, max-age=31536000, immutable` solo para rutas versionadas. Manifest de versión se actualiza de manera atómica; rollback conserva rutas anteriores.
- El código arbitrario puede usar puentes JS de Pyodide. Un Worker solo separa hilos, no constituye por sí mismo una frontera de seguridad frente a APIs del navegador. Usar el origen de práctica aislado sin cookies, secretos ni acceso autenticado, dentro de la arquitectura de sandbox existente; crear un frame/host de práctica de ese origen y su Worker del mismo origen, nunca ejecutar el texto en el contexto de Pages. Validar compatibilidad del atributo sandbox y del origen efectivo (`null` si opaco); si se requiere `allow-same-origin`, nunca combinarlo con scripts para un frame del mismo origen que Pages. No enviar tokens ni datos de cuenta. Separar, si hace falta, origen de ejecución del origen de distribución estática para restringir solicitudes al mínimo.
- CSP de Pages sin ampliaciones globales; `frame-src` solo origen de práctica. CSP de frame y Worker (headers propios, no confiar en herencia): `default-src 'none'`, `script-src 'self' 'wasm-unsafe-eval'` y orígenes estrictamente necesarios según carga real, `worker-src 'self'`, `connect-src` solo para recursos estáticos indispensables durante preparación, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; `frame-ancestors` limita al sitio AllDoc. Evitar `unsafe-eval`, `blob:` y permisos de navegación/ventanas salvo prueba y justificación. Validar qué directivas funcionan en cada navegador y cómo impedir peticiones arbitrarias incluso al host permitido (origen estático sin endpoints de escritura, sin logs con datos sensibles cuando sea posible; idealmente runner con conectividad cerrada tras precarga). No prometer aislamiento total de red solo por CORS: probar CSP, fetch, WebSocket, import de scripts y canales de mensajes. Si no se demuestra la política, bloquear P.
- Cancelación dura por `Worker.terminate()` como base. Interrupción suave opcional mediante `SharedArrayBuffer`/`setInterruptBuffer`, requiere condiciones de aislamiento cross-origin (COOP/COEP, permisos y recursos CORS/CORP); no cambiar headers de todo el sitio para esta función sin comprobar impacto sobre otros perfiles. [R10]
- Presupuestos iniciales propuestos (no mediciones): código 64 KiB, 32 archivos y 2 MiB de entradas totales, 64 KiB de stdout+stderr, 5 s de ejecución básica / 15 s científica, preparación hasta 60 s con estado y cancelación, 2 MiB por exportación, una ejecución activa por panel. Objetivo de carga fría básica ≤ 15 MiB transferidos y preparación ≤ 10 s en perfil de red/dispositivo definido durante spike; objetivo científico se fija tras medición de wheels. La memoria real no puede limitarse fiablemente solo desde JS: probar OOM y terminar el Worker cuando sea posible; no prometer un límite duro no implementado. Estos valores son ajustables por evidencia y deben figurar en la UI cuando se excedan.

## 6. Integración con el editor de AllDoc

### 6.1 Flujo y unidad de ejecución

**Decisión.** Reusar panel contextual existente, no añadir un playground independiente. Perfil `python` compartido cuando otra área enlace a la misma ficha. Inicialmente sin ejecución al abrir la página ni descargar runtime en el bundle principal. En ficha verificada, `Probar este ejemplo` abre panel y prepara ejemplo, archivos y entradas; si ya hay borrador recuperable, mostrar elección de restaurar o usar borrador sin pérdida. `Ejecutar` y el atajo existente (propuesta `Ctrl/Meta+Enter`) corren el **script completo** de `main.py` o entrypoint explícito del proyecto; selección de texto no modifica unidad. Nada de evaluación parcial por línea ni echo implícito de última expresión; REPL se explica como modalidad local independiente.

Orden visual: **Datos** (solo si existe dataset; vista de archivos/preview, esquema, botón de restaurar datos), **Editor** (CodeMirror Python, selector de archivos para proyecto, área stdin opcional con líneas precargadas), **Resultado** (stdout/stderr, error, archivos generados, tiempo y versión). Mostrar versión del motor, estado de preparación, origen de la salida y revisión. Mostrar `Sin salida estándar` cuando ejecución válida no imprime; errores no se convierten en resultado correcto. Resultados de gráficos se muestran como PNG generado de tamaño acotado y texto alternativo; no insertar HTML/SVG arbitrario ni ejecutar contenido de salida.

Estado propuesto: `idle → preparing → ready → running → success | error | cancelled | timeout`; errores de preparación permiten retry; navegación puede cancelar trabajo activo o conservarlo si el panel existente tiene esa política, pero no mostrarlo en contexto ajeno. Identificar `contextId`, `exampleId`, `revision`, `runId` únicos; ignorar mensajes tardíos. Bloquear botón mientras corre, habilitar detener. El usuario puede editar durante ejecución; resultado se etiqueta con revisión y aparece obsoleto si difiere.

### 6.2 Diseño del adaptador

Interfaces lógicas propuestas, no nombres definitivos del código de AllDoc:

```ts
type PythonProfile = 'core' | 'data' | 'scientific';
type RunRequest = {
  runId: string; exampleId: string; revision: number;
  profile: PythonProfile; entrypoint: string;
  files: Array<{ path: string; content: string }>;
  stdin: string[]; datasetId?: string; timeoutMs: number;
};
type RunEvent =
  | { runId: string; revision: number; kind: 'stdout' | 'stderr'; text: string }
  | { runId: string; revision: number; kind: 'diagnostic'; errorType: string;
      message: string; path?: string; line?: number; column?: number; traceback: string }
  | { runId: string; revision: number; kind: 'done'; status: 'success' | 'error' | 'cancelled' | 'timeout'; elapsedMs: number };
```

Añadir eventos de preparación/versión/archivos al protocolo existente; validar todos los mensajes con esquema en ambos extremos, tamaños y paths (sin absolutos, `..`, NUL, escape de raíz). El frame recibe mensajes solo del parent autorizado (`origin`, `source`, canal de sesión aleatorio, `runId`); responde con `targetOrigin` exacto cuando sea posible; si se usa origen opaco, usar canal dedicado validado y no confiar en `*` para secretos. Nunca eval de datos de mensaje en host. El Worker de ejecución no puede enviar órdenes de navegación, copiar portapapeles o abrir URLs del sitio. El host supervisa timeout y volumen de salida fuera del Worker; renderizar todo como texto. Destruir PyProxy y objetos grandes tras extraer valores cuando aplique.

**Aislamiento semántico.** Un diccionario de globals nuevo evita variables globales anteriores, pero no evita mutaciones en `sys.modules`, builtins, filesystem, paquetes ni JS global. Para el núcleo, priorizar Worker limpio por ejecución (recursos estáticos cacheables; medir coste de inicializar). Si se requiere optimizar reuso, implementar limpieza verificable o pools descartables, sin mantener un proceso que ejecutó código no confiable para otro contexto. Cada proyecto se reconstruye desde snapshot de archivos editables y semilla. Las sesiones persistentes futuras serán una modalidad explícita con Worker dedicado y botón reset. M04 prueba offline con Worker caliente previamente preparado; si se elige Worker nuevo por run, verificar también que su recreación puede usar cache local sin red tras preparar, o limitar la garantía offline a la fase comprobada y resolver antes de anunciarla. Nunca confundir cache de HTTP con disponibilidad offline garantizada.

**Entrada estándar.** `setStdin` consume una cola por ejecución y devuelve EOF al agotarse, respetando líneas vacías. El usuario modifica la entrada antes de ejecutar. `input()` no abre diálogos ni requiere que el hilo principal espere un Worker bloqueado. La interacción paso a paso en terminal queda fuera de primera integración; una alternativa con buffer compartido requiere spike específico.

**Diagnósticos.** Usar excepciones reales del runtime: para `SyntaxError`, `filename`, `lineno`, `offset`, `end_lineno` y `end_offset` cuando existan; para runtime, `traceback` con frames de usuario y errorType. Conservar traceback bruto con secciones del adaptador separadas. Convertir posiciones Python (y unidades Unicode) a posiciones CodeMirror con pruebas de caracteres multibyte, tabuladores y líneas finales. Si no hay columna fiable mostrar solo línea; no inventar rango. `SystemExit` se registra con código de salida, `KeyboardInterrupt` con estado real; no perder stdout previo. Las pruebas de usuario que fallan (`unittest` etc.) tienen reporte y estado coherente, no un éxito del host que oculte fallos.

### 6.3 Editor y sugerencias

- Fase inicial: modo Python de CodeMirror, indentación 4 espacios, pares y resaltado; completado estático de keywords, builtins y APIs del perfil basadas en la referencia 3.14. No presentar autocompletado de sintaxis como análisis semántico. Fichas buscables por nombres dunder, puntos y operadores.
- Fase siguiente: símbolos del archivo a partir de parser/AST o Jedi (catalogado en Pyodide; no cargarlo en cada apertura). AST no determina tipos de todos los valores; nunca ejecutar código de usuario para obtener sugerencias. Completar `pri` → `print`, `texto.st` → `startswith` solo si se conoce tipo o se etiqueta como sugerencia genérica, `from pathlib import Pa` → `Path` si está en perfil. Verificar inserción con cursor dentro de palabra, rangos de reemplazo, Unicode, selección, deshacer y teclado; ninguna sugerencia debe modificar partes ajenas del texto.
- Dataset: preview de columnas y nombres reales de semilla; sugerencias de nombres de columnas de pandas solo cuando hay dataset declarado, no afirmar que es un schema inferido de cualquier DataFrame. No habilitar introspección arbitraria de objetos (puede invocar propiedades). Análisis estático con checker requiere prueba propia.

### 6.4 Pruebas funcionales de integración

Abrir desde ficha, volver, navegar entre Python/SQL/Rust, abrir una ruta directa, cancelar durante carga y ejecución, recuperar borrador tras fallo, editar resultado obsoleto, reset de datos, ejecución paralela rechazada, reinicio tras timeout, exportación y límites de archivos/salida. Probar teclado completo y foco al abrir/cerrar, Escape sin perder texto, zoom 200%, anchos 320/375/768/1280 px, orientación móvil, editor que no desborda, resultados con líneas largas desplazables y lector de pantalla con anuncios de estados sin inundar por cada byte. Validar que Python no introduce descarga al visitar otro perfil, ni modifica sus atajos o estado. Conservar pruebas de SQL/Rust y build/TypeScript; usar scripts reales del repo identificados en punto 1.

## 7. Secuencia de entregas y TDD

La numeración se refiere a entregas técnicas, no títulos de navegación. Implementar un punto solo cuando se solicite. Puntos editoriales pueden avanzar con E aun cuando el spike del navegador esté bloqueado. Cada entrega empieza con una prueba roja funcional, se implementa el mínimo y se ejecuta la misma prueba verde; fallo de instalación/red se registra como bloqueo, no rojo funcional. Registrar pruebas, comandos exactos, versiones, commit y evidencia en `verification/python-point-N.md` (ruta propuesta según guía). No se declara ningún punto implementado por este SDD.

| Punto | Entregable y alcance | Dependencias | Prueba roja concreta | Cierre verde y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol, IDs, contrato editorial; muestra Listas/append; reconciliar repositorio | Aprobación de este SDD, acceso al repo y guías | Fixture de Markdown no produce ficha `python/listas/append` con resultado y ruta; búsqueda `list.append` no la encuentra | Parser/catálogo generan definición primero, ficha, ejemplo, rutas, búsqueda e ID; aliases no duplican. Registrar comandos y contrato ajustado. |
| 2 | G01–G06: introducción, sintaxis, tipos, cadenas, E/S | 1 | Falta ficha `division-modulo` o no coincide salida de `-7 // 3`; `input` sin requisito | Validar árbol completo, ejecutar ejemplos locales 3.14, salidas y errores, anotaciones de versión; enlaces directos. |
| 3 | G07–G14: control, colecciones y comprensiones | 2 | `for ... else`, `list.append`, orden de dict o `set()` ausente o predicado falla | Todas fichas previstas con pruebas reales, método mutador, copia, orden, colección vacía, búsqueda por `match`. |
| 4 | G15–G16: funciones y excepciones; reto A | 3 | No existe caso de argumento por defecto mutable, `except*` o validación de cantidad negativa | Tests de argumentos, LEGB, recursion base, errores reales, reto A total 6800 y ValueError; scripts 3.14. |
| 5 | Spike Pyodide, assets, CSP y matriz M01–M10 | 1; independiente de 2–4 | Texto editado no cambia resultado, no hay diagnóstico real, o no funciona tras bloquear red | Evidencia §5.3 por navegador; inventario/tamaños/tiempos/limitaciones reales; si bloqueado, E permanece. |
| 6 | Adaptador Python y panel básico, G01–G16 solo ejemplos acreditados | 2–5 (5 aprobado para core) | Abrir ficha no recupera borrador, ejecutar no usa revisión actual o resultado de otra revisión se mezcla | Pruebas integración, timeout/cancelar, stdin, salida real, aislamiento y recuperación; P solo IDs verificados; regresiones SQL/Rust, tipos y build. |
| 7 | G17–G18: módulos, copias e iteración | 4 | Import de proyecto o `next` agotado sin ejemplo esperado | Local: imports y generator, copia superficial/profunda; navegador queda E hasta 10. |
| 8 | G19–G21: clases, herencia, modelo de datos | 7 | Instancias comparten lista por defecto; MRO/`__eq__` sin prueba | Pruebas locales de instancias independientes, `super`, protocolos, errores; cobertura de dataclass y Enum. |
| 9 | G22–G24: funcional, context managers y tipado; reto B | 8 | Decorador pierde nombre o `with` no libera recurso; anotación tratada como validación automática | `wraps`, salida de excepción, cierre de recursos, genéricos/alias 3.12+, anotaciones 3.14; reto B. |
| 10 | Perfil de práctica B: multiarchivo, imports, protocolos, símbolos | 6–9 | Cambiar módulo editado no altera import o contamina siguiente run | Ejecutar proyectos editados y recuperar borradores por archivo; M09, sugerencias/rangos, offline; no checker ficticio. |
| 11 | G25–G26: archivos, bytes y regex; semilla v1 | 9 | Semilla inexistente; UTF-8 o regex de registro no funciona | Tests de encoding, ruta inválida, lectura/escritura, patrones; fixtures reproducibles y no mutados. |
| 12 | G27–G30: números, fechas, colecciones stdlib y formatos | 11 | `Decimal` exacto, fechas fijas, JSON o CSV no coinciden | Pruebas 3.14 de módulos concretos, casos nulos y formatos; semilla y datos crudos/derivados. |
| 13 | G31–G33: SQLite, testing, empaquetado; reto C | 12 | Consulta parametrizada/rollback no disponible; total incorrecto; tests no se descubren | SQLite y stdlib devuelven 9300, 1 inválido y 1 duplicado; `unittest` rojo/verde; venv, CLI y wheel instalable en limpio, comandos y versiones. |
| 14 | Perfil de práctica C: datos/FS, SQLite y tests | 10–13 | Mutación de archivo se filtra a otra ficha; rollback o test fallido aparecen como éxito | FS reset, exportación, carga selectiva, `sqlite3` real, reportes, sin duplicar identidad con SQL; pytest requiere prueba independiente. |
| 15 | G34–G36: concurrencia, HTTP, scraping | 13 | `TaskGroup` sin resultado; parser HTML no extrae dos registros; ejemplo de red depende de servicio no controlado | Local con fixtures y servidor de prueba, timeout, permisos, errores; async offline y HTML se acreditan por separado antes de P. |
| 16 | G37–G39: NumPy, pandas, matplotlib, SciPy y SymPy; reto D | 13 | Broadcasting, `loc`/`merge`, suma por categoría o PNG no coincide | Locks por entorno, asserts numéricos, 9300 y dos barras, gráficos guardados, ejemplos de notebooks y dependencias documentadas. |
| 17 | Perfil científico y ampliaciones D verificadas | 14–16 | Carga eager en todas fichas; wheel incompatible; editar código no altera gráfico | M10 y paquetes independientes, tamaño/tiempos/memoria, resultados gráficos reales, red bloqueada después de preparación, sin regresiones del núcleo. |
| 18 | G40: aplicaciones y proyectos, reto E, auditoría final | 13, 15, 16; 17 solo si hay CTA integrado | CLI no funciona desde proyecto limpio o alias de herramienta crea duplicado | CLI y tests locales reproducibles; pygame/tkinter/Django/ML/visión-voz como rutas documentadas y requisitos propios; catálogo completo, rutas, favoritos/recientes, búsqueda, responsive, build y regresiones. |

### 7.1 Puertas transversales

- Contenido: parser distingue `##`, `###`, `####`; no faltan fichas, IDs únicos, claves kebab-case, `Definición` primero, resultados/requisitos no vacíos, enlaces válidos. Revisar que referencias en G05/G13/G10 y enlaces entre áreas resuelvan a fichas canónicas; registrar un mapa final de grupos y fichas. Cada bloque debe generar rutas y buscador sin requerir habilitar motor.
- Ejecución local: extraer ejemplos ejecutables del Markdown a fixtures temporales, ejecutar con CPython 3.14 y versión/OS registrados; comparar stdout normalizado solo en saltos de línea, stderr, status y predicados de datos; errores intencionales se prueban por clase y ubicación, no se cuentan como éxito normal. Para paquetes, usar venv limpio y lock; probar compatibilidad Windows/macOS/Linux cuando depende de SO.
- Navegador: pruebas unitarias del adaptador y fake Worker para fallos de transporte **más** integración en navegador con motor verdadero. Pruebas de aceptación no pueden reemplazar el motor con mock. Pruebas adversariales de aislamiento, límites y mensajes; verificar que no hay llamadas a servidor de ejecución. Revisar cold/warm, offline, recuperación, controles y foco. Actualizar evidencia al cambiar versión/lock/ABI/CSP.
- Regresión: ejecutar suites de catálogo/rutas/editor y perfiles SQL/Rust existentes, TypeScript y build Docusaurus según scripts del repo (no inventar `npm run` que no se haya visto). Guardar reporte de pruebas y comandos reproducibles; comparar assets y carga inicial antes/después. No dar por verde por compilación correcta si falla una prueba funcional.
- Publicación: CTA P requiere registro `verified` por ejemplo, motor/versión y lista de entornos cubiertos. Cambiar versión invalida evidencia relevante; si falla, bajar a E conservando explicación y código. Datos sin secretos y licencias comprobadas; no publicar resultados simulados. Revisión manual de UI estrecha y teclado además de automatización.

## 8. Decisiones pendientes y referencias

### 8.1 Registro de decisiones

| Decisión | Propuesta / evidencia necesaria | Impacto |
| --- | --- | --- |
| Referencia Python 3.14 y Pyodide 314.0.8 | Aceptar rama editorial y fijar parche real de CPython local y embebido tras `sys.version`; no elegir `latest` dinámico. Si se prefiere 3.13, retirar o etiquetar novedades 3.14 y repetir pruebas. | 1, 2, 5 y posteriores |
| Identidad y parser | Revisar guías, archivos `specs`, catálogo, aliases y scripts reales del repositorio. Resolver cualquier ficha ya existente en otra área antes de generar. | 1 bloqueante para cambios de código, no para revisar SDD |
| Motor y hosting | Confirmar artefactos exactos, límites Cloudflare, CSP efectiva y red bloqueada. Si falla, mantener ejemplos locales. | 5 bloqueante para 6, 10, 14, 17 |
| Reuso de Worker / offline | Comparar aislamiento fuerte por run con reuso verificable, registrar caché y coste. No debilitar aislamiento para conseguir velocidad. | 5–6 |
| Datos compartidos con SQL | Contrastar dataset existente y ruta canónica: reutilizar semilla si satisface casos, o declarar Python-inventario como dataset distinto; no imponer sustitución al perfil SQL. | 11–14 |
| Tipado semántico y editor | Verificar parser de CodeMirror con `match`, t-string y sintaxis reciente; decidir si Jedi/checker aporta valor medible. | 6, 10, 13 |
| Dependencias científicas | Fijar wheels/ABI/lock, verificar datos y APIs de pandas 3; comprobar soporte nativo local y navegador por paquete, coste en móvil. | 16–17 |
| Alcance aplicaciones | Confirmar que G40 son fichas puente/proyectos y no cursos completos Django/ML/pygame; ampliar en sus áreas sin duplicar identidad. | 18 |
| Licencias y política de práctica | Auditar avisos de distribución de motor/paquetes, derechos de adjuntos y restricciones de red/exportación; fijar presupuestos tras spike. | 5, 17, publicación |

No se necesita resolver preguntas adicionales para revisar el diseño. Los puntos que requieren repositorio o aprobación se mantienen como condiciones de implementación, no como decisiones ejecutadas.

### 8.2 Referencias oficiales y externas

Consultadas el 29-11-2026. Referencias a docs `stable` de Pyodide corresponden al encabezado 314.0.8 visto en esta consulta; conservar URL de release, lock y copia de evidencia al implementar, pues la documentación estable puede cambiar. En caso de discrepancia con los manuales adjuntos, la semántica de la versión objetivo se verifica con referencia y runtime real.

- **R1.** [Python 3.14 Language Reference](https://docs.python.org/3.14/reference/index.html). Sintaxis, expresiones, sentencias, modelo de datos, imports, ejecución y protocolos.
- **R2.** [El tutorial de Python 3.14](https://docs.python.org/es/3.14/tutorial/index.html). Progresión, intérprete, control, módulos, excepciones, clases y entorno virtual. [PEP 8](https://peps.python.org/pep-0008/) como referencia de estilo para revisar al redactar fichas.
- **R3.** [Biblioteca estándar de Python 3.14](https://docs.python.org/3.14/library/index.html), [tipos incorporados](https://docs.python.org/3.14/builtins/stdtypes.html), [estructuras de datos](https://docs.python.org/3.14/tutorial/datastructures.html), [typing](https://docs.python.org/3.14/library/typing.html). Operaciones y restricciones; verificar documentación específica del módulo al implementar cada ficha.
- **R4.** [What’s New in Python 3.14](https://docs.python.org/3.14/whatsnew/3.14.html), [What's New in 3.13](https://docs.python.org/3.13/whatsnew/3.13.html). Novedades de versión, anotaciones, t-strings, concurrencia; comprobar versiones mínimas de características anteriores al publicar ejemplos.
- **R5.** [Python Packaging User Guide](https://packaging.python.org/en/latest/tutorials/packaging-projects/), [Writing your pyproject.toml](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/). Estructura, metadata, build backend, distribución; fijación de herramientas en punto 13.
- **R6.** [Pyodide: qué es](https://pyodide.org/en/stable/project/about.html), [release 314.0](https://blog.pyodide.org/posts/314-release/), [licencia MPL-2.0](https://github.com/pyodide/pyodide/blob/main/LICENSE). CPython WASM, ABI y licencia.
- **R7.** [Pyodide: despliegue](https://pyodide.org/en/stable/usage/downloading-and-deploying.html), [Web Worker](https://pyodide.org/en/stable/usage/webworker.html), [compatibilidad](https://pyodide.org/en/stable/usage/wasm-constraints.html). Distribución, carga y limitaciones.
- **R8.** [Pyodide: changelog](https://pyodide.org/en/stable/project/changelog.html). Release 314.0.8 de 13-11-2026, inclusión de SQLite en rama 314 y cambios de API.
- **R9.** [Paquetes de Pyodide](https://pyodide.org/en/stable/usage/packages-in-pyodide.html), [carga de paquetes](https://pyodide.org/en/stable/usage/loading-packages.html). Versiones documentadas y clases de wheels; no prueba funcional.
- **R10.** [Streams](https://pyodide.org/en/stable/usage/streams.html), [interrupción](https://pyodide.org/en/stable/usage/keyboard-interrupts.html). stdin/out/err y cancelación opcional con buffer compartido.
- **R11.** [PyScript architecture 2026.6.1](https://docs.pyscript.net/2026.6.1/user-guide/architecture/). Diferencias de alcance entre Pyodide y MicroPython como motores.
- **R12.** [Brython 3.14: instalación](https://www.brython.info/static_doc/3.14/en/install.html), [repositorio](https://github.com/brython-dev/brython). Implementación en navegador y distribución de stdlib; confirmar compatibilidad de release/licencia antes de una adopción.
- **R13.** [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [Static Assets headers](https://developers.cloudflare.com/workers/static-assets/headers/). Límite por archivo y headers de despliegue.

Para redactar D, contrastar APIs específicas con [NumPy](https://numpy.org/doc/), [pandas](https://pandas.pydata.org/docs/), [Matplotlib](https://matplotlib.org/stable/), [SciPy](https://docs.scipy.org/doc/scipy/), [SymPy](https://docs.sympy.org/), [Requests](https://requests.readthedocs.io/), [Beautiful Soup](https://www.crummy.com/software/BeautifulSoup/bs4/doc/), [Selenium](https://www.selenium.dev/documentation/) y [pytest](https://docs.pytest.org/). Estos enlaces son referencias de implementación pendientes de revisión por versión; no se presentan como pruebas ya ejecutadas.

**Fuentes adjuntas:** F01–F15 inventariadas en §1.2. La guía rectora es `guia-sdd-lenguajes.md`, §§1–8. Se revisaron índices, ediciones y secciones relevantes de los adjuntos para construir la cobertura, no cada página de los catorce libros. Las guías adicionales internas mencionadas en la guía rectora no estaban accesibles en este proyecto; no se ha inspeccionado el repositorio.

### 8.3 Evidencia de esta elaboración

Solo se documentan comprobaciones realmente hechas. No hay ejecución de Pyodide, despliegue ni tests de AllDoc en esta fase. Las pruebas de §5 y §7 son criterios de aceptación, no resultados observados. La comprobación local de los fragmentos de muestra y la semilla se registra a continuación; no sustituye las pruebas en CPython 3.14 ni en navegador.

- Entorno disponible: CPython 3.13.5 en Linux (x86_64); no era CPython 3.14. Se ejecutaron los dos fragmentos de la muestra con `python -c`: stdout `azul` y `['azul', 'verde', 'rojo']` seguido de `None`, ambos coincidentes con el resultado literal. `print([10][1])` produjo `IndexError: list index out of range`, retorno no cero.
- Semilla CSV leída con `csv.DictReader` y agregada mediante un script auxiliar: 5 productos, 8 filas, 6 IDs válidos, 1 inválida, 1 duplicada, ventas 15000, devoluciones 5700, neto 9300; categorías papelería 6100 y hogar 3200. Asserts aprobados. No se ejecutó SQLite ni pandas.
- Comprobación del Markdown: ocho secciones numeradas y 40 grupos en orden; no equivale a validación por el parser de AllDoc.
