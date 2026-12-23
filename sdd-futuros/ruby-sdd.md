# AllDoc — SDD de Ruby

**Estado:** propuesta para revisión; no inicia la implementación de ningún punto.  
**Fecha de referencia:** 29 de noviembre de 2026.  
**Identidad:** `ruby` · **Fuente prevista:** `specs/ruby.md` · **Perfil de práctica previsto:** `ruby`.

Las marcas **Fuente**, **Propuesta** y **Pendiente** distinguen, respectivamente, información sustentada, decisiones de diseño que se someten a revisión y criterios todavía no acreditados. Las referencias `[R01]` a `[R19]` se resuelven en la sección 8.

## 1. Punto de partida y alcance

### Objetivo y versión

Ruby se incorporará a Lenguajes como referencia de consulta rápida, con ejemplos pequeños, editables cuando el entorno lo permita y reproducibles desde una terminal en los demás casos. No será una reproducción de un curso ni una referencia exhaustiva de todos los métodos de la biblioteca.

**Fuente.** Ruby es un lenguaje de objetos con tipado dinámico; CRuby es una implementación del lenguaje. IRB es una consola interactiva, RubyGems administra paquetes y Bundler resuelve y fija dependencias de aplicaciones. Rails es un framework que utiliza Ruby, no una variante de su sintaxis. [R01, R07, R12, R13]

**Propuesta.** Usar Ruby 3.4.x como referencia editorial y CRuby como implementación principal. A fecha de consulta, 3.4 y 4.0 están en mantenimiento normal, 3.3 en mantenimiento de legado y 4.1 en preview. Se elige 3.4 por su continuidad con el material didáctico y la disponibilidad de un port WASI versionado; no porque 4.0 carezca de soporte. Fijar el parche exacto antes de implementar y registrar `RUBY_VERSION`, `RUBY_ENGINE`, `RUBY_PLATFORM` y la versión del paquete WASM. [R07–R10]

| Entorno o versión | Tratamiento |
| --- | --- |
| CRuby 3.4.x nativo | Contrato semántico y ejecución local de referencia. |
| CRuby 3.4.x WASI | Candidato principal para práctica integrada; no se presupone equivalencia de todas las APIs. |
| Ruby 4.0.x | Notas de compatibilidad donde cambie el ejemplo; Ruby Box y ZJIT experimentales quedan fuera del núcleo. |
| Ruby 3.3 y anteriores | Identificar diferencias relevantes en material histórico: `Fixnum`/`Bignum` frente a `Integer`, argumentos keyword separados en Ruby 3, sintaxis moderna y bibliotecas distribuidas como gems. No ofrecer instrucciones de instalación de ramas EOL. |
| JRuby, TruffleRuby, mruby | Mención de implementaciones y límites; no certificar comportamiento ni crear perfiles distintos inicialmente. |
| Rails | Puente editorial, con enlace a una futura herramienta o sección Rails. No ejecutar un servidor Rails en el panel de Ruby ni atribuir sus extensiones a Ruby core. |

Ruby 3.4 incorpora `it` como parámetro implícito de bloque y Prism como parser predeterminado; los ejemplos introductorios usarán parámetros explícitos. En 4.0 se revisarán cambios de bibliotecas, sintaxis y diagnósticos según sus notas de lanzamiento. [R08, R09]

**Requisitos del lector:** ninguno de programación para el bloque inicial; manejo básico de terminal y editor para las variantes locales. Para proyectos, instalar una versión CRuby 3.4 mantenida y confirmar `ruby -v`, `gem -v`, `bundle -v`; para IRB, `irb --version` (instalarlo si la distribución no lo incluye). En Windows indicar RubyInstaller y requisitos de Devkit solo para dependencias que lo necesiten; Linux/macOS, gestor de versiones o instalación compatible. No depender de una terminal real para los ejemplos integrados.

### Inventario del material inicial

Se recibieron la guía `guia-sdd-lenguajes.md` y un listado de seis enlaces `links-para-hacer-scrap-y-crawl.txt`; no un temario ya redactado de Ruby. La guía fija la estructura y el proceso, y las fuentes siguientes delimitan el contenido. Se intentó abrir cada enlace original.

| Material adjunto | Edición / acceso efectivo | Qué conservar, completar o separar |
| --- | --- | --- |
| [R01] Ruby en 20 minutos | Tutorial oficial en español, cuatro páginas consultadas; no declara versión de Ruby | Conservar IRB, expresiones, variables, métodos, módulos, objetos, atributos e iteración. Separar retorno de salida; precisar reapertura de clases (los métodos modificados pueden afectar instancias existentes) con prueba. Completar sintaxis, excepciones y colecciones. |
| [R02] Aprende a programar, RubySur | Sitio original no respondió; recuperada introducción del repositorio y tutorial original de Chris Pine (versión web circa 2004); índice traducido no recuperado | Preservar progresión numérica → texto → variables → control → colecciones → objetos → bloques; dividir cada tema en fichas consultables. Actualizar sintaxis histórica con R07. No se afirma haber leído todos los capítulos traducidos. |
| [R03] Introducción a Rails, RubySur | Sitio original 502 y repositorio alternativo no recuperado; edición no determinada | Mantener como fuente pendiente del futuro puente Rails. No derivar sintaxis ni versiones de esta fuente inaccesible. |
| [R04] Ruby tutorial (Wikidot) | No accesible por HTTP ni HTTPS; edición y temario sin verificar | Pendiente de recuperación y comparación en punto 1; no asignar capítulos inventados. |
| [R05] Guía de estilos ES-LA | Archivo original excedió límite de lectura; copia raw no recuperada. Consultada guía comunitaria en inglés como sustituto explícito | Convenciones en todas las fichas y grupo Calidad: sangría, nombres, bloques, métodos, excepciones. No tratar convenciones como requisitos de sintaxis ni atribuirlas a la traducción no leída. |
| [R06] Guías de Rails ES | Índice consultado, edición Edge `16359ac`, notas históricas hasta 7.2 | Usar el mapa MVC, Active Record, validaciones, migraciones, rutas y vistas para el puente. Contrastar cualquier comando con guías oficiales de la versión de Rails elegida [R13]. |

**Complementos:** referencia de sintaxis y clases de CRuby [R07], notas de versión [R08–R09], ruby.wasm [R10–R11], RubyGems [R12] y herramientas de edición/despliegue [R14–R18]. Añaden temas necesarios no acreditados por los tutoriales: Hash, `Enumerable`, argumentos keyword, pattern matching, excepciones, carga de archivos, pruebas, dependencias, concurrencia y compatibilidad.

**Límite:** no se dispone aquí de `sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md` ni `practice-runtime-deployment.md` como archivos independientes. Se conserva lo que la guía adjunta describe; el punto 1 cotejará contratos y rutas reales del repositorio antes de fijarlos definitivamente.

## 2. Temario y dependencias

**Propuesta.** Bloque A: fundamentos para escribir programas autocontenidos (primera publicación de contenido). B: Ruby idiomático y orientación a objetos. C: archivos, bibliotecas, proyectos y calidad. D: temas avanzados y puente al ecosistema. No se condiciona la publicación de apuntes a la disponibilidad del runtime WASM.

El árbol enumera fichas, no secciones genéricas a desarrollar sin delimitación. En cada fila, `Título (clave)` representa una ficha independiente. Todos los grupos incluyen como primera ficha **Definición (`definicion`)**, omitida en la columna «Fichas siguientes» solo para evitar repetición. Las claves son relativas al grupo; la identidad completa incorpora `ruby/<grupo>/<ficha>`. Los prerrequisitos son claves de grupos anteriores; no obligan a seguir un curso lineal.

| Grupo (clave) | Bloque | Prerrequisitos | Fichas siguientes, en orden |
| --- | --- | --- | --- |
| Introducción (`introduccion`) | A | — | Ruby y CRuby (`ruby-y-cruby`); Instalación y versión (`instalacion`); IRB (`irb`); Archivo .rb y CLI (`archivo-rb`); `puts`, `print` y `p` (`salida`); Comentarios (`comentarios`); Convenciones de nombres (`nombres`). |
| Variables y objetos (`variables-objetos`) | A | introduccion | Asignación (`asignacion`); Variables locales (`variables-locales`); Constantes (`constantes`); Tipado dinámico (`tipado-dinamico`); `class` e `is_a?` (`tipo-objeto`); `nil`, `true` y `false` (`nil-booleanos`); Identidad y referencias (`identidad-referencias`); Conversión explícita (`conversiones`). |
| Números (`numeros`) | A | variables-objetos | `Integer` (`integer`); `Float` (`float`); Aritmética y división (`aritmetica`); Potencia y módulo (`potencia-modulo`); Redondeo (`redondeo`); `Math` (`math`); `Rational` y `Complex` (`rational-complex`). |
| Cadenas (`cadenas`) | A | variables-objetos, numeros | Comillas e interpolación (`interpolacion`); Literales `%q`, `%Q` y heredoc (`literales-cadenas`); `length` y `bytesize` (`longitud`); Índices y porciones (`porciones`); Concatenación (`concatenacion`); `split` (`split`); `strip` (`strip`); `sub` y `gsub` (`sustitucion`); Mayúsculas y minúsculas (`mayusculas`); `include?`, `start_with?`, `end_with?` (`busqueda-texto`); Formato (`formato`); Mutación y `freeze` (`mutacion`); Encoding y UTF-8 (`encoding`). |
| Símbolos (`simbolos`) | A | cadenas | Literales `:nombre` (`literales-simbolo`); `to_sym` y `to_s` (`conversion-simbolos`); Símbolos como claves (`claves-simbolo`). |
| Operadores (`operadores`) | A | variables-objetos, numeros | `==`, `eql?`, `equal?` (`igualdad`); Comparaciones y `<=>` (`comparacion`); `&&`, `||`, `!`, `and`, `or`, `not` (`logicos`); Precedencia (`precedencia`); `+=`, `||=`, `&&=` (`asignacion-compuesta`); Navegación segura `&.` (`navegacion-segura`); Operadores bit a bit (`bits`). |
| Condicionales (`condicionales`) | A | operadores | `if`, `elsif`, `else` (`if`); `unless` (`unless`); Modificadores (`modificadores`); `?:` (`ternario`); `case` / `when` (`case-when`); Valor de una expresión condicional (`valor-condicional`). |
| Rangos y bucles (`rangos-bucles`) | A | condicionales | Rangos inclusivos y exclusivos (`range`); `cover?` e `include?` (`pertenencia-rango`); `while` (`while`); `until` (`until`); `for` (`for`); `loop` (`loop`); `break` (`break`); `next` (`next`); `redo` (`redo`). |
| Arrays (`arrays`) | A | rangos-bucles, cadenas | Literales y `%w` / `%i` (`literales-array`); Índices y `fetch` (`acceso-array`); `push`, `<<`, `pop` (`push-pop`); `shift`, `unshift` (`shift-unshift`); `insert`, `delete`, `delete_at` (`modificar-array`); `length`, `empty?` (`tamano-array`); `include?` (`include-array`); `join` (`join`); `flatten` (`flatten`); `uniq` (`uniq`); Unión, intersección y diferencia (`operaciones-array`); Desestructuración (`desestructuracion`). |
| Hashes (`hashes`) | A | arrays, simbolos | Literales y `=>` (`literales-hash`); Acceso y `fetch` (`fetch`); `key?` (`key`); `keys` y `values` (`keys-values`); `dig` (`dig`); `merge` y `merge!` (`merge`); `delete` (`delete`); Valores por defecto (`default-hash`); Transformación de claves y valores (`transformaciones-hash`). |
| Métodos (`metodos`) | A | hashes, condicionales | `def` y llamada (`def`); Retorno implícito y `return` (`return`); Parámetros opcionales (`parametros-opcionales`); `*args` (`splat`); Keyword arguments (`keyword-arguments`); `**kwargs` (`keyword-rest`); Paso de argumentos (`paso-argumentos`); Alcance local (`alcance-metodo`); Predicados `?` y métodos `!` (`predicados-bang`). |
| Bloques y funciones (`bloques`) | B | metodos, arrays | `{ }` y `do…end` (`sintaxis-bloques`); Parámetros y alcance (`parametros-bloque`); `yield` (`yield`); `block_given?` (`block-given`); `&block` (`captura-bloque`); `Proc` (`proc`); `lambda` (`lambda`); `return` en Proc y lambda (`retorno-proc-lambda`); Closures (`closures`); `&:metodo` (`symbol-to-proc`); `_1` e `it` (`parametros-implicitos`). |
| Enumerable e iteradores (`enumerable`) | B | bloques, hashes | `each` (`each`); `times`, `upto`, `downto` (`iteradores-numericos`); `each_with_index` (`each-with-index`); `map` (`map`); `select` (`select`); `reject` (`reject`); `filter_map` (`filter-map`); `find` (`find`); `reduce` / `inject` (`reduce`); `sum` (`sum`); `count` y `tally` (`count-tally`); `any?`, `all?`, `none?`, `one?` (`predicados-coleccion`); `sort` y `sort_by` (`sort`); `group_by` (`group-by`); `partition` (`partition`); `zip` (`zip`); `Enumerator` (`enumerator`); `lazy` (`lazy`). |
| Clases y objetos (`clases-objetos`) | B | metodos, bloques | `class`, `new`, `initialize` (`clase-inicializacion`); Variables de instancia (`variables-instancia`); `attr_reader`, `attr_writer`, `attr_accessor` (`atributos`); Métodos de instancia (`metodos-instancia`); `self` y métodos de clase (`self-metodos-clase`); Variables de clase y globales (`variables-clase-globales`); `public`, `private`, `protected` (`visibilidad`); Herencia (`herencia`); `super` (`super`); Polimorfismo y duck typing (`duck-typing`); `Struct` y `Data` (`struct-data`); Reapertura de clases (`reapertura`); `dup` y `clone` (`copias`). |
| Módulos y mixins (`modulos`) | B | clases-objetos, enumerable | `module` (`module`); Namespaces y `::` (`namespaces`); `include` (`include`); `extend` (`extend`); `prepend` (`prepend`); `ancestors` y resolución de métodos (`ancestors`); `module_function` (`module-function`); Implementar `Enumerable` (`implementar-enumerable`); `Comparable` (`comparable`). |
| Excepciones (`excepciones`) | B | clases-objetos, condicionales | Jerarquía y `StandardError` (`jerarquia`); `raise` (`raise`); `begin` / `rescue` (`rescue`); `else` / `ensure` (`ensure`); `retry` (`retry`); Excepciones propias (`excepciones-propias`); `SyntaxError`, `NameError`, `NoMethodError`, `ArgumentError`, `TypeError` (`diagnosticos`). |
| Expresiones regulares (`regex`) | B | cadenas, bloques | Literales `Regexp` (`regexp`); `=~`, `match` y `match?` (`match`); Clases, anclas y cuantificadores (`patrones`); Capturas y nombres (`capturas`); Opciones (`opciones`); Sustituciones y `scan` (`scan-sustituciones`); Timeout y patrones costosos (`timeout-regex`). |
| Pattern matching (`pattern-matching`) | B | arrays, hashes, condicionales, metodos | `case` / `in` (`case-in`); Patrones de array y hash (`patrones-estructurales`); Variables, pin `^` y guards (`pin-guards`); `=>` y `in` (`asignacion-patron`); `deconstruct` y `deconstruct_keys` (`deconstruct`). |
| Entrada, archivos y carga (`archivos`) | C | excepciones, metodos | `gets` y STDIN (`gets-stdin`); `ARGV` (`argv`); `File.read` y `File.write` (`file-read-write`); `File.open` y bloque (`file-open`); `Dir` y rutas (`dir-rutas`); `IO` y streams (`io`); `require` (`require`); `require_relative` (`require-relative`); `load` (`load`); `__FILE__` y `$PROGRAM_NAME` (`punto-entrada`). |
| Biblioteca estándar (`biblioteca-estandar`) | C | archivos, enumerable, regex | Core vs stdlib y gems (`core-stdlib`); `JSON` (`json`); `CSV` (`csv`); `Date` (`date`); `Time` (`time`); `Set` (`set`); `BigDecimal` (`bigdecimal`); `StringIO` (`stringio`); `Pathname` (`pathname`); `ERB` (`erb`); `Net::HTTP` (`net-http`). |
| Proyectos y dependencias (`proyectos`) | C | archivos, biblioteca-estandar | Estructura de proyecto (`estructura`); RubyGems y `gem` (`rubygems`); `Gemfile` (`gemfile`); `bundle install` (`bundle-install`); `Gemfile.lock` (`gemfile-lock`); `bundle exec` (`bundle-exec`); Gems propias y gemspec (`gemspec`); Plataformas y extensiones nativas (`extensiones-nativas`). |
| Calidad y pruebas (`calidad`) | C | proyectos, excepciones | Convenciones idiomáticas (`estilo`); `ruby -c` y warnings (`sintaxis-warnings`); Minitest (`minitest`); RSpec (`rspec`); TDD (`tdd`); RuboCop (`rubocop`); Debug y backtrace (`debug`); RBS y comprobación externa (`rbs`). |
| Ruby avanzado (`avanzado`) | D | modulos, excepciones, calidad | `respond_to?` y `public_send` (`reflexion`); `define_method` (`define-method`); `method_missing` y `respond_to_missing?` (`method-missing`); Singleton methods (`singleton-methods`); `alias` y `undef` (`alias-undef`); Refinements (`refinements`); `Fiber` (`fiber`); `Thread` y `Mutex` (`thread-mutex`); `Ractor` (`ractor`); `Process` (`process`); `GC` y límites de rendimiento (`gc`). |
| Ecosistema web (`ecosistema-web`) | D | proyectos, calidad, modulos | Ruby frente a Rails (`ruby-vs-rails`); Rack y HTTP (`rack-http`); MVC y rutas (`mvc-rutas`); Active Record y migraciones (`active-record`); Validaciones (`validaciones`); Action View y ERB (`action-view`); Crear una aplicación local (`aplicacion-rails`). |
| Ejercicio integrador (`ejercicio-integrador`) | B/C | enumerable, clases-objetos, excepciones; archivos y proyectos para extensión C | Informe de pedidos en memoria (`informe-pedidos`); Modelado y validación (`modelo-pedidos`); Exportación y pruebas (`exportacion-pruebas`, C). |

**Dependencias editoriales específicas:** los bloques se publican en el orden A → B → C → D; la parte B del ejercicio se publica al cerrar B, aunque el grupo se muestre al final del árbol. Las fichas `each` y `map` se pueden enlazar desde Arrays sin duplicarlas. El bucle `loop` introduce un bloque mínimo y enlaza al grupo Bloques. `Math`, `Set`, `Pathname`, `Data`, argumentos keyword y parámetros implícitos se documentan con la versión aplicable, no con sintaxis inferida de tutoriales antiguos. [R07–R09, R19]

**Reglas de precisión:** `0` y `""` son truthy; `||=` no equivale a «solo si nil»; `!` es convención de nombres, no garantía de mutación; una constante puede reasignarse con warning; `Hash#[]` y `fetch` difieren ante claves ausentes; `Hash.new([])` puede compartir el mismo objeto; `Proc` y `lambda` difieren en aridad y retorno; `rescue` sin clase captura `StandardError`, no toda `Exception`. Cada una requiere una prueba pequeña, sin depender de salidas `inspect` con direcciones de memoria. [R07, R19]

## 3. Contrato editorial y navegación

### Fuente y representación

**Propuesta:** un único `specs/ruby.md`, versionado, codificación UTF-8. `##` grupo, `###` ficha, `####` ejemplo; cada grupo declara clave y primera ficha Definición. Cada ficha declara **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** si aporta una distinción. En ejemplos: identificador estable, objetivo, código en fence `ruby` o comandos `bash`, requisitos, resultado esperado y modalidad. Las rutas y el catálogo se generan desde esta fuente, no por listas duplicadas manuales.

El siguiente fragmento es la muestra del contrato, no un archivo de implementación. La representación exacta de metadatos de ejemplo se confirmará con el parser existente de AllDoc (punto 1); no se añade una sintaxis paralela sin comprobarlo.

````markdown
## Enumerable e iteradores

**Clave:** enumerable

### Definición

**Clave:** definicion

**Definición:** `Enumerable` reúne operaciones de recorrido y transformación para objetos que implementan `each`.

**Búsqueda:** enumerable, iterador, colección, recorrido, each

**Para recordar:** Los métodos se apoyan en el recorrido del objeto; el tipo de resultado depende de la operación.

### map

**Clave:** map

**Definición:** `map` devuelve un array con el valor producido por el bloque para cada elemento.

**Búsqueda:** map, collect, transformar, proyección, recorrer array

**Para recordar:** `map` crea una colección de resultados; `each` se usa principalmente para recorrer.

**Nota:** Sin bloque, `map` devuelve un `Enumerator`. `map!` es una variante de `Array` que modifica el receptor.

#### Transformar cantidades

**Clave:** transformar-cantidades

**Objetivo:** duplicar cada cantidad y conservar el array original.

**Requisitos:** CRuby 3.4.x; sin dependencias externas. Candidato WASI pendiente.

```ruby
cantidades = [2, 0, 5]
p cantidades.map { |cantidad| cantidad * 2 }
p cantidades
```

**Resultado esperado:** stdout:

```text
[4, 0, 10]
[2, 0, 5]
```

**Acción:** Ejecutar en tu entorno (`ruby main.rb`).
````

Fuente semántica de la muestra: [R19]. Esta muestra se ejecutó localmente en CRuby 3.3.8; no constituye certificación para 3.4 ni WASI (evidencia en sección 8).

### Navegación y búsqueda

- Base `/apuntes/lenguajes/ruby/`; propuesta de URL de grupo `/apuntes/lenguajes/ruby/enumerable/` que resuelve a Definición según convención existente, y de ficha `/apuntes/lenguajes/ruby/enumerable/map/`. Si AllDoc utiliza anclas o segmentos distintos, preservar el contrato real y registrar la correspondencia antes de publicar.
- Árbol Lenguajes → Ruby → grupo → ficha; grupos inicialmente contraídos. Visita directa a `map` despliega Ruby y Enumerable, activa la ficha y permite volver sin expandir ramas ajenas. Recientes y favoritos comparten clave estable con búsqueda y panel; si Ruby aparece en otra área no se crean duplicados.
- Indexar nombres visibles, claves, sintaxis y aliases (`collect` → `map`, `inject` → `reduce`), términos españoles e ingleses, puntuación significativa (`&.`, `||=`, `[]`, `?`, `!`, `::`) y clases de error (`NoMethodError`, `SyntaxError`). No inventar códigos numéricos de diagnóstico.
- Pruebas: ruta directa y recarga, historial atrás/adelante, sin resultados duplicados, claves válidas y únicas por padre, búsqueda por alias, símbolo y error, favoritos/recientes recuperados. Comprobar accesibilidad de grupos y estado activo.

### Política de ejemplos

Cada ejemplo tiene archivos o texto autocontenido, requisitos declarados, resultados verificables y clasificación de entorno por variante. Diferenciar `stdout`, `stderr`, valor retornado y valor mostrado por IRB: no simular el prompt `=>` para un script. Fijar entrada, orden con `sort` si es necesario, fechas ISO/UTC y semilla `Random.new(...)` solo cuando haga falta; comprobar propiedades en resultados aleatorios dependientes de versión. Evitar timestamps, direcciones de objetos y trazas de memoria exactas. En errores intencionales identificar clase, archivo y línea cuando exista, fragmento estable de mensaje y solución; los textos completos de error pueden cambiar con Ruby/Prism. Registrar resultado de referencia frente al observado.

## 4. Datos, archivos y proyectos

### Modelo de práctica

**Propuesta:** Ruby no necesita una base de datos compartida para sus fichas. Cada programa se ejecuta desde cero con sus propios datos. Para colecciones y el ejercicio integrador se reutiliza una semilla conceptual, incluida literalmente en los ejemplos que la necesiten. No añadir la pestaña Datos al bloque A ni una dependencia oculta de una semilla global. Cuando haya archivos de entrada o STDIN habilitados, mostrar **Datos** encima del editor y declarar qué archivo/entrada utiliza el programa; el texto de los ejemplos sigue siendo autosuficiente en el entorno local.

Semilla propuesta (pedidos, importes en centavos de MXN; sin fechas del sistema ni floats monetarios):

```ruby
pedidos = [
  { id: 1, cliente: 'Ana', categoria: :libros, importe: 12000, estado: :pagado },
  { id: 2, cliente: 'Luis', categoria: :papeleria, importe: 3500, estado: :pendiente },
  { id: 3, cliente: 'Ana', categoria: :papeleria, importe: 8000, estado: :pagado },
  { id: 4, cliente: 'Sol', categoria: :libros, importe: 0, estado: :pagado },
  { id: 5, cliente: nil, categoria: :libros, importe: 4500, estado: :cancelado }
]
```

Entidades: pedido (`id: Integer` único, `cliente: String | nil`, `categoria: Symbol`, `importe: Integer` no negativo, `estado: Symbol` de un conjunto conocido). Cliente es un nombre, no una relación a otra tabla. Casos de borde: importe cero, cliente repetido, cliente ausente, estados excluidos, conjunto vacío y pedidos inválidos de prueba (id repetido, importe negativo y estado desconocido). Las fichas introductorias usan subconjuntos sencillos; no introducen símbolos o bloques antes de explicarlos.

| Operación | Resultado de referencia | Fichas |
| --- | --- | --- |
| Filtrar pagados | IDs `[1, 3, 4]` | `select`, `map` |
| Sumar pagados | `20000` | `sum`, `reduce` |
| Agrupar importes de pagados | libros `12000`, papelería `8000` | `group_by`, `transform_values` |
| Contar estados | pagado `3`, pendiente `1`, cancelado `1` | `tally` |
| Buscar cliente ausente | ID `5` | `find`, `nil?` |
| Lista vacía | total `0`, sin grupos | `sum`, `group_by` |
| Rechazar importe negativo | `ArgumentError` con mensaje estable propio | `raise`, clases |

### Ejercicio integrador: informe de pedidos

Entrega B: añadir la semilla anterior al inicio de `main.rb`, filtrar pagados, agrupar, imprimir total y subtotales ordenados; después sustituir el hash de entrada por objetos `Pedido` con validación y mantener la misma salida. Implementar un módulo de informes que acepte cualquier colección enumerable; comprobar cero, vacío y datos inválidos. Sin gems ni entrada interactiva; ejecución local con `ruby main.rb`, candidato integrado únicamente tras acreditar sus APIs.

```ruby
pagados = pedidos.select { |pedido| pedido[:estado] == :pagado }
puts "Total: #{pagados.sum { |pedido| pedido[:importe] }}"
pagados.group_by { |pedido| pedido[:categoria] }.sort_by { |categoria, _| categoria.to_s }.each do |categoria, grupo|
  puts "#{categoria}: #{grupo.sum { |pedido| pedido[:importe] }}"
end
```

Resultado esperado:

```text
Total: 20000
libros: 12000
papeleria: 8000
```

Entrega C: exportar el informe a JSON y CSV, leer una copia local de la semilla, manejar errores de lectura y datos inválidos, probar el cálculo con Minitest. Mantener importes enteros; el formato monetario es una transformación de presentación separada.

### Archivos y ejecución local

Las rutas siguientes son relativas al directorio de cada ejemplo; no constituyen cambios ya aplicados al repositorio. Cada ficha de proyecto incluirá el contenido de los archivos propios, comandos, versiones y dependencias. Archivos generados por herramientas se reproducen con los comandos declarados.

| Proyecto | Archivos y finalidad | Preparación y ejecución desde raíz | Resultado esperado |
| --- | --- | --- | --- |
| Script | `main.rb`, código editable | `ruby -c main.rb`; `ruby main.rb` | `Syntax OK`, luego salida de la ficha |
| STDIN y argumentos | `main.rb`: lee `ARGV` o `STDIN.gets`; `datos.txt`: texto UTF-8 `Ana` con salto de línea | `ruby main.rb Ana` o `ruby main.rb < datos.txt` (shell compatible); documentar alternativa PowerShell | saludo `Hola, Ana`; EOF tratado sin excepción imprevista |
| Carga modular | `main.rb`: `require_relative 'lib/saludo'` y `puts Saludo.texto('Ana')`; `lib/saludo.rb`: módulo con método `self.texto` que devuelve `"Hola, #{nombre}"` | `ruby main.rb` | `Hola, Ana` |
| Informe | `main.rb`: punto de entrada; `lib/pedido.rb`: clase validada; `lib/informe.rb`: operaciones; `data/pedidos.json`: semilla JSON con claves y estados como cadenas; `test/informe_test.rb`: aserciones; `Gemfile`, `Gemfile.lock`: dependencias fijadas | Instalar Ruby/Bundler; `bundle install`; `bundle exec ruby main.rb`; `bundle exec ruby -Ilib test/informe_test.rb` | total `20000`, subtotales, pruebas sin fallos; JSON/CSV en `out/` |
| Gem | `all_doc_saludo.gemspec`: nombre, versión, archivos y dependencias; `lib/all_doc_saludo.rb`: API; `test/`: pruebas | `gem build all_doc_saludo.gemspec`; instalar el `.gem` generado en entorno local de práctica; `ruby -r all_doc_saludo -e 'puts AllDocSaludo.texto("Ana")'` | paquete construido y `Hola, Ana` |
| Rails (puente local) | Proyecto `pedidos_web/`; `Gemfile.lock`, `config/routes.rb`, controlador, modelo, migración, vistas y tests | Desde padre, instalar una versión compatible y fijada de Rails, `rails new pedidos_web -d sqlite3`; entrar en `pedidos_web`; `bin/rails generate scaffold Pedido cliente:string importe:integer`; `bin/rails db:migrate`; `bin/rails test`; `bin/rails server`; visitar `/pedidos` en localhost | aplicación local lista, formularios y persistencia de pedidos; pruebas verdes tras incorporar validación de importe no negativo |

En C se fijan versiones exactas de Minitest, RSpec, RuboCop, RBS y herramientas adicionales según cada ejemplo; no asumir que están preinstaladas. En Rails se propone rama 8.1.x compatible con CRuby 3.4, pendiente de elegir parche y validar la matriz oficial antes de publicar el ejemplo; el scaffold es un punto de partida, no prueba de que la validación esté hecha. [R12, R13]

### Estado y reinicio

- Persisten borradores por `perfil/ficha/ejemplo`, entrada editada y selección de ejemplo cuando sea aplicable. No persisten variables Ruby, clases, gems cargadas, descriptores, archivos temporales ni resultados como si fueran de la nueva revisión.
- Cada ejecución recibe copia del código y de sus datos, filesystem efímero si se admite y STDIN finito. Cambiar de ficha conserva borradores, no una sesión IRB global. «Restaurar ejemplo» recupera código y datos originales previa confirmación si hay cambios; «Reiniciar entorno» cancela ejecución, libera runtime y conserva borrador. Recarga del sitio recupera borrador, no estado de VM.
- La VM es nueva en cada ejecución (puede reutilizarse un `WebAssembly.Module` compilado, nunca su memoria/instancia). Una futura modalidad REPL con estado exigiría otro contrato explícito; no se incorpora implícitamente al panel.

## 5. Ejecución y alternativas de navegador

### Evaluación de motores

**Fuente:** ruby.wasm distribuye CRuby para WASI Preview 1 (`wasm32-unknown-wasip1`) y también documenta un destino Emscripten. Tiene builds `minimal` y `full`; el primero omite extensiones estándar como JSON, YAML y StringIO. Los paquetes de navegador versionados incorporan interoperabilidad JS. El proveedor indica ausencia de APIs de hilos y red en su build WASI. La capacidad del host JS de realizar operaciones de red es una cuestión distinta y debe restringirse. [R10, R11]

| Motor | Versión, semántica y APIs | Carga, licencia y limitaciones | Decisión |
| --- | --- | --- | --- |
| ruby.wasm WASI sin puente JS accesible al código | CRuby 3.4, build WASIp1 precompilado; perfil minimal o full; adaptador WASI con FS virtual y salida controlados. Evaluar ejecutar `/practice/main.rb` con argv y stdin por corrida | Medir `.wasm`, biblioteca empaquetada, shim y memoria; sin hilos/red nativos según proveedor; no acceso a extensiones `.so` de escritorio. ruby.wasm MIT y CRuby licencia Ruby o BSD-2-Clause, más dependencias | Primera opción de aislamiento. Confirmar imports reales y que `require 'js'` no pueda obtener capacidades del host. |
| ruby.wasm npm `@ruby/3.4-wasm-wasi` + `@ruby/wasm-wasi` | Candidato de partida `2.10.1` de paquetes, verificar parche CRuby que incluye. API de VM capaz de evaluar texto Ruby mediante `eval`; permite JS interop en builds correspondientes | Mayor superficie de ataque si Ruby puede acceder a JS global. No usar script tag del tutorial directamente en AllDoc. Confirmar licencias y perfil de stdlib; carga/memoria por medir | Alternativa si la API es útil y se demuestra aislamiento equivalente. No integrar si permite `fetch`, almacenamiento, mensajería sin control u otras capacidades. |
| ruby.wasm Emscripten | Paquete HEAD documentado como poco probado por el proveedor; requiere fijar versión y runtime JS | APIs y comportamiento diferentes, tamaño y CSP pendientes. Licencias de Ruby, port y toolchain | No priorizar frente a WASI estable. |
| Opal | Compila Ruby a JavaScript; compilador disponible para navegador; implementaciones propias de corelib y stdlib. Fijar versión si se investiga | MIT (verificar licencia de artefactos concretos); diferencias semánticas frente a CRuby y generación de JS ejecutable, revisar CSP. No asumir compatibilidad de gems nativas o I/O | Alternativa de investigación, no sustituto silencioso ni criterio de referencia de CRuby. |
| Playground público | TryRuby usa ruby.wasm según proveedor; otros requieren verificar si ejecutan localmente o en servidor | Depende del sitio y su política; no comparte borradores ni aislamiento con AllDoc | Referencia externa opcional; no acredita el botón integrado. |
| CRuby nativo | 3.4.x fijado, biblioteca estándar y gems según proyecto, con capacidades del SO | Instalación del lector; Ruby/BSD-2-Clause y licencias de dependencias | Base para todas las fichas, incluidos los casos fuera de WASM. |

Referencias de opciones: [R10, R11, R15, R16]. No se han descargado los artefactos ni ejecutado estos motores en navegador durante este SDD. No se declaran tamaños, rendimiento, compatibilidad de librerías o límites reales no medidos.

### Matriz de cobertura por familia y variante

En la fecha del SDD todos los ejemplos se rotulan **Ejecutar en tu entorno**. Solo las variantes que superen las pruebas del punto 5 y la integración posterior cambian a **Probar este ejemplo**; conservar instrucciones locales para ambas. Una marca de candidato no equivale a implementación.

| Familia / variante | Requisitos | Evidencia navegador | Acción prevista tras pruebas | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| A: literales, variables, números, cadenas, símbolos, condicionales, arrays, hashes, métodos | CRuby core, stdout | Candidato | Probar si verde | Resultados y errores; Unicode y división; ejecución de código editado |
| B: bloques, Enumerable, clases, módulos, excepciones, patrones, regex | CRuby core | Candidato | Probar si verde | Aridad/retorno, lookup, regexp timeout, excepciones, sin contaminación |
| IRB, opciones CLI y configuración del sistema | IRB/CLI local | No comprobado | Entorno propio | Comandos y salida; distinguir REPL de script |
| `gets` de entrada fija, ARGV | WASI stdin/argv finitos | Candidato condicionado | Probar si verde | EOF, encoding, args, sin diálogo bloqueante |
| `gets` interactivo ilimitado | Terminal interactiva | No incluido | Entorno propio | Procedimiento y entrada esperada |
| `File`, `Dir`, `require_relative`, `load` de archivos propios | FS virtual efímero + manifiesto explícito | Candidato condicionado | Probar solo con archivos virtuales acreditados | Lectura/escritura, limpieza, cwd, traversal, archivos múltiples |
| Acceso al filesystem real, procesos, comandos de shell, red (`Net::HTTP`), sockets | SO, servicios | No admitido en perfil propuesto | Entorno propio | Comando local, servicio de prueba, errores de conexión |
| JSON, CSV, Date, Set, BigDecimal, StringIO, Pathname, ERB | Gem/stdlib exacta; posiblemente full o preempaquetado | No probado por librería | Probar solo librerías en allowlist de builds verificados | `require`, versión, resultado, disponibilidad offline; ERB tratado como texto |
| Time y aleatoriedad | Reloj/semilla controlados o comprobación de propiedad | Candidato condicionado | Probar si verde | UTC, propiedades no frágiles, límites de host |
| Gemfile, instalación de gems, Bundler, extensiones nativas | Herramientas, red o paquete de plataforma | No incluido inicialmente | Entorno propio | Lockfile, plataforma, `bundle exec` |
| Minitest/RSpec, RuboCop, RBS, debug | Gems/herramientas declaradas | Local inicialmente | Entorno propio; futura prueba para gem empaquetada | Versiones, salida, código de salida y dependencias |
| Reflexión, metaprogramación, refinements | CRuby core | Candidato condicionado | Probar si verde | Independencia de VM, límites de recursos, casos negativos |
| Fiber, Thread/Mutex, Ractor, Process, GC | Runtime y capacidades específicas | Fiber/GC candidatos por separado; hilos/procesos no acreditados | Local salvo variante verificada | Semántica, memoria, no extrapolar de Fiber a Thread/Ractor |
| Ejercicio integrador memoria | Core, semilla inline | Candidato | Probar si verde | Totales, cero, vacío, cambio de importe |
| Ejercicio integrador archivos y pruebas | FS y gems | No acreditado | Entorno propio inicialmente | Exportación, tests y aislamiento |
| Rails, Rack con servidor, Active Record con SQLite nativo | Gems, servidor, filesystem, DB | Fuera del perfil | Entorno propio | Inicio, petición local, migraciones, validación y persistencia |

### Prueba técnica acotada (punto 5)

Objetivo: decidir si el texto editado, y no una demo precompilada, se ejecuta realmente en el navegador del lector, bajo las restricciones de AllDoc.

1. Fijar artefacto y hashes; crear página/worker mínimo en el origen de práctica, con el mismo CSP y protocolo de carga del despliegue real. Probar preferentemente build sin puente JS. Registrar perfil, WASI shim, browser, OS, versión de CRuby y plataforma. El adaptador recibe `source`, no una colección de resultados predefinidos.
2. Enviar `puts 6 * 7`; esperar `42\n`. Cambiar a `puts 6 * 8`; esperar `48\n` sin recompilar el sitio ni consultar servidor de ejecución. Ejecutar `puts RUBY_VERSION` y registrar versión observada. Probar stderr con `warn 'aviso'` y `exit 3` con estado de salida no cero.
3. Enviar `def incompleto(` para un `SyntaxError` real; enviar `nil.metodo_inexistente` para `NoMethodError`. Registrar clase, mensaje, archivo/línea si los ofrece el motor. Volver a ejecutar un programa válido y comprobar que no hay salida antigua. Si usa CLI WASI, registrar código de salida real; si usa VM `eval`, no inventar exit code cuando la API no lo proporcione.
4. Cargar y compilar recursos estáticos, bloquear la red (no basta ocultar la interfaz), ejecutar una edición nueva y un error nuevo. Registrar cero peticiones posteriores; «offline después de cargar» no promete arranque offline tras recargar o expulsar caché.
5. Ejecutar bucle infinito y salida excesiva; cancelar/limitar desde host y recuperar borrador. Probar modificación de `String`, globals y filesystem entre corridas; verificar aislamiento. Probar intento de `require 'js'`, acceso a `fetch`, `importScripts`, storage, otros orígenes, lectura de rutas no montadas y mensajes falsos. No se habilita ejecución si el invitado puede escapar de la interfaz de capacidades prevista.
6. Acreditar compatibilidad básica en Chromium/Chrome, Firefox y Safari (incluir iOS Safari y Android Chrome si forman parte del soporte de AllDoc). Registrar versión exacta, equipo y red; no sustituir evidencia Safari por emulación Chromium.
7. Medir bytes sin comprimir por archivo, transferencia con caché fría/caliente, tiempo de descarga, compilación, instanciación y primera salida, p50/p95 de al menos 10 corridas por entorno, memoria máxima observable (WASM + host si se puede medir), límites y fallos de recuperación. Registrar cuando una métrica no esté disponible. Comparar minimal/full y coste de repetir instancias.

Umbrales propuestos para decidir el alcance, no medidas: timeout de ejecución 5 s (separado de preparación 30 s), stdout+stderr combinados 64 KiB, código 64 KiB, entrada total 256 KiB, máximo de memoria WASM objetivo 128 MiB si el módulo y el host permiten imponerlo; si no hay mecanismo verificable de límite, revisar el diseño antes de ofrecer código libre. No prometer rendimiento mínimo sin mediciones; objetivo inicial primera salida caliente < 2 s en escritorio de referencia, fría < 15 s con red registrada. Revisar en móvil sin aumentar límites automáticamente.

### Hosting y licencias

AllDoc permanece en Cloudflare Pages; runtime en origen de práctica independiente servido por Workers Static Assets. Propuesta de rutas de artefactos `ruby/<version-runtime>/<hash>/...` y manifest con versión, target, perfil, tamaño, SHA-256, URL relativa, licencia y dependencias. No CDN de terceros en ejecución, no servicio de compilación ni envío del código del lector. Recursos con MIME `application/wasm` y JS/JSON correspondientes, caché inmutable solo para URLs con hash; manifest con estrategia de actualización compatible con versión de interfaz.

Cloudflare documenta límite de 25 MiB por archivo estático; medir el WASM real sin comprimir antes del despliegue. [R17] Si excede, elegir minimal o build reducido; estudiar fragmentación reconstruida con verificación de integridad y memoria, solo si el contrato de despliegue lo admite. No cambiar a R2/CDN ni a ejecución remota sin decisión explícita. Los límites de memoria del Worker de Cloudflare no son los del Web Worker del navegador.

El origen de práctica no contiene cookies, credenciales ni almacenamiento de AllDoc. CORS solo a orígenes necesarios para carga, sin credenciales; evitar usar un worker remoto directo si el navegador exige mismo origen para su script inicial: alojar runner/worker en el origen aislado con puente existente. CSP restrictiva por contexto (`default-src 'none'` como punto de partida, `script-src`/`worker-src`/`connect-src` mínimos; `wasm-unsafe-eval` solo donde sea necesario y compatible, nunca ampliar indiscriminadamente a `unsafe-eval`). Bloquear red de ejecución y navegación del invitado. Confirmar sandbox de iframe/Worker según el contrato existente; no relajar COOP/COEP ni habilitar `SharedArrayBuffer` por anticipado. [R18]

Distribuir avisos de MIT del port, licencia Ruby/BSD y avisos de librerías/shim, fuentes o indicaciones requeridas por sus licencias. Generar inventario de terceros del artefacto real, verificar actualizaciones de seguridad y reconstrucción. [R15]

## 6. Integración con el editor de AllDoc

### Panel contextual

Reutilizar el panel y registro de perfiles de práctica, no crear un segundo playground. La ficha abre el panel con el ejemplo identificado por clave; si existe borrador, recuperarlo y permitir restaurar original. Navegar a otro ejemplo o herramienta cambia contexto y conserva sus borradores por identidad; cancelar trabajo activo al cambiar de contexto y descartar respuestas tardías. Abrir el panel no ejecuta código. Botón Ejecutar y atajo existente usan siempre el archivo completo `main.rb` (con archivos auxiliares si se habilitan más adelante); una selección de texto nunca cambia la unidad de ejecución. Comprobar teclas de accesibilidad y evitar interceptar atajos fuera del panel.

**Editor → Resultado**:

- Editor: código Ruby UTF-8, estado del borrador, versión y motor seleccionados, Ejecutar, Cancelar, Restaurar ejemplo. `Datos` encima del editor solo para variantes con entrada/archivos. No mezclar datos de práctica de SQL con Ruby.
- Preparación: descarga/compilación/instanciación con progreso cuando sea medible; error de carga distinto de error de Ruby; reintento sin perder código. Deshabilitar Ejecutar durante una corrida, mantener Cancelar disponible. No cargar el runtime por visitar una ficha sin abrir práctica; diferir editor y modo Ruby hasta abrir el panel y WASM hasta primera ejecución.
- Resultado: stdout y stderr identificados, estado terminado/error/cancelado/timeout/límite, duración si se mide, motor y versión real, diagnóstico con línea/columna cuando exista, estado de salida solo cuando sea observable. Renderizar texto sin interpretar HTML/ANSI como código; mantener accesible el contenido. El resultado se etiqueta con revisión del texto ejecutado; al editar, marcar resultado desactualizado, nunca mostrarlo como nueva ejecución. No simular un valor de retorno de IRB.

### Sugerencias y diagnósticos

CodeMirror 6 puede usar `StreamLanguage.define(ruby)` desde `@codemirror/legacy-modes/mode/ruby` [R14], con verificación de highlighting, comentarios, cadenas, interpolación, símbolos y regex. Es un modo de sintaxis, no un analizador semántico ni servidor de lenguaje. Propuesta de primera cobertura de completado: palabras reservadas, snippets con indentación y `end`, constantes core y APIs seleccionadas desde catálogo versionado validado con CRuby. Sugerencias de nombres locales solo si se implementa análisis léxico acotado y se prueban alcance y falsos positivos; no inferir tipos dinámicos ni prometer autocompletado de cualquier objeto. No ofrecer métodos de Rails en perfil Ruby core. RBS y Solargraph no son prerrequisitos de la primera integración.

Pruebas de inserción: completar `en` → `end` sin duplicar caracteres, insertar snippet `def nombre\n  \nend` con cursor en el cuerpo, completar `sel` → `select` solo en contexto admitido, conservar sufijos `?`/`!` y no activar completado de keywords dentro de comentarios o cadenas. Si el parser no diferencia contexto, limitar la sugerencia y documentar alcance. Diagnósticos de ejecución reales en `main.rb`, ubicación navegable cuando la API aporta datos; si solo hay línea, no inventar columna. El desplazamiento del adaptador no debe cambiar numeración visible (usar archivo real o nombre y offset acreditados por API).

### Protocolo, aislamiento y recuperación

Modelo lógico, adaptar nombres al contrato real; los límites se validan antes de cruzar cada frontera. Todo mensaje debe pasar por esquema discriminado, origin y source comprobados en el puente, y `runId` + revisión únicos. Para worker utilizar canal privado controlado por el host; no aceptar mensajes arbitrarios del invitado. No usar `targetOrigin: '*'` salvo bootstrap inevitable del contrato de sandbox y canal autenticado aprobado. Ninguna salida Ruby se interpreta como mensaje de control.

```ts
// Contrato lógico propuesto, no código aplicado al repositorio.
type RubyRequest = {
  type: 'run'; runId: string; revision: string;
  source: string; stdin?: string; argv?: string[];
  files?: Array<{ path: string; content: string }>;
};
type RubyEvent =
  | { type: 'ready'; engine: string; version: string }
  | { type: 'output'; runId: string; revision: string; stream: 'stdout' | 'stderr'; text: string }
  | { type: 'diagnostic'; runId: string; revision: string; message: string; errorClass?: string; file?: string; line?: number; column?: number }
  | { type: 'done'; runId: string; revision: string; status: 'ok' | 'error' | 'cancelled' | 'timeout' | 'limit'; exitCode?: number };
```

El host y no el invitado determina el estado terminal del run; reserva los eventos de control. Normalizar rutas virtuales relativas, prohibir `..` y rutas absolutas; permitir solo directorios de trabajo montados y archivos de runtime inmutables. Limitar cantidad y tamaño de archivos, argv y entrada, cuotas de memoria y salida. No pasar APIs del DOM, fetch, cookies, credenciales, filesystem real, acceso al editor, ni objetos JS sin restricciones. Bloquear ejecución de comandos externos y no instalar gems por entrada del usuario. Renderizar diagnósticos como datos. El WASI shim debe aplicar las capacidades de FS/stdio/reloj necesarias, no una emulación con acceso arbitrario al navegador.

Cancelar y timeout deben poder terminar el worker desde fuera de la VM (un bucle Ruby no cooperativo no tiene obligación de responder). Contar bytes UTF-8 acumulados antes de enviar cada fragmento y limitar también cantidad/frecuencia de mensajes; emitir evento de límite y terminar ejecución. Recrear worker/instancia tras cancelación, error de infraestructura o límite; permitir nueva corrida con código y datos intactos. No conservar objetos Ruby entre corridas. Comprobar que la compilación inicial y la recuperación no bloqueen UI ni filtren recursos. El código permanece en el cliente; excluirlo de telemetría y mensajes de error de infraestructura.

### UI y regresión

Pruebas de panel a 320, 390, 768 y 1280 px (anchos propuestos), orientación horizontal/vertical, teclado virtual y foco inicial/de retorno, tabulación, escape según panel existente, scroll de resultados largos, estados carga/error/cancelación, contraste y lectores de pantalla. Usar dispositivos/navegadores del alcance acordado, no declarar Safari certificado por Playwright WebKit únicamente. Regresión de perfiles SQL y Rust según guía: cambiar Ruby ↔ SQL ↔ Rust no cruza borradores, datos, resultados o runtime; SQL sigue conservando su sesión si su contrato lo exige. Verificar build estático, navegación, types y ausencia de descarga WASM en rutas ajenas.

## 7. Secuencia de entregas y TDD

Cada punto se realiza solo cuando se solicite. El estado de todos es **pendiente de implementación**. A y B pueden publicarse con ejecución local; el punto 5 es una puerta independiente para la ejecución integrada, no una puerta para redactar contenido. Los nombres de comandos del repositorio se confirman en punto 1 (`package.json`, CI y guía de práctica); no se presentan scripts hipotéticos como comandos existentes. Usar pruebas del proyecto más fixtures Ruby reproducibles.

| Punto | Entregable y alcance | Dependencias | Prueba roja (fallo funcional inicial) | Criterio de cierre y evidencia verde |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol, claves y contrato editorial. Incorporar muestra `enumerable/map`; cotejar convenciones reales y recuperar fuentes pendientes si existen | Guía y revisión del SDD | Fixture de generador espera primera ficha Definición, clave y ruta de `map`, ausentes antes de registrar Ruby | Parser acepta muestra, árbol validado sin duplicados, ruta y catálogo generados, búsqueda `collect` devuelve `map`; evidencia de prueba y comando. Las fuentes no recuperadas quedan marcadas, no bloquean lo acreditado. |
| 2 | Bloque A: introducción, variables, números, cadenas, símbolos y operadores | 1 | Faltan fichas/rutas; fixtures esperan división entera, truthiness, Unicode, diferencia `==`/identidad | Fichas completas, búsqueda por `&.` y `||=`, scripts CRuby 3.4 con salida y errores verificados; build. |
| 3 | Completar A: condicionales, rangos/bucles, arrays, hashes, métodos; primera publicación | 2 | Casos de límite de rango, `fetch`, default mutable, keyword args no pasan catálogo/fixture | Salidas y errores locales verificados; rutas, aliases, menú directo, documentación y build verdes. |
| 4 | Bloque B: bloques, Enumerable, clases, módulos, excepciones, regex, pattern matching y ejercicio en memoria | 3 | Fixtures para `map` vs `each`, aridad/retorno lambda, mixins, reapertura de clase, `rescue`, patrón no coincidente y total `20000` faltan o fallan | Casos positivos/negativos con CRuby fijado; semilla y ejercicio reproducibles; publicación local sin depender de WASM. |
| 5 | Spike ruby.wasm: candidato WASI y aislamiento en origen de práctica | 1; independiente de 2–4 | Harness exige salida editada `48`, error real, ejecución sin red tras carga y rechazo de capacidades; aún no existe adaptador | Evidencia según sección 5 (matriz browser, hashes, bytes, tiempos, memoria, CSP, offline, seguridad); decisión go/no-go por escrito. Si no supera aislamiento o hosting no se activa perfil. |
| 6 | Integrar perfil Ruby básico, CodeMirror y ciclo Editor → Resultado; habilitar solo familias A acreditadas | 3, 5 aprobado | UI no puede abrir ejemplo Ruby, ejecutar revisión editada o mostrar diagnóstico real; sin recuperación de cancelación | Runtime real y panel integrados, salidas/códigos/diagnósticos por revisión, sugerencias verificadas, carga diferida, límites y borrador recuperable. Tests tipos/build, E2E y regresión SQL/Rust. |
| 7 | Ampliar práctica a B y ejercicio en memoria | 4, 6 | Tests de bloque, excepción, monkey patch y nuevo resultado tras edición no acreditados en WASM | Cada ejemplo habilitado ejecuta su código en motor real, coincide con propiedad local, aislamiento de VM probado; incompatibles conservan local. |
| 8 | Bloque C: entrada, archivos, biblioteca estándar; variantes locales | 4 | No existen fixtures de EOF, archivos relativos, JSON/CSV, carga de archivos o dependencias | Fichas y requisitos completos; comandos locales reproducibles, paths y casos de error. Registrar APIs/gems disponibles por versión. |
| 9 | Bloque C: proyectos, calidad, pruebas, exportación del integrador | 8 | Proyecto de ejemplo no instala dependencias fijadas, prueba de validación negativa falla, exportación no genera salida | Lockfile y archivos versionados; `bundle install` y `bundle exec ...` comprobados en ambiente declarado; TDD del proyecto y build. |
| 10 | Spike y ampliación opcional de archivos/STDIN/argv/stdlib en navegador | 6, 8 | No pasa lectura, EOF, `require`, escritura virtual, rechazo traversal, reinicio limpio o ejecución offline de cada biblioteca | Matriz y evidencia por API; habilitar únicamente variantes acreditadas, Datos y FS virtual con límites; conservar pasos locales para el resto. No presupone instalar gems. |
| 11 | Bloque D: metaprogramación, concurrencia, GC y puente Rails local | 9 | Fichas faltantes; tests de refinements y capacidades locales sin evidencia; app Rails no valida importe negativo | Ejemplos locales y versiones fijadas, límites de cada runtime documentados; ruta a Rails sin duplicación, petición y pruebas locales de scaffold ampliado. Opciones core avanzadas solo integradas con validación adicional. |
| 12 | Auditoría de publicación y regresión transversal | 7, 9, 11; 10 si se implementó; 5 puede cerrar no-go con 6/7 omitidos | Fixture de manifiesto incompleto o clave duplicada; E2E exige ruta, historial, favoritos, reciente y borrador entre perfiles; salida obsoleta no marcada | Inventario trazable por ficha/variante/versión, cero enlaces rotos conocidos, build/tipos/tests y pruebas UI reales; informe de pendientes y compatibilidad. Si WASM no-go, todos los ejemplos siguen locales y no se promete práctica integrada. |

### Registro de aceptación

Por punto guardar en la ruta de evidencia que use AllDoc (propuesta `verification/ruby-point-N.md`): commit, comando exacto, versión, fecha, entorno, prueba roja con fallo funcional, prueba verde con la misma condición, salida y archivos relevantes, límites conocidos y acciones pendientes. No usar un fallo de instalación como prueba roja de semántica; registrarlo como bloqueo. No marcar verde un caso que se omitió o ejecutó solo contra un mock. Los mocks son útiles para mensajes y UI, no sustituyen ejecución Ruby real.

Para la parte local, usar `ruby -c` en casos válidos, ejecutar con `ruby main.rb` y comprobar stdout/stderr y código de salida; para sintaxis inválida comprobar fallo de `ruby -c`; para tests de proyecto usar las dependencias fijadas y `bundle exec`. Cuando cambie una versión, repetir matriz de compatibilidad y comparar propiedad verificable en vez de normalizar diferencias de semántica. Para navegador exigir pruebas sobre el artefacto desplegado (no solo localhost), tanto carga como ejecución sin red después de preparación. Documentar diferencias de navegador, CSP, tamaño y memoria.

## 8. Decisiones pendientes y referencias

### Decisiones que deben cerrarse

| Decisión | Propuesta de este SDD | Evidencia necesaria | Impacto |
| --- | --- | --- | --- |
| Versión editorial y patch | 3.4.x; notas 4.0 | Acordar rama y patch en CI; version real del WASM; comprobar difs de APIs/gems | 1–12; actualización de resultados y dependencias |
| Compatibilidad de contratos AllDoc | Reutilizar parser, registro, panel y puente existentes | Acceso a repositorio, guías complementarias y rutas actuales | 1, 6, 10, 12 |
| Fuentes inaccesibles | No atribuirles contenido; recuperar copias si están disponibles | Texto/índice original de RubySur Rails, Wikidot, guía ES-LA y capítulos RubySur | 1, 11; no impide contenido sustentado por referencia oficial |
| Runtime | CRuby WASIp1, sin JS interop accesible | Spike de seguridad, output real, offline, tamaño y diagnóstico | 5–7, 10; no-go preserva entrega local |
| Minimal/full y paquetes | Minimal para core; full/paquetes fijados si aportan cobertura real | Medición de bytes, memoria, tiempo, licencias, imports, `require` y carga | 5, 10; puede reducir cobertura |
| Límites y browsers | Presupuestos iniciales sección 5 | Medición en equipos y matriz de soporte del sitio | 5, 6, 10, 12 |
| Rails | Puente local acotado, no curso de framework | Confirmar ubicación e identidad futura, versión Rails compatible y alcance | 11; ampliar Rails exige su propio SDD |
| REPL persistente y gems dinámicas | Fuera de primera integración | Caso de uso y contrato de seguridad independiente | No bloquea puntos actuales |

### Evidencia disponible al redactar

Se ejecutaron scripts pequeños con el intérprete disponible en el entorno de preparación: `ruby 3.3.8 (2025-04-09 revision b200bad6cd) [x86_64-linux-gnu]`. Es comprobación auxiliar, no sustituye 3.4 ni acredita el navegador. No se inspeccionó el código de AllDoc, no se ejecutó su CI, no se probó WASM ni se instaló Rails. Los demás resultados del documento son criterios de aceptación propuestos.

| Comprobación local | Comando | Resultado observado | Código de salida |
| --- | --- | --- | --- |
| Muestra map | `ruby -e` con código indicado en el SDD | [4, 0, 10] / [2, 0, 5] | 0 |
| Informe integrador | `ruby -e` con código indicado en el SDD | Total: 20000 / libros: 12000 / papeleria: 8000 | 0 |
| Reapertura de clases | `ruby -e` con código indicado en el SDD | :pagado | 0 |
| Error de ejecución | `ruby -e` con código indicado en el SDD (`nil.metodo_inexistente`) | stderr contiene `NoMethodError` | 1 |

Para reapertura: `class Pedido; def estado; :nuevo; end; end; pedido = Pedido.new; class Pedido; def estado; :pagado; end; end; p pedido.estado`. La instancia anterior responde con el nuevo método. Se distingue de la afirmación imprecisa del tutorial en español.

### Referencias y trazabilidad

Fuentes consultadas el 29 de noviembre de 2026. Los enlaces se incluyen para comprobar la afirmación original y permitir revisión posterior; cuando una fuente no fue accesible, se indica y se evita utilizarla como evidencia semántica.

| ID | Fuente y edición | Decisión sustentada / estado |
| --- | --- | --- |
| R01 | [Ruby en 20 minutos](https://www.ruby-lang.org/es/documentation/quickstart/) · [parte 2](https://www.ruby-lang.org/es/documentation/quickstart/2/) · [parte 3](https://www.ruby-lang.org/es/documentation/quickstart/3/) · [parte 4](https://www.ruby-lang.org/es/documentation/quickstart/4/) | Adjunta, consultada. Secuencia de introducción, métodos, objetos e iteración; corregir afirmaciones imprecisas con referencia oficial. |
| R02 | [RubySur Aprende a programar](http://rubysur.org/aprende.a.programar/) · [repositorio](https://github.com/rubysur/aprende.a.programar) · [tutorial original de Pine](https://pine.fm/LearnToProgram/) | Adjunta, acceso parcial: introducción del repositorio y original histórico circa 2004 consultados; sitio e índice traducido no accesibles. Progresión introductoria, no versiones. |
| R03 | [RubySur Introducción a Rails](http://rubysur.org/introduccion.a.rails/) · [repositorio alternativo](https://github.com/rubysur/introduccion.a.rails) | Adjunta, inaccesible; pendiente de recuperar, no utilizada para afirmaciones. |
| R04 | [Ruby tutorial (Wikidot)](https://rubytutorial.wikidot.com/introduccion) | Adjunta, inaccesible por HTTP/HTTPS; pendiente, no utilizada para afirmaciones. |
| R05 | [Guía de estilos ES-LA](https://github.com/alemohamad/ruby-style-guide/blob/master/README-esLA.md#preludio) · [Ruby Style Guide comunitaria](https://rubystyle.guide/) | Adjunta, traducción no recuperada; consultada guía comunitaria en inglés, viva y sin versión fijada. Convenciones y separación de estilo/sintaxis. |
| R06 | [Guías de Rails en español](https://railsguides.es/) | Adjunta, índice Edge `16359ac` consultado. Alcance MVC, Active Record, rutas y componentes. |
| R07 | [Referencia Ruby 3.4](https://docs.ruby-lang.org/en/3.4/) · [Sintaxis](https://docs.ruby-lang.org/en/3.4/syntax_rdoc.html) · [Módulos y clases](https://docs.ruby-lang.org/en/3.4/syntax/modules_and_classes_rdoc.html) | Oficial, consultada. Base de grupos de sintaxis, objetos, módulos y API; en implementación comprobar cada clase/método específico contra la documentación 3.4 enlazada desde el índice. |
| R08 | [Ruby 3.4.0, lanzamiento](https://www.ruby-lang.org/en/news/2024/12/25/ruby-3-4-0-released/) | Oficial, 25-12-2024. `it`, Prism y diferencias de versión. |
| R09 | [Ramas y mantenimiento](https://www.ruby-lang.org/en/downloads/branches/) · [Ruby 4.0.0, lanzamiento](https://www.ruby-lang.org/en/news/2025/12/25/ruby-4-0-0-released/) | Oficial, 4.0 publicado 25-12-2025. Selección de rama y alcance experimental fuera del núcleo. |
| R10 | [ruby.wasm](https://ruby.github.io/ruby.wasm/) · [releases](https://github.com/ruby/ruby.wasm/releases) | Port oficial, documentación viva. WASIp1, Emscripten, perfiles, límites de hilos/red. |
| R11 | [API @ruby/wasm-wasi](https://ruby.github.io/ruby.wasm/npm/@ruby/wasm-wasi/) · [paquete 3.4](https://www.npmjs.com/package/@ruby/3.4-wasm-wasi) · [cheat sheet](https://github.com/ruby/ruby.wasm/blob/main/docs/cheat_sheet.md) · [FAQ](https://github.com/ruby/ruby.wasm/blob/main/docs/faq.md) | API y paquetes; versión candidata 2.10.1. Evaluación de código, JS interop, stdout; sin evidencia en AllDoc. |
| R12 | [RubyGems Guides](https://guides.rubygems.org/) | Guías oficiales vivas. Bundler, lockfile, gems y plataformas; versiones concretas pendientes. |
| R13 | [Getting Started with Rails](https://guides.rubyonrails.org/getting_started.html) | Guías oficiales consultadas; índice incluye 8.1. Validar requisitos y guía de la versión fijada antes de publicar. |
| R14 | [CodeMirror legacy modes](https://github.com/codemirror/legacy-modes) · [language-data](https://github.com/codemirror/language-data/blob/main/src/language-data.ts) | Repositorios consultados. Modo Ruby para resaltado, no evidencia de autocompletado semántico. |
| R15 | [Licencia ruby.wasm](https://github.com/ruby/ruby.wasm/blob/main/LICENSE) · [Licencia Ruby](https://www.ruby-lang.org/en/about/license.txt) | Licencias de distribución; avisos de dependencias por verificar con artefacto real. |
| R16 | [Opal](https://github.com/opal/opal) · [compilador](https://opalrb.com/docs/guides/master/compiler.html) | Alternativa Ruby → JS, documentación master consultada, no versión certificada. |
| R17 | [Cloudflare Workers: límites](https://developers.cloudflare.com/workers/platform/limits/) · [Static Assets](https://developers.cloudflare.com/workers/static-assets/) | Documentación vigente consultada. Límite por archivo y arquitectura de estáticos. |
| R18 | `guia-sdd-lenguajes.md` (adjunta) | Fuente interna de arquitectura: Docusaurus, React, TypeScript, MDX, CodeMirror, panel, aislamiento y publicación. CSP concreta propuesta, pendiente de cotejar contrato. |
| R19 | [Enumerable de Ruby 3.4](https://docs.ruby-lang.org/en/3.4/Enumerable.html) | Oficial, consultada. Métodos de recorrido/transformación y muestra `map`. |

Referencias internas para cotejar en el repositorio: `sql-sdd.md`, `rust-sdd.md`, `verification/rust-point-6.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`. No se tuvieron sus contenidos completos para esta redacción.
