# AllDoc — SDD de PHP

**Estado:** propuesta para revisión · **Fecha:** 2026-11-29 · **Identidad:** `php` · **Base editorial y primera práctica candidata:** PHP 8.4.x.

Este documento define alcance, contenido, arquitectura de práctica y criterios de aceptación; no implica que el catálogo, el motor WASM ni el despliegue estén implementados. Los ejemplos y decisiones son propios de AllDoc. Se distinguen hechos documentados mediante referencias `[R…]` / `[A…]`, propuestas de diseño y evidencias pendientes. Los puntos de implementación se ejecutarán individualmente cuando se soliciten.

## 1. Punto de partida y alcance

### Objetivo y versiones

PHP es un lenguaje de propósito general, dinámico, con programación procedural, funcional y orientada a objetos, especialmente empleado en el servidor web. AllDoc ofrecerá fichas de consulta breve y ejemplos editables donde sea posible, desde un script autónomo hasta una aplicación web con persistencia y arquitectura MVC. No se presupone que el navegador ejecute PHP nativamente: el motor habitual es Zend Engine y la integración con el entorno depende de la SAPI (CLI, CGI/FastCGI, módulo de servidor, etc.). PHP incluye biblioteca y extensiones; Composer gestiona dependencias, no es el intérprete; Yii y Symfony son frameworks externos. [R1; A1, §§1–3; A4, módulo 1]

**Decisión propuesta:** escribir el núcleo compatible con PHP 8.4, fijar una revisión de seguridad concreta al publicar, y distinguir variantes por versión junto al concepto. La elección no significa que 8.4 sea la última rama: a fecha de revisión, PHP 8.6 fue publicado el 19-11-2026; 8.4 tiene soporte activo hasta 31-12-2026 y de seguridad hasta 31-12-2028. PHP 8.5 recibe soporte de seguridad hasta 31-12-2029. [R2] La base 8.4 permite contrastar con el intérprete disponible en esta revisión y con un candidato WASM documentado. Antes de implementar el motor se reevalúa 8.5/8.6 y se fija la revisión exacta del binario; no se congelará una revisión vulnerable para mantener los ejemplos.

| Familia | Política editorial |
|---|---|
| PHP 5.x/7.x | Contexto de migración, no runtime recomendado. Conservar el propósito didáctico de los ejemplos históricos, reescribir sus APIs y seguridad. |
| PHP 8.0–8.3 | Indicar mínimos de características: `match`, tipos unión, argumentos nombrados, atributos y `?->` (8.0); enums, intersecciones, fibers y `readonly` en propiedades (8.1); clases readonly y DNF (8.2); constantes de clase tipadas y `#[Override]` (8.3). |
| PHP 8.4 | Base: incluye property hooks, visibilidad asimétrica, `array_find` y familia, entre otros cambios [R3]. |
| PHP 8.5–8.6 | Fichas o variantes locales con mínimo explícito; en 8.5, pipe `\|>`, URI y clonación con actualización de propiedades [R4]; ampliar 8.6 a partir de su guía de migración [R5], sin prometer compatibilidad WASM. |
| CLI / web / WASM | Indicar SAPI, arquitectura y extensiones. Los tamaños de `int`, la zona horaria, las rutas, el entorno y las funciones de proceso no se presuponen idénticos. |

Prerrequisitos: ninguno de PHP; nociones de archivos y terminal para CLI, HTML/HTTP para bloque web, SQL relacional para PDO/MySQL y JavaScript básico para AJAX. Cada bloque identifica los conocimientos previos, enlazando las fichas canónicas de otras secciones cuando existan.

### Inventario de fuentes adjuntas y transformación

Los PDFs son la base de la secuencia didáctica; el manual oficial gobierna la semántica vigente. Las fechas de metadatos se indican como tales, no como garantía de edición.

| ID | Material revisado | Cobertura y destino | Transformación |
|---|---|---|---|
| A1 | Palomo Duarte y Montero Pérez, *Programación en PHP a través de ejemplos*, 54 pp., PDF de 2007 según metadatos | §§2–4: fundamentos, bucles, funciones, arrays, directorios, CLI; §5: formularios; §§6–7: MySQL y sesiones | Mantener progresión de ejercicios (tablas, galería, formularios); separar sintaxis/HTML; reescribir regex, acceso a BD y procesos. |
| A2 | Eugenia Bahit, *Programador PHP / PHP Experto — Tomo I*, 218 pp., PDF 2012 | pp. 14–93: entorno, sintaxis, control, arrays, funciones; 94–161: archivos, texto, fechas, matemáticas, APIs de arrays; 162–218: sesiones, errores, MySQL | Fuente central procedural. Separar grupos de APIs consultables; completar tipado moderno, excepciones, JSON, Unicode, Composer y pruebas; reemplazar APIs históricas. |
| A3 | Eugenia Bahit, *POO y MVC en PHP*, 66 pp., PHP 5, PDF 2011 | pp. 11–32: objetos, visibilidad, abstracción y ABM; 33–65: MVC, interfaces, modelo/vista/controlador, proyecto | Mantener secuencia POO → MVC y proyecto CRUD original en AllDoc; incorporar traits, tipos, composición, namespaces y autoload. No copiar código ni adaptar literalmente la obra con licencia restrictiva. |
| A4 | Berni Millet y Gil de la Iglesia, *Laboratorio de PHP y MySQL*, UOC, 1.ª ed. febrero 2010, 134 pp. | Módulos 1–3: arquitectura cliente/servidor, LAMP/WAMP, POO y formularios; módulo 4: gráficos HTML, multilenguaje, correo, captcha y geolocalización | Mantener el modelo petición → PHP → BD → respuesta (diagrama módulo 1, pp. impresas 10–11); no reproducir instalaciones de Windows XP/Ubuntu antiguos ni credenciales. Integrar i18n y servicios como ejemplos locales. |
| A5 | Sergio Luján Mora, *Programación Web Avanzada: AJAX y Google Maps — Soporte de AJAX en PHP*, 22 pp., PDF 2010 | pp. 3–4: caché HTTP; 5–13: JSON y catálogo AJAX; 13–22: XML DOM/SAX | Conservar comparación de formatos y catálogo; usar `fetch`/JSON sin `eval`, validación de entradas, tipos MIME y códigos de estado. Mapas quedan fuera del núcleo. |
| A6 | Xue, Makarov, Brandt, Paul y comunidad, *Guía definitiva de Yii 2.0*, 470 pp., copyright 2014, copia PDF generada en 2026 | Caps. 2–6: aplicación, MVC, peticiones, componentes, BD; 7–13: formularios, datos, seguridad, caché, REST, pruebas; 14–16: temas y helpers | Bloque de ecosistema diferido. La copia mezcla requisitos PHP 7.4 (§1.1.4) y 5.4 (§1.2.2 de migración histórica); fijar requisitos del release real, no inferir compatibilidad actual del PDF. |
| A7 | `fuentes-para-hacer-crawl-y-scrap.txt` | Manual oficial [R1], PHP The Right Way [R6], Styde [R7], Symfony [R8], Clean Code PHP | Referencias adicionales de estilo/POO/arquitectura. El enlace exacto de Clean Code PHP no respondió; referencia alternativa [R9], no sustitución silenciosa. No es requisito construir un crawler. |

Correcciones prioritarias verificables:

- A1, §4: `echo` y `print` son construcciones del lenguaje; ambas evalúan expresiones, `echo` admite varias expresiones separadas por coma, `print` devuelve 1. Una función declarada incondicionalmente puede invocarse antes de su declaración textual, a diferencia de una declaración condicional. Usar `define('TAM', 10)` o `const TAM = 10`; no constantes sin comillas inexistentes. [R1: funciones, echo, print; R10]
- A1/A2: `ereg*` y `mysql_*` fueron eliminados en PHP 7. Usar PCRE `preg_*`, PDO o MySQLi; las consultas preparadas parametrizan valores, no nombres de columnas. [R11; R1: PDO, MySQLi]
- A2/A4: no usar MD5/SHA1 para contraseñas, supresión generalizada con `@` ni permisos 0777 como práctica normal. Preferir `password_hash`, `password_verify`, logging, permisos mínimos y validación/escape en el contexto correspondiente. [R1: seguridad, password hashing]
- A3: propiedades de clase explícitas y tipadas cuando corresponda; evitar propiedades dinámicas no declaradas (deprecadas desde 8.2 salvo excepciones). No confundir atributos PHP `#[...]` con propiedades; no confundir sobrecarga mágica con sobrecarga de firmas. [R1: clases; R12]
- A5: JSON admite valores escalares además de objetos y arrays; en PHP 8 JSON forma parte del núcleo. No usar `eval` del lado cliente ni concatenar entrada sin escape en HTML. [R1: JSON]

### Alcance de publicación

- **A — núcleo inicial:** entorno, sintaxis, tipos, operadores, control, arrays y funciones. Primera entrega de implementación fija contrato y una ficha mínima; los demás grupos de A se publican después de validar el generador.
- **B — lenguaje y biblioteca:** cadenas, arrays API, números, fechas, errores, archivos, JSON/XML, POO y capacidades modernas.
- **C — PHP web:** HTTP, formularios, estado, seguridad, PDO/SQLite, MySQLi, APIs y proyecto MVC.
- **D — ecosistema y calidad:** Composer/PSR, pruebas, patrones, operación y una introducción aplicada a Yii 2/Symfony. No curso exhaustivo de frameworks, CMS, mapas, administración de servidores ni de SQL. Laravel, WordPress como CMS, FFI, sockets avanzados, multihilo, extensiones nativas propias y despliegue de aplicaciones completas quedan fuera del alcance inicial; documentar enlaces de extensión futura.

## 2. Temario y dependencias

### Árbol de grupos y fichas

Cada fila es un grupo bajo PHP. La primera ficha siempre es **Definición** (`definicion`), incluida explícitamente en cada fila; después se listan las fichas en orden de lectura como `clave: título`. Las claves son locales al grupo; la identidad completa es `php/<grupo>/<ficha>`. Cada ficha tendrá ejemplos separados por requisito. A/B/C/D son bloques de publicación; P es el punto de implementación de la sección 7. Las filas constituyen el inventario propuesto, no un catálogo ya generado.

| Grupo (clave) | Fichas, en orden | Prerrequisitos | Bloque / fuentes |
|---|---|---|---|
| Introducción y entorno (`introduccion`) | `definicion`: Definición; `versiones`: Versiones y compatibilidad; `instalacion`: Instalación y extensiones; `cli`: CLI y primer script; `sapi`: CLI, CGI, FPM y servidor web; `php-ini`: Configuración php.ini | — | A/P2 · A1–A2, A4, R1 |
| Sintaxis básica (`sintaxis`) | `definicion`: Definición; `etiquetas`: `<?php` y `<?=`; `instrucciones`: Instrucciones y bloques; `comentarios`: Comentarios y PHPDoc; `echo-print`: echo y print; `html-php`: PHP embebido en HTML | introduccion | A/P2 · A1–A2 |
| Variables y constantes (`variables-constantes`) | `definicion`: Definición; `variables`: Variables e identificadores; `asignacion`: Asignación por valor; `referencias`: Referencias `&`; `alcance`: Ámbito global, local y static; `variables-variables`: Variables variables; `constantes`: const y define; `constantes-magicas`: Constantes mágicas; `superglobales`: Superglobales | sintaxis | A/P2 · A2 |
| Tipos (`tipos`) | `definicion`: Definición; `bool`: bool; `int`: int; `float`: float; `string`: string; `null`: null; `array`: array; `object-resource`: object y resource; `inspeccion`: gettype, get_debug_type, var_dump e is_*; `conversion`: Conversiones y coerción; `isset-empty-unset`: isset, empty y unset; `tipos-declarados`: Declaraciones de tipo; `strict-types`: strict_types; `tipos-compuestos`: Nullable, unión, intersección y DNF; `tipos-especiales`: mixed, void, never, callable, iterable y tipos literales | variables-constantes | A/P3 · A1–A2, R1–R3 |
| Operadores (`operadores`) | `definicion`: Definición; `aritmeticos`: Aritméticos; `asignacion`: Asignación y compuestos; `comparacion`: Igualdad e identidad; `spaceship`: Operador <=>; `logicos`: Lógicos y cortocircuito; `incremento`: Incremento y decremento; `concatenacion`: Concatenación; `bitwise`: Operadores bit a bit; `ternario`: Ternario; `coalescencia`: ?? y ??=; `precedencia`: Precedencia y asociatividad; `supresion`: Operador @ y limitaciones | tipos | A/P3 · A2, R10 |
| Estructuras de control (`control`) | `definicion`: Definición; `if`: if, elseif y else; `switch`: switch; `match`: match; `while`: while; `do-while`: do-while; `for`: for; `foreach`: foreach; `break-continue`: break y continue; `sintaxis-alternativa`: Sintaxis alternativa; `goto`: goto y límites | operadores, tipos | A/P4 · A1–A2 |
| Arrays (`arrays`) | `definicion`: Definición; `creacion`: Arrays indexados y asociativos; `claves`: Claves y orden de inserción; `acceso`: Acceso y modificación; `multidimensionales`: Arrays multidimensionales; `desestructuracion`: Desestructuración y list; `spread`: Desempaquetado; `foreach-referencia`: foreach por referencia; `comparacion`: Comparación y unión de arrays | tipos, control | A/P4 · A1–A2 |
| Funciones (`funciones`) | `definicion`: Definición; `declaracion`: function y return; `parametros`: Parámetros y valores predeterminados; `tipado`: Tipos de parámetros y retorno; `referencia`: Paso por referencia; `argumentos-nombrados`: Argumentos nombrados; `variadicas`: Variádicas y unpacking; `anonimas`: Closures y use; `arrow`: Arrow functions; `callbacks`: Callbacks y callable; `first-class-callable`: Sintaxis first-class callable; `recursion`: Recursión; `pipe`: Operador pipe (8.5+) | arrays, tipos, control | A/P5 · A1–A2, R4 |
| Funciones de arrays (`funciones-arrays`) | `definicion`: Definición; `count`: count; `array-keys-values`: array_keys y array_values; `array-key-exists`: array_key_exists; `in-array`: in_array; `array-search`: array_search; `array-map`: array_map; `array-filter`: array_filter; `array-reduce`: array_reduce; `array-find`: array_find y array_find_key (8.4+); `array-any-all`: array_any y array_all (8.4+); `array-sum`: array_sum y array_product; `array-count-values`: array_count_values; `array-unique`: array_unique; `array-merge`: array_merge y array_merge_recursive; `array-replace`: array_replace; `array-combine`: array_combine; `array-slice`: array_slice; `array-splice`: array_splice; `array-chunk`: array_chunk; `array-column`: array_column; `array-diff-intersect`: Diferencia e intersección; `array-push-pop`: array_push y array_pop; `array-shift-unshift`: array_shift y array_unshift; `sort`: sort y rsort; `asort-ksort`: asort, arsort, ksort y krsort; `usort`: Orden personalizado | arrays, funciones | B/P6 · A2, R3 |
| Cadenas y texto (`cadenas`) | `definicion`: Definición; `literales`: Comillas, heredoc y nowdoc; `interpolacion`: Interpolación y escapes; `strlen`: strlen y bytes; `mbstring`: mb_strlen y multibyte; `substr`: substr; `strpos`: strpos y comparación estricta; `str-contains`: str_contains, str_starts_with y str_ends_with; `str-replace`: str_replace; `trim`: trim, ltrim y rtrim; `case`: strtoupper y strtolower; `explode`: explode; `implode`: implode; `sprintf`: printf y sprintf; `htmlspecialchars`: htmlspecialchars y entidades HTML; `urlencode`: urlencode y rawurlencode | funciones, tipos | B/P6 · A1–A2 |
| Expresiones regulares (`regex`) | `definicion`: Definición; `patrones`: Patrones PCRE, delimitadores y modificadores; `preg-match`: preg_match; `preg-match-all`: preg_match_all; `preg-replace`: preg_replace; `preg-split`: preg_split; `grupos`: Capturas y grupos nombrados; `errores`: preg_last_error y límites | cadenas | B/P6 · A1, R1 |
| Números y fechas (`numeros-fechas`) | `definicion`: Definición; `precision`: Precisión de float y dinero; `abs-min-max`: abs, min y max; `pow`: pow y sqrt; `round`: round, floor y ceil; `intdiv`: intdiv y módulo; `random`: random_int y random_bytes; `number-format`: number_format; `timestamp`: time, date y strtotime; `datetime`: DateTimeImmutable y DateTime; `timezone`: DateTimeZone; `intervalos`: DateInterval, diff y modify; `checkdate`: checkdate; `intl`: IntlDateFormatter y NumberFormatter | funciones, cadenas | B/P6 · A2 |
| Errores y excepciones (`errores`) | `definicion`: Definición; `niveles`: E_ALL, warnings y deprecaciones; `configuracion`: error_reporting, display_errors y log_errors; `throwable`: Throwable, Error y Exception; `try-catch`: try, catch, finally y throw; `type-error`: TypeError y ValueError; `excepciones-propias`: Excepciones personalizadas; `handlers`: set_error_handler y set_exception_handler; `debug`: var_dump, trazas y Xdebug (local) | funciones, tipos | B/P7 · A2, R1 |
| Archivos y streams (`archivos`) | `definicion`: Definición; `rutas`: Rutas, __DIR__ y realpath; `include-require`: include, require y variantes _once; `file-get-contents`: file_get_contents; `file-put-contents`: file_put_contents; `fopen`: fopen y modos; `fread-fgets`: fread, fgets y feof; `fwrite`: fwrite y fclose; `fseek`: fseek y ftell; `directorio`: scandir, opendir, readdir y closedir; `metadatos`: file_exists, is_file, is_dir, permisos; `operaciones`: mkdir, rename, copy y unlink; `flock`: Bloqueos de archivo; `streams`: Wrappers y php://memory, php://input; `csv`: fgetcsv y fputcsv; `cli-io`: argc, argv y stdin; `procesos`: Procesos y comandos externos (local) | cadenas, errores | B/P7 · A1–A2 |
| Intercambio de datos (`formatos`) | `definicion`: Definición; `json-encode`: json_encode; `json-decode`: json_decode; `json-errores`: JSON_THROW_ON_ERROR y JsonException; `json-validate`: json_validate (8.3+); `xml-simplexml`: SimpleXML; `xml-dom`: DOMDocument y Dom\HTMLDocument (8.4+); `xml-stream`: SAX y XMLReader; `serializacion`: serialize/unserialize y riesgos; `uri`: URI (8.5+, local hasta verificación) | arrays, archivos, errores | B/P7 · A5, R1, R4 |
| Clases y objetos (`poo`) | `definicion`: Definición; `clases`: class y new; `propiedades`: Propiedades declaradas y tipadas; `metodos`: Métodos y $this; `visibilidad`: public, protected y private; `constructor`: __construct y promoción; `destructor`: __destruct; `static`: static, self y parent; `constantes`: Constantes de clase; `herencia`: extends y sobrescritura; `final`: final; `abstract`: Clases y métodos abstractos; `interfaces`: interface e implements; `traits`: Traits y resolución de conflictos; `composicion`: Composición y encapsulamiento; `polimorfismo`: Polimorfismo y instanceof; `varianza`: Covarianza y contravarianza; `metodos-magicos`: __get, __set, __call, __toString y otros; `identidad`: Identidad, comparación y copia de objetos; `clone`: clone y __clone; `late-static-binding`: Enlace estático tardío; `readonly`: Propiedades y clases readonly; `nullsafe`: Operador ?->; `clases-anonimas`: Clases anónimas; `property-hooks`: Property hooks (8.4+); `visibilidad-asimetrica`: Visibilidad asimétrica (8.4+) | funciones, tipos, errores | B/P8 · A3–A4, R3, R4 |
| Namespaces y carga (`namespaces`) | `definicion`: Definición; `namespace`: namespace; `use`: use y alias; `resolucion`: Resolución de nombres; `autoload`: spl_autoload_register; `psr-4`: Autoload PSR-4 (enlace Composer) | poo, archivos | B/P9 · A6, R6 |
| PHP avanzado (`avanzado`) | `definicion`: Definición; `enum`: Enumeraciones puras y respaldadas; `match-enum`: match con enum; `iteradores`: Iterator e IteratorAggregate; `generadores`: yield y yield from; `spl`: SPL y estructuras; `atributos`: Attributes #[...]; `reflection`: Reflection; `fibers`: Fibers y suspensión cooperativa; `gc`: Referencias, ciclos y GC; `migracion`: Cambios 8.5 y 8.6 | poo, namespaces, errores | B/P9 · R1–R5 |
| HTTP y PHP web (`http`) | `definicion`: Definición; `servidor-local`: Servidor de desarrollo php -S; `peticion`: $_SERVER, método y URL; `query`: $_GET; `post`: $_POST y cuerpo; `respuesta`: header y http_response_code; `redireccion`: Location y salida; `buffer`: Output buffering; `plantillas`: Plantillas HTML y escape; `cache-http`: Cache-Control y ETag | sintaxis, archivos, formatos | C/P10 · A1, A4–A5 |
| Formularios y validación (`formularios`) | `definicion`: Definición; `formulario`: Form HTML y method/action; `campos`: Campos, arrays y valores ausentes; `validacion`: filter_var y validación explícita; `normalizacion`: Normalización de datos; `errores`: Errores por campo y repoblación segura; `uploads`: $_FILES y move_uploaded_file; `prg`: Post/Redirect/Get | http, cadenas, errores | C/P10 · A1–A2, A4 |
| Cookies y sesiones (`sesiones`) | `definicion`: Definición; `cookies`: setcookie y $_COOKIE; `atributos-cookie`: Secure, HttpOnly y SameSite; `session-start`: session_start y $_SESSION; `regeneracion`: session_regenerate_id; `logout`: Cerrar sesión y eliminar cookie; `carrito`: Estado de usuario entre peticiones | http, formularios | C/P11 · A1–A2, A6 |
| Seguridad web (`seguridad`) | `definicion`: Definición; `entrada-salida`: Validación y escape contextual; `xss`: Prevención XSS; `csrf`: Token CSRF y verificación; `passwords`: password_hash, password_verify y rehash; `autenticacion`: Autenticación; `autorizacion`: Autorización por recurso; `inyeccion-sql`: Parametrización SQL (enlace PDO); `rutas`: Traversal y rutas permitidas; `uploads`: Validar tamaño, contenido y almacenamiento; `secretos`: Secretos y configuración; `errores`: Errores sin fuga de datos | formularios, sesiones, formatos | C/P11 · A2, A4, A6, R1 |
| Acceso a bases de datos (`pdo`) | `definicion`: Definición; `drivers`: PDO y drivers; `sqlite`: DSN SQLite y memoria; `conexion`: Conexión, errores y atributos; `prepare`: prepare y execute; `bind`: bindValue y bindParam; `fetch`: fetch y fetchAll; `crud`: INSERT, SELECT, UPDATE y DELETE; `transacciones`: beginTransaction, commit y rollBack; `restricciones`: Integridad y excepciones; `joins`: Relaciones y consultas; `mysql`: PDO MySQL, charset y configuración; `portabilidad`: Diferencias SQL entre SQLite y MySQL | funciones, errores, SQL básico | C/P12 · A1–A4, R1 |
| MySQLi (`mysqli`) | `definicion`: Definición; `conexion`: mysqli y conexión; `consultas`: query y prepared statements; `bind-param`: bind_param; `resultados`: get_result y bind_result; `transacciones`: Transacciones; `migracion`: Migración desde mysql_* | pdo, poo | C/P12 · A2, R11 |
| APIs y AJAX (`apis`) | `definicion`: Definición; `json-http`: Respuestas JSON y Content-Type; `body-json`: Lectura de php://input; `rest`: Recursos, métodos y estados HTTP; `fetch`: Cliente fetch y manejo de fallos; `xml-http`: Respuestas XML; `cors`: CORS y orígenes; `paginacion`: Paginación y filtros; `curl`: Consumir una API con cURL (local); `mail`: Correo y transporte (local) | http, formatos, seguridad, pdo | C/P13 · A2, A5–A6 |
| Composer y estándares (`composer`) | `definicion`: Definición; `composer-json`: composer.json; `install-update`: install, update y composer.lock; `packagist`: Packagist y restricciones; `autoload`: vendor/autoload.php y PSR-4; `plataforma`: Requisitos PHP/ext-* y check-platform-reqs; `audit`: composer audit; `psr`: PSR-12 y PSR-4; `scripts`: Scripts de proyecto | namespaces, cli (introduccion) | D/P14 · A6, R6, R13 |
| Arquitectura MVC (`mvc`) | `definicion`: Definición; `front-controller`: Front controller y rutas; `modelo`: Modelo y repositorio; `vista`: Vista y escape; `controlador`: Controlador y respuesta; `servicios`: Servicios y DI; `configuracion`: Configuración por entorno; `crud`: Proyecto CRUD MVC; `refactor`: Composición, Factory y separación de responsabilidades | poo, http, seguridad, pdo, composer | C/D/P15 · A3, A6, R6–R9 |
| Pruebas y calidad (`pruebas`) | `definicion`: Definición; `lint`: php -l; `test-unitario`: Prueba unitaria y PHPUnit; `fixtures`: Fixtures y preparación; `dobles`: Dobles de prueba; `integracion`: Pruebas de integración SQLite/MySQL; `http`: Pruebas funcionales HTTP; `analisis`: Análisis estático y tipos; `refactor`: Refactorización con pruebas | errores, poo, composer | D/P16 · A6 cap. 13, R6 |
| Operación y extensiones (`operacion`) | `definicion`: Definición; `extensiones`: Inventario php -m; `logs`: Logs y configuración de producción; `opcache`: OPcache; `fpm`: PHP-FPM y servidor web; `i18n`: UTF-8, gettext e intl; `gd`: Imágenes con GD; `limites`: Límites de tiempo, memoria y subida; `dependencias-nativas`: Extensiones y servicios nativos | http, archivos, seguridad | D/P17 · A2, A4, R1, R6 |
| Ecosistema (`frameworks`) | `definicion`: Definición; `yii`: Yii 2: estructura y configuración; `yii-routing`: Rutas, controladores y vistas; `yii-model`: Model, ActiveRecord y migraciones; `yii-form`: Formularios, validación y seguridad; `yii-rest`: REST y pruebas; `symfony`: Symfony: rutas, controladores y servicios; `symfony-doctrine`: Doctrine y migraciones; `symfony-tests`: Formularios, seguridad y pruebas; `comparacion`: Framework frente a PHP puro | mvc, pruebas, operacion | D/P18 · A6, R8 |

Reglas de desduplicación: `tipos/array` define el tipo y remite a `arrays`; `variables-constantes/superglobales` enumera y apunta a las fichas HTTP específicas. `archivos/include-require` es la regla canónica de inclusión, `namespaces/autoload` explica el mecanismo y `composer/autoload` el uso de Composer. `seguridad/inyeccion-sql` enlaza a `pdo/prepare`; el grupo MVC enseña composición, no repite la definición de cada API. `cli` en dependencias significa `introduccion/cli`. Cuando existan SQL, HTML, JavaScript, HTTP o seguridad en otras áreas, referenciar su identidad canónica sin crear copias de sus fichas ni de prácticas equivalentes.

### Ejercicio integrador por etapas: catálogo e inventario

Inspirado en el catálogo de productos de A5, el ABM de A3 y los formularios de A1/A4. Diseño y datos originales. A: calcular el valor de existencias y filtrar productos con arrays/funciones. B: convertir a objetos, validar entradas, exportar CSV/JSON, capturar excepciones y recuperar un archivo. C: CRUD con consultas preparadas, formulario y sesión, API JSON; D: extraer repositorio/controlador y probar. Sin cuentas reales ni acceso a servicios de terceros. El ejercicio A/B será candidato a WASM; C/D se ejecutan localmente salvo acreditación específica de SQLite/HTTP. Criterios: totales deterministas, búsqueda sin coincidencia, entrada inválida, escape HTML, rollback y respuesta 404 para ID ausente.

## 3. Contrato editorial y navegación

Fuente canónica `specs/php.md` en UTF-8. `##` grupo; `###` ficha; `####` ejemplo. Clave local estable y única entre hermanos; rutas propuestas `/apuntes/lenguajes/php/`, `/apuntes/lenguajes/php/<grupo>/` (redirige o abre Definición según convención real), `/apuntes/lenguajes/php/<grupo>/<ficha>/`. Mantener catálogo, menú, búsqueda, favoritos y recientes con la misma identidad. No usar el nombre visible como ID. Aliases/redirects si se cambia una ruta publicada. Los grupos empiezan contraídos; una visita directa expande sólo la rama necesaria, selecciona la ficha y permite plegar después. Las rutas exactas se cotejarán con el generador existente en P1.

**Campos obligatorios por ficha:** Clave, Definición, Búsqueda (símbolos, términos ES/EN, nombres exactos de API, errores y equivalentes), Para recordar; Nota si aporta una distinción. Un ejemplo incluye objetivo, requisitos (versión mínima, entorno, extensiones, archivos, datos), código/pasos, Resultado esperado y acción. La evidencia de ejecución se registra aparte del resultado esperado. Fijar entradas, precisión, orden, UTF-8, zona horaria; para aleatoriedad/cripto verificar propiedades, no un valor exacto. Diagnóstico intencional: clase/nivel y fragmento estable más reparación, sin exigir texto exacto dependiente de versión o ruta.

Muestra de `specs/php.md` (formato propuesto; P1 ajustará sólo el contrato necesario al parser real):

~~~markdown
## Operadores
**Clave:** operadores

### Definición
**Clave:** definicion
**Definición:** Un operador combina o transforma operandos para producir un valor o un efecto.
**Búsqueda:** operador, operator, expresión, operands
**Para recordar:** La precedencia puede cambiar el resultado de una expresión.

### Igualdad e identidad
**Clave:** comparacion
**Definición:** `==` compara valores según las reglas de conversión de PHP; `===` exige además el mismo tipo.
**Búsqueda:** ==, ===, !=, !==, igualdad, identidad, loose comparison, strict comparison, type juggling
**Para recordar:** Usa comparaciones estrictas cuando el tipo sea relevante.
**Nota:** Las comparaciones entre números y cadenas no numéricas cambiaron en PHP 8.0. Consulta el manual y la guía de migración 8.0.

#### Número y cadena numérica
**Objetivo:** Distinguir igualdad de identidad.
**Requisitos:** PHP 8.4, CLI; sin extensiones adicionales; archivo `main.php`.
**Acción:** Ejecutar en tu entorno (candidato a navegador).

```php
<?php
var_dump(7 == '7');
var_dump(7 === '7');
```

**Pasos:** Desde la carpeta del archivo, `php main.php`.
**Resultado esperado:**

```text
bool(true)
bool(false)
```
~~~

Ejemplo de diagnóstico complementario para `errores/type-error`:

```php
<?php
declare(strict_types=1);
function doble(int $n): int { return $n * 2; }
echo doble('7');
```

Resultado esperado: ejecución fallida, `TypeError` y ubicación de la llamada; corrección `doble(7)` produce `14`. No se captura para que el motor muestre el diagnóstico real. El ejemplo usa un único archivo: `strict_types` se aplica en el archivo llamador para coerción de argumentos escalares, no convierte PHP en un lenguaje estático. [R1: declaraciones de tipo]

### Validación editorial

P1 debe fallar si una ficha carece de sección obligatoria, si la primera no es `definicion`, si dos claves comparten identidad o si una ruta no resuelve. Probar lectura del Markdown, catálogo, navegación directa, índice con `===`, `foreach`, `PDO::prepare`, `$_POST`, `TypeError`, búsqueda con y sin acentos, favoritos/recientes y regresión de SQL/Rust. Un ejemplo de código no se vuelve ejecutable por tener fence `php`: debe tener metadatos de entorno y una decisión de cobertura acreditada. Propuesta de metadatos normalizados del ejemplo: `id`, `entryFile`, `files`, `minPhp`, `extensions`, `environment`, `fixtureId`, `expected`, `coverageStatus` y `evidenceRef`; adaptar la serialización al contrato real, sin imponer una segunda fuente editorial.

## 4. Datos, archivos y proyectos

### Modelo de datos reproducible

Usar ejemplos autónomos para tipos, control y funciones: los valores están en `main.php`. Para catálogo, archivos y BD, semilla compartida `catalogo-v1` con UTF-8 y moneda MXN en centavos enteros; los IDs explícitos aseguran reproducibilidad. No compartir la base de SQL de otro perfil por defecto, pues el ejercicio PHP debe controlar su driver y ciclo de vida. Puede reutilizarse una identidad de fixture si el repositorio ya contiene un dataset semánticamente idéntico y compatible.

| Categoría id | nombre |
|---|---|
| 1 | Libros |
| 2 | Accesorios |
| 3 | Sin productos |

| Producto id | categoria_id | nombre | precio_centavos | stock | descripcion |
|---:|---:|---|---:|---:|---|
| 101 | 1 | PHP básico | 15000 | 3 | Introducción |
| 102 | 1 | PHP avanzado | 25000 | 0 | NULL |
| 103 | 2 | Cable USB | 8000 | 5 | Blanco |
| 104 | 2 | Adaptador | 8000 | 1 | USB-C |
| 105 | 1 | Guía de José | 12000 | 2 | Edición digital |

Esquema: `categorias(id INTEGER PK, nombre TEXT NOT NULL UNIQUE)`; `productos(id INTEGER PK, categoria_id INTEGER NOT NULL FK, nombre TEXT NOT NULL, precio_centavos INTEGER NOT NULL CHECK >= 0, stock INTEGER NOT NULL CHECK >= 0, descripcion TEXT NULL)`. En SQLite ejecutar `PRAGMA foreign_keys=ON` por conexión. En MySQL usar InnoDB, `INT`, `VARCHAR(120)` para nombres únicos, `TEXT` para descripción, `utf8mb4`; versión 8.4 LTS propuesta y constraints verificadas. No asumir equivalencia entre `LIKE`, collations, autoincremento ni fechas en ambos dialectos. [R1: PDO; A2/A4]

Casos de aceptación: cinco productos, dos con precio 8000, uno sin stock, uno con descripción nula y una categoría vacía. Inventario total = **117000 centavos** (45000 + 0 + 40000 + 8000 + 24000). `LEFT JOIN` muestra categoría 3 con 0 productos; ordenar por `precio_centavos, id` desempata. Buscar ID 999 devuelve ausencia (404 en HTTP). Intentar stock negativo, FK inexistente o categoría duplicada falla; operación transaccional con error conserva valores iniciales. Una entrada `<script>alert(1)</script>` se conserva como texto escapado cuando se muestra, no se ejecuta. Las comparaciones de JSON se hacen por valores, no orden de claves.

### Estado y archivos

- Perfil simple: cada ejecución empieza con contexto PHP limpio; no se arrastran variables, funciones, superglobales ni clases de otro script. Borrador y selección de ficha sobreviven al cambio de contexto y a reinicios recuperables. No se guardan entradas sensibles.
- Perfil con archivos: VFS de memoria privado por sesión de práctica, inicializado con `fixtures/catalogo-v1/`; mantener sólo archivos declarados entre ejecuciones cuando el ejemplo lo requiera. Directorio de trabajo `/workspace`, sin acceso al disco real, credenciales o montajes del sitio. `Reiniciar entorno` limpia archivos modificados, sesiones simuladas y BD; repone semilla, mantiene borradores; `Restaurar ejemplo` cambia sólo código tras confirmación de pérdida de edición.
- SQLite: `sqlite::memory:` crea una BD por conexión y no garantiza persistencia entre ejecuciones; para continuidad usar `sqlite:/workspace/data/catalogo.sqlite`, sólo si `pdo_sqlite` existe en el motor elegido. No simular PDO con la base JS de SQL. El reset y la sesión PHP son independientes del estado de otros lenguajes.
- Para ejemplos JSON/CSV/XML incluir fixture literal o archivo declarado. `productos.csv` usa separador `,`, UTF-8, cabecera `id,categoria_id,nombre,precio_centavos,stock,descripcion`; `NULL` se representa como campo vacío según contrato explícito. En CSV usar parámetro de escape explícito `''` para APIs compatibles con PHP 8.4 y pruebas de comillas/comas. `catalogo.json` conserva `null` como JSON null; XML sin entidades externas ni carga de DTD remotas.

### Proyectos y preparación local

Los siguientes son contratos de archivos a entregar en sus puntos respectivos, no archivos ya creados. Cada ejemplo multifichero tendrá descarga/copia de todos los archivos y comandos desde su raíz. Comandos de referencia POSIX; en Windows usar `php.exe`, rutas apropiadas y una terminal compatible. Evitar instalación de versiones EOL.

| Proyecto | Archivos relativos y finalidad | Preparación / comando / resultado |
|---|---|---|
| Script CLI | `main.php` código completo | `php -v`, `php -l main.php`, `php main.php`; salida de ficha. |
| Archivos y formatos | `main.php`, `data/productos.csv`, `data/catalogo.json`, `data/catalogo.xml`, `out/` | `php main.php` desde raíz; 5 filas importadas, JSON exportado válido, no escribir fuera de `out/`; DOM/XML/mbstring requieren módulos cuando se usen. |
| Autoload | `composer.json`, `src/Producto.php`, `main.php` | PHP 8.4 y Composer 2; autoload `AllDoc\\Catalogo\\` → `src/`; `composer dump-autoload` y `php main.php`; instancia Producto y total previsto. |
| PDO SQLite | `schema.sqlite.sql`, `seed.sqlite.sql`, `init.php`, `main.php`, `data/` | `php -m` debe incluir PDO y pdo_sqlite; `php init.php`, `php main.php`; cinco filas, rollback y total 117000. `init.php` repone explícitamente la semilla de demostración, no borra BD ajenas. |
| PDO MySQL/MySQLi | `schema.mysql.sql`, `seed.mysql.sql`, `init.php`, `main.php`, `.env.example` (variables de entorno documentadas, no cargador implícito) | MySQL 8.4 y driver `pdo_mysql` o `mysqli`, BD `alldoc_catalogo`, usuario limitado a esa BD. Crear BD y usuario con herramientas del lector; establecer `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`; `php init.php`, `php main.php`. No exponer servidor a internet. |
| Formularios, sesión y API | `public/index.php`, `public/api.php`, `public/app.js`, `src/validacion.php`, `data/` | `php -S 127.0.0.1:8080 -t public`; `curl -i http://127.0.0.1:8080/api.php?id=101` → 200, JSON; `id=999` → 404; POST inválido → 422; sesión mediante cookie jar local. Este servidor es sólo para desarrollo. |
| MVC con Composer | `composer.json`, `composer.lock`, `public/index.php`, `src/Controller/ProductoController.php`, `src/Model/Producto.php`, `src/Repository/ProductoRepository.php`, `src/Service/CatalogoService.php`, `views/catalogo.php`, `views/form.php`, `config/`, `tests/`, `data/`, `schema.sqlite.sql`, `seed.sqlite.sql`, `init.php` | `composer install`, `composer check-platform-reqs`, `php init.php`, `php -S 127.0.0.1:8080 -t public`, `vendor/bin/phpunit` (versión fijada compatible). Front controller por `?ruta=productos` evita asumir rewrite de Apache. 200/404, POST válido con 303, protección CSRF y pruebas de repositorio. |
| Yii / Symfony | Proyecto separado por framework, lockfile y rutas/plantillas/migraciones propias; documentar archivos creados, comando de instalación, configuración y tests | Fijar release y matriz PHP/extensiones en P18 con documentación oficial; `composer install`, aplicar migraciones y usar servidor local según versión. No ejecutar el framework en infraestructura de AllDoc. |

En ejemplos de correo, cURL, uploads reales, GD o procesos, proporcionar dependencias concretas y un fixture/servicio local controlado. Correo con capturador SMTP de prueba, no envío real; cURL contra API local, no servicio con claves; uploads con archivos sintéticos y validación en servidor. No incluir credenciales de ejemplo activas.

## 5. Ejecución y alternativas de navegador

### Alternativas y decisión técnica

El objetivo no es mostrar una salida prefabricada sino ejecutar el texto PHP editado por el usuario con un motor real. No habrá servicio remoto de ejecución de PHP, ni uso de Workers como servidor PHP. Un Worker de Cloudflare sirve los assets estáticos, mientras que un Web Worker del navegador ejecuta el motor; son responsabilidades distintas.

| Alternativa | Motor y capacidades documentadas | Coste, licencia y límites | Decisión |
|---|---|---|---|
| WordPress Playground, paquetes PHP.wasm [R14–R17] | Zend/PHP compilado mediante Emscripten; `@php-wasm/universal` con `@php-wasm/web` y `loadWebRuntime('8.4')`, o loader `@php-wasm/web-8-4`; APIs PHP, VFS, escritura de archivos, ejecución de código y salida. Proyecto independiente de instalar WordPress. Existen binarios y módulos por versión. | Cargar sólo la rama elegida; medir JS, WASM, `.so` y demás assets del build real. El repositorio publica licencia GPL y conserva licencias de componentes; comprobar licencia efectiva del paquete exacto y obligaciones de distribución de binarios/SDK/terceros antes de redistribuir. Extensiones dependen del build; no asumir soporte MySQL nativo ni de red. | Candidato principal; probar primero paquete específico en VFS sin red. Si se requiere adaptador web, configurar y demostrar aislamiento; no incluir CMS ni Service Worker del Playground por defecto. |
| Sean Morris `php-wasm` [R18] | PHP compilado a WASM con módulos JS; el proyecto documenta `PhpWeb`, `php-cgi-wasm`, versiones seleccionables, VFS y librerías opcionales, entre ellas SQLite, DOM, mbstring, intl y GD. | Wrapper/scripts con licencia dual Apache 2.0 o GPL 2; binarios y librerías conservan sus licencias. Evaluar build PHP 8.4 o posterior y extensiones concretas. No habilitar puente PHP↔JS arbitrario, DOM, red, procesos ni conexiones a servicios. Medir assets y dependencias por perfil. | Segunda opción si el primer motor no satisface tamaño, API, aislamiento, licencia o compatibilidad. CGI/Service Worker sólo en prueba posterior de HTTP aislado. |
| PHP nativo CLI / servidor de desarrollo [R1] | Intérprete PHP oficial, SAPI CLI o servidor local, extensiones instaladas por el lector. Composer y bases de datos reales. | Instalación local, sistema operativo y módulos según ficha. PHP y librerías con sus licencias respectivas. | Base de referencia para todos los ejemplos; opción disponible desde la primera publicación, aunque después también exista práctica integrada. |
| Playground público externo / ejemplo estático | Un servicio que envíe el código a un servidor no equivale a ejecución local; un iframe de terceros puede ofrecer otro entorno, no el contrato de AllDoc. | Dependencia de red, privacidad, versiones y disponibilidad externas. | No integrar como sustituto. No enviar código ni datos fuera de AllDoc. La demo fija se rotula como resultado de referencia. |

La documentación del proveedor permite estudiar la ejecución directa en navegador; **no es evidencia de integración AllDoc**. El cargador específico de versión reduce dependencias instaladas, pero no acredita por sí solo menor transferencia ni todos los módulos; puede omitir inicialización de extensiones y red de la capa web [R14]. Se prefiere Emscripten monohilo y la variante compatible más amplia sin `SharedArrayBuffer` cuando exista. Las variantes de suspensión JSPI/Asyncify y módulos externos se comprobarán por navegador; no exigir cross-origin isolation sin necesidad. Las extensiones dinámicas del proveedor pueden depender de JSPI [R16].

Prueba candidata mínima (adaptar al API de la versión npm fijada, no código integrado aún):

```ts
// En el Web Worker aislado, nunca en el hilo de UI.
import { PHP, loadPHPRuntime } from '@php-wasm/universal';
import { getPHPLoaderModule } from '@php-wasm/web-8-4';

const runtime = await loadPHPRuntime(await getPHPLoaderModule());
const php = new PHP(runtime);
const response = await php.runStream({ code: '<?php echo 6 * 7;' });
// El adaptador real también debe recoger stderr, estado/exitCode y límites.
const stdout = await response.stdoutText;
```

El patrón de carga directa y `runStream` está documentado en [R14]. El adaptador final usará la API exacta del lockfile; si la versión exige otro mecanismo para capturar errores/salida o el API sólo permite buffering ilimitado, la prueba se considera no superada hasta resolverlo. La API tipo solicitud HTTP puede no ser CLI auténtica: contrastar `PHP_SAPI`, `STDIN`, `STDOUT`, `argv`, códigos de salida, `header()` y `exit`; no inventar equivalencias. Mostrar etiqueta de SAPI observada.

### Cobertura por familia de ejemplos

Estados: `candidato` = documentado y por validar; `local` = ejecución por el lector; `verificado` = sólo después de guardar evidencia real del navegador. A fecha de este SDD no hay ejemplos `verificado` en navegador.

| Ejemplo o familia | Requisitos | Evidencia en navegador | Acción inicial | Comprobación pendiente |
|---|---|---|---|---|
| Sintaxis, control, variables, tipos, operadores, arrays, funciones, POO | PHP 8.4; estándar | Candidato | Ejecutar en tu entorno | P19–P21: editar, repetir, comparar salidas, tipos, errores, estado limpio |
| Strings, PCRE, matemáticas, fechas, JSON | Funciones/constantes de cada ficha; UTC/UTF-8 | Candidato | Ejecutar en tu entorno | Inventario de extensiones; bytes vs multibyte, redondeo, JSON malformado y fecha fija |
| `mb_*`, intl, XML, GD, OpenSSL u otras extensiones | Build exacto con módulo real | Candidato condicionado | Ejecutar en tu entorno | P22: `extension_loaded`, función real, tamaño y memoria; cada extensión de manera independiente |
| Generadores, enums, atributos, reflection, fibers, hooks | PHP 8.4 y soporte por compilación | Candidato condicionado | Ejecutar en tu entorno | P21/P22: casos de error, reflexión y suspensión; no inferir soporte de fibras a partir de POO |
| PHP 8.5/8.6 específico | Versión mínima anotada | Local mientras no exista perfil acreditado | Ejecutar en tu entorno | Probar binario correspondiente y compatibilidad de dependencias; no ejecutar con 8.4 |
| Archivos en VFS, includes, namespaces, autoload propio, CSV | VFS privado y archivos declarados | Candidato | Ejecutar en tu entorno | P23: lectura/escritura, aislamiento, reset, rutas y borradores |
| `PDO('sqlite::memory:')` o SQLite en VFS | PDO + pdo_sqlite real | Candidato | Ejecutar en tu entorno | P24: consultas, transacciones, constraints, persistencia y reset; comprobar `PDO::getAvailableDrivers()` |
| SQL MySQL, MySQLi, servicios BD remotos | MySQL real y driver | Local | Ejecutar en tu entorno | Integración local con versión y credenciales de prueba; SQLite no se presenta como MySQL |
| PHP embebido en HTML que sólo genera texto | PHP 8.4 | Candidato para salida de texto | Ejecutar en tu entorno | P21: código mixto produce HTML literal; ninguna ejecución de scripts de resultado |
| HTTP, cabeceras, `$_GET`, `$_POST`, cookies, sesiones y AJAX | SAPI web y petición real o adaptador que demuestre equivalencia explícita | Local; candidato para petición virtual limitada | Ejecutar en tu entorno | P25: método, cabeceras, cuerpo, estado, cookies, contexto de sesión, red prohibida |
| Uploads, red/cURL, correo, CLI interactiva, procesos, permisos POSIX, OPcache/FPM | SAPI/servicios/herramientas específicas | Local | Ejecutar en tu entorno | Validar comandos, extensiones, efectos y límites en entorno de lector |
| Composer, PHPUnit, MVC, Yii y Symfony | Proyecto completo, versión de dependencias y SAPI | Local | Ejecutar en tu entorno | Lockfiles, `composer check-platform-reqs`, pruebas y HTTP; ejecutar código ya autocontenido no equivale a admitir instalación de paquetes |

Tras superar las pruebas se activa **Probar este ejemplo** sólo para IDs y perfiles acreditados. Una variante local y otra integrada pueden convivir en una misma ficha. Si el motor no funciona en el navegador actual, mantener comandos y ofrecer mensaje claro sin cambiar automáticamente a un servidor.

### Prueba técnica P19: puerta de entrada

1. Crear harness aislado con bundle de una versión exacta de npm, artefactos con hashes y `PHP_VERSION`, `PHP_VERSION_ID`, `PHP_SAPI`, `PHP_INT_SIZE`, `get_loaded_extensions()` registrados. Probar inicialmente PHP 8.4. No instalar WordPress. Confirmar que no se descarga todo el conjunto de versiones ni dependencias en la navegación normal.
2. Ejecutar `<?php echo 6 * 7;` → `42`. Cambiar en el editor `7` a `8`, ejecutar → `48`; comprobar que la revisión se corresponde con los bytes enviados. Repetir desde estado limpio.
3. Ejecutar `<?php echo ;` → diagnóstico real de sintaxis; `<?php throw new RuntimeException('prueba');` → diagnóstico de ejecución; `<?php echo 'inicio'; trigger_error('aviso', E_USER_WARNING); echo 'fin';` → salida y warning, sin confundir aviso con error fatal. Repetir el programa correcto tras error; distinguir stderr, errores del host, estado de ejecución y exit code si está disponible.
4. Tras cargar los assets, bloquear toda red (DevTools y/o interceptación del navegador). Volver a ejecutar código editado y un ejemplo de VFS; no debe solicitar servidor de cálculo, CDN, módulos omitidos, fuentes ni APIs. Probar también ejecución de intentos de acceso de PHP a URLs remotas: deben fallar de forma explícita y sin tráfico. No confundir prueba offline en memoria caliente con una promesa de recarga offline.
5. Pruebas adversas: bucle infinito, salida masiva, crecimiento de memoria, `exit`, escritura fuera del workspace, intento de puente JS y mensajes de otro iframe. El límite debe detener el Worker aunque PHP no coopere; ejecutar después otro script sin perder el borrador ni dejar resultados cruzados. La seguridad depende de límites del host y aislamiento, no únicamente de `disable_functions` o `open_basedir`.
6. Registrar ejecución en Chromium, Firefox y WebKit/Safari (desktop y móvil representativo cuando se disponga), versiones exactas, dispositivo, SO, modo async, CSP/headers, tamaños brutos/comprimidos/transferidos, tiempos frío y caliente (al menos 5 iteraciones), memoria pico cuando la API del navegador permita medirla, extensiones, errores y resultados. Comprobar que la medición de memoria no se inventa cuando el navegador no la expone. Guardar comandos, logs, capturas/red y manifiesto en `verification/php-point-19.md`. Si algún navegador no está disponible, registrar bloqueo de matriz, no marcarlo como aprobado.

Presupuestos iniciales **propuestos**, no mediciones: descarga inicial PHP ≤ 15 MiB comprimidos en perfil base; carga fría p95 objetivo ≤ 5 s en equipo de referencia con red definida (20 Mbps, 50 ms RTT; medir por separado compilación), ejecuciones simples calientes p95 ≤ 1 s; máximo 5 s por ejecución (ajustable al tipo de ejemplo), 128 MiB de heap PHP, techo de memoria WASM del build a verificar, 256 KiB de stdout+stderr y 1 MiB de fuente, 8 MiB de archivos de práctica, máximo un Worker PHP activo. Para estimar p95 aumentar muestra a 20 ejecuciones por condición, no inferir percentiles robustos de cinco. Si supera presupuesto, estudiar empaquetado o segundo motor y registrar decisión; no recortar silenciosamente funcionalidad ni desactivar seguridad para aprobar.

## 6. Integración con el editor de AllDoc

### Contrato del panel y flujo de usuario

Reutilizar panel contextual existente con perfil `php`; no crear una página playground separada. La navegación sin práctica no carga CodeMirror PHP ni WASM. El botón habilitado abre el panel de la ficha, ofrece recuperar borrador previo o restaurar ejemplo, carga recursos diferidos y no ejecuta automáticamente. Mientras se prepara, mostrar estado, permitir cancelar y conservar código editable. Cambiar de grupo/ficha actualiza el contexto de práctica sin mezclar resultados; salir de PHP cancela o desconecta la ejecución según contrato real, conserva borrador. El motor no se usa para la búsqueda general del sitio.

- **Datos** (encima del editor, únicamente si hay fixture): versión, esquema/archivos de muestra, tablas en SQLite, estado de semilla y reinicio. Datos mostrados se leen de la instancia real cuando corresponda, nunca de un esquema inventado; si no se puede consultar tras un fallo, mostrar estado desconocido o última lectura etiquetada.
- **Editor:** CodeMirror con modo PHP (evaluar `@codemirror/lang-php` y modo HTML mixto); archivo completo `main.php` con `<?php`. En multifichero usar selector de archivos, ruta relativa y entrada explícita; inicialmente sólo editar archivo de entrada, ampliar a varios archivos en P23. Botón Ejecutar y atajo Ctrl/Cmd+Enter ejecutan el archivo de entrada completo, incluyendo imports declarados; la selección no altera unidad de ejecución. Indicar si se editó desde última salida.
- **Resultado:** texto real, stdout y stderr/diagnósticos diferenciados, motor/versión/SAPI, estado, duración, revisión de código, truncamiento y mensaje de cancelación. En error se muestra texto original y ubicación si está disponible; mapear línea/columna sólo si el motor la proporciona o se conoce el offset exacto del wrapper. No deducir columna de un mensaje que sólo tiene línea. Tratar HTML emitido como texto por defecto (React sin `dangerouslySetInnerHTML`); JSON puede tener vista estructurada si parsea, conservando raw. Si se admite vista HTML más tarde, iframe sandbox sin scripts, formularios ni navegación, CSP restrictiva y sin comunicación privilegiada.

### Sugerencias

Fase inicial: palabras reservadas y construcciones PHP 8.4, catálogo estático de APIs documentadas y símbolos léxicos del archivo visible; ofrecer nombres precedidos por `$`, completado `->`, `::`, namespaces y funciones con el rango correcto. Filtrar funciones por lista de capacidades reales del runtime y anotar las no disponibles (pueden estar en consulta local). No prometer LSP, inferencia completa de tipos, análisis de Composer ni ejecución de código para sugerencias. En P23 extender a símbolos declarados en archivos del ejemplo; P24 consultar esquema de la SQLite real y sugerir tablas/columnas sólo en contextos SQL identificables, sin inferir SQL arbitrario de cadenas interpoladas. TDD: `$pro` → `$producto`, `array_ma` → `array_map`, `PDO::` no duplicar prefijo, cursor dentro de palabra reemplaza sólo token, no insertar dentro de comentario/string salvo contexto SQL intencional. Validar accesibilidad de sugerencias y escape de nombres.

### Arquitectura de aislamiento y despliegue

Propuesta compatible con Docusaurus, React, TypeScript, MDX y CodeMirror:

```text
Cloudflare Pages (AllDoc UI, catálogo y borradores)
  -> mensaje validado (origen exacto + canal/nonce + requestId)
Origen de práctica: Workers Static Assets
  iframe/host aislado -> Dedicated Web Worker (PHP.wasm, VFS)
                    <- eventos de preparación, stdout/stderr, fin y error
  <- resultado validado (revisión, ejecución, estado, tamaños)
```

El iframe/host se aloja en origen separado sin cookies ni secretos del sitio principal; el Worker se crea en ese origen, no mediante ejecución de código remoto en el DOM de AllDoc. Conservar sandbox y control de origen del contrato existente. Si se usa sandbox de origen opaco, no suponer que `event.origin` identifica el origen: usar canal transferido seguro, validar `source`, nonce y bootstrap, probar la carga real; si se necesita `allow-same-origin`, mantener host verdaderamente separado y justificar permisos. Sin permitir navegación superior, popups, descargas arbitrarias ni formularios del iframe. CSP del padre permite sólo iframe de práctica; del hijo limita `frame-ancestors`, `script-src`, `worker-src`, `connect-src` y demás destinos a lo imprescindible, con `wasm-unsafe-eval` sólo si necesario para compilar WASM, sin habilitar `unsafe-eval` general. La política del Worker también debe servirse en su propia respuesta: verificar que la CSP del iframe no es la única defensa. Servir JS/WASM con MIME correcto (`application/wasm`), rutas versionadas inmutables, CORS/CORP y COEP/COOP si la variante realmente lo necesita; comprobar headers en ambos orígenes, no habilitar aislamiento global que rompa SQL/Rust sin pruebas. `connect-src` niega red de ejecución; si la preparación requiere fetch del mismo origen, separar fase de carga o transporte de assets preautorizados y probar que código PHP no puede abusar de ese acceso. Ningún puente JavaScript arbitrario, `eval` JS, proxy de red ni API de almacenamiento del origen padre accesible al usuario PHP.

Manifiesto estático propuesto: `php/<build-id>/manifest.json`, scripts del host/Worker, chunks `.js`, binario `.wasm` y librerías opcionales identificadas por hash; no usar `latest` de CDN. Publicar lista de licencias/avisos y código fuente según obligaciones de cada artefacto. Verificar compatibilidad con límites de tamaño de Cloudflare Workers Static Assets del momento; si un binario excede límite, dividir sólo mediante empaquetado compatible y reconstrucción comprobada, o elegir otro build. Nunca cambiar a servicio de compilación remota. Mantener rollback coordinado de manifiesto y runtime.

### Protocolo y estados

Contrato lógico propuesto, nombres adaptables al `practice-sdd.md` real:

```ts
type PhpRun = {
  type: 'run'; requestId: string; sessionId: string;
  revision: string; entryFile: string;
  files: Record<string, string>; fixtureId?: string;
  profile: 'php'; engineId: string;
};
type PhpResult = {
  type: 'result'; requestId: string; sessionId: string;
  revision: string; status: 'ok' | 'php-error' | 'timeout' | 'cancelled' | 'host-error';
  stdout: string; stderr: string; exitCode?: number;
  durationMs: number; truncated: boolean;
};
```

Validar esquema, protocolo/versiones, origen, `source` o puerto autorizado, nonce, IDs, tamaños y rutas relativas sin `..`, absolutas ni symlinks fuera de raíz; no aceptar mensajes para otra sesión. Host decide límites y runtime, no valores que pueda relajar el script. Estados: inactivo → preparando → listo → ejecutando → resultado/error; cancelación y timeout desde preparación/ejecución; nueva ejecución invalida resultados anteriores. No mostrar un resultado anterior como actual. Si se alcanza límite de salida o memoria, terminar Worker y marcar truncamiento/error; no depender de que PHP capture la excepción. Reiniciar runtime recrea estado declarado y conserva borrador externo; si archivos de sesión no pudieron respaldarse, declarar pérdida de VFS y ofrecer reinicio de fixture, no prometer persistencia inexistente. El borrador se identifica por ID canónico de ejemplo y versión editorial, con recuperación frente a cambios; guardar sólo en almacenamiento del sitio según práctica existente, sin subir el texto al servidor.

### Pruebas de interfaz y seguridad

Estados de carga/fracaso de asset, modo offline tras carga, cancelación, timeout, cierre y regreso al contexto, edición concurrente y respuesta obsoleta, reset de VFS/SQLite, regresiones SQL/Rust, rutas directas y cambio de viewport. Probar tabulación, foco al abrir/cerrar panel, uso sin ratón, atajo, lector de pantalla, estado anunciado, zoom, rotación, viewport estrecho 360 px, 768 px y escritorio 1280 px sin desbordar. Ejecutar en navegadores acreditados en P19. Medir ausencia de requests PHP antes del clic, ausencia de envío de código a terceros y rechazo de mensajes/código de HTML hostiles. Registrar fallos de infraestructura separados de pruebas funcionales.

## 7. Secuencia de entregas y TDD

Cada punto se solicita e implementa de manera independiente. Dependencias son mínimas; P19 puede avanzar en paralelo al contenido después de P1 y P2, aunque figure después de P18. La publicación de fichas con comandos locales no depende del éxito de WASM. Ningún criterio de esta tabla se declara verde por haber escrito el SDD. Para cada cambio conservar prueba roja funcional (no simplemente dependencia ausente), cambio mínimo y prueba verde con misma aserción; verificar la regresión y documentar fallos ajenos al cambio.

| Punto | Entregable y alcance | Dependencias | Prueba roja | Criterio de cierre y evidencia |
|---:|---|---|---|---|
| 1 | Inventario, árbol, contrato `specs/php.md`, ficha mínima de introducción y ejemplo del contrato de comparación | Fuentes, acceso al repositorio | El generador no encuentra el catálogo PHP / la ruta de muestra; fixture inválido detecta campo faltante | Render, claves y rutas canónicas, validación de campos y búsqueda; comprobar contrato real y registrar diferencias |
| 2 | Introducción, sintaxis y variables; CLI y requisitos | 1 | Ruta `sintaxis/etiquetas` ausente o primer script no tiene resultado esperado | PHP CLI imprime saludo; etiquetas, `echo`, referencias y constantes con casos definidos; lint y rutas |
| 3 | Tipos y operadores | 2 | Prueba exige distinción `==`/`===`, coerción o tipo faltante | Salida esperada/TypeError con PHP real; precedencia, 0 vs cadena y null; búsqueda por símbolo |
| 4 | Control y arrays | 3 | Falta ficha `match` o ejemplo `foreach` no conserva clave | `match` estricto, bucles y arrays con claves mixtas; probar referencia y claves ausentes |
| 5 | Funciones | 4 | Faltan argumentos nombrados o callback; caso variádico no suma correctamente | Funciones, closures, referencia y recursión con resultados; variante pipe marcada 8.5+ |
| 6 | APIs arrays, cadenas, regex, números y fechas | 5 | `array_search` con índice 0 falla por truthiness; fecha no determinista | Cero/null/false, Unicode, regex y fechas fijas; extensiones marcadas, 8.4 mínimo `array_find` |
| 7 | Errores, archivos y formatos | 5–6 | Parse error no distinguido o JSON inválido sin error; falta fixture | CLI real, diagnóstico y reparación; CSV/JSON/XML round trip según módulos; permisos y comandos documentados |
| 8 | POO | 5,7 | Falta propiedad tipada, interface o prueba de visibilidad | Clases/objetos, interfaces, traits, hooks y polimorfismo; errores esperados y variantes |
| 9 | Namespaces y avanzado | 8 | Autoload no encuentra clase; enum o generador sin prueba | Namespace, carga y proyecto de ejemplo; atributos/reflection/fibers según versión; migraciones con mínimo explícito |
| 10 | HTTP y formularios | 6–7 | Petición GET/POST no produce salida o dato inválido se acepta | Servidor de desarrollo local y curl; status/headers/cuerpo, PRG, validación y casos de campos ausentes |
| 11 | Sesiones y seguridad | 10 | Prueba rechaza sesión no regenerada o petición sin CSRF aceptada | Cookie jar, regeneración, escape, token inválido 403, contraseñas verificables; no secretos |
| 12 | PDO, SQLite, MySQLi | 7–8, conocimiento SQL | Semilla falta; rollback no restaura; parámetro se concatena | Drivers reales en cada entorno; 5 filas, 117000, FK, transacción y consultas parametrizadas; reportar dialectos por separado |
| 13 | APIs y AJAX | 10–12 | API ID ausente no retorna 404 o JSON inválido no se maneja | Pruebas HTTP JSON/ XML y fetch; 200/404/422, cabeceras, red y correo local controlado |
| 14 | Composer y PSR | 9 | `vendor/autoload.php` no resuelve clase o lockfile no reproduce | Composer 2 fijado, install/dump-autoload/check-platform-reqs, ejemplo PSR-4, auditoría registrada |
| 15 | CRUD MVC integrador | 11–14 | CRUD no valida/escapa o repositorio no refleja transacción | Proyecto ejecutable local; controladores/vistas/repositorio separados, flujo CRUD y reglas de seguridad |
| 16 | Pruebas y calidad | 14–15 | Caso de negocio o HTTP falla por comportamiento faltante | Suite PHPUnit local con casos unitarios, integración y funcionales; lint/análisis configurado y resultado real |
| 17 | Operación y extensiones | 10–11,15 | Ejemplo sin requisito de extensión o configuración insegura | Guías con comandos, versión y pruebas locales de logs, i18n/GD, FPM/OPcache según entorno; no exigir FPM para CLI |
| 18 | Ecosistema Yii 2/Symfony | 15–17 | Proyecto no se instala con lock o ruta/modelo de referencia ausente | Release, plataforma, migraciones, formulario, API o ruta y tests; verificar guías actuales y no duplicar temario de PHP |
| 19 | Spike PHP.wasm aislado, selección de motor, licencia y manifiesto | 1–2; en paralelo desde ahí | Código editado aún no altera salida real, o falla ejecución offline/diagnóstico | Matriz y evidencia de §5; prueba de seguridad, cancelación y presupuestos; si falla, segundo candidato o perfil local |
| 20 | Panel contextual, carga diferida, protocolo, borradores y despliegue estático | 19 | No prepara/ejecuta desde ficha o carga WASM sin clic; respuesta vieja sobrescribe | Editor → Resultado real, límites, ruta, assets, CSP, cancelación, atajo, recuperación, tipos y build; pruebas UI y de otros perfiles |
| 21 | Activar ejemplos núcleo/POO y biblioteca estándar acreditados | 3–8,20 | Ejemplo marcado ejecutable no devuelve salida/diagnóstico o no usa texto editado | Matriz de ejemplos ejecutados por ID, cobertura real de errores/edición/repetición; habilitar sólo aprobados |
| 22 | Extensiones y avanzado por módulos | 9,19–21 | `extension_loaded` falso o variante no soportada se ofrece como ejecutable | Inventario por build, pruebas reales de función/errores, peso y compatibilidad; fallback local |
| 23 | VFS, multifichero y autoload propio | 7,9,20–21 | `require` no encuentra archivo; reset pierde borrador o filtra archivos entre sesiones | Archivos declarados, persistencia selectiva, reset y aislamiento, sugerencias locales y límites |
| 24 | PDO SQLite WASM y panel Datos | 12,23 | Consulta no refleja cambios, rollback o FK; datos UI desfasados | `PDO::getAvailableDrivers`, BD real, semilla/estado/reset, esquema/sugerencias y total; sin simulación MySQL |
| 25 | Evaluar petición HTTP virtual, formularios y sesiones (opcional) | 10–13,19–24 | Cambios de método/cuerpo no alteran respuesta real; cookie de sesión no se aísla | Si viable, ejecutar código PHP editado en SAPI documentada sin red real, cabeceras/estado/cookies correctos y sandbox; si no, mantener local sin bloquear catálogo |
| 26 | Auditoría de publicación PHP | 1–18 y puntos WASM que se aprueben | Ruta rota, duplicidad, ejemplo ejecutable sin evidencia o regresión en SQL/Rust | Auditoría integral contenido/rutas/búsqueda/recientes/favoritos, CI, build, matriz UI, deploy preview y manifiesto; lista de pendientes explícita |

### Evidencia y comandos de verificación

Los comandos del repositorio se identificarán en `package.json`, CI y guía existente; no asumir pnpm/npm/yarn ni inventar nombres de scripts. P1 registra comandos exactos de validación de specs, tipos, tests y build; después reutilizarlos. Para los proyectos PHP:

```sh
php -v
php --ini
php -m
php -l main.php
php main.php
# Sólo donde exista proyecto Composer fijado:
composer validate --strict
composer install
composer check-platform-reqs
composer audit
vendor/bin/phpunit
```

Para ejemplos intencionalmente erróneos, comprobar retorno distinto de cero cuando aplique y diagnóstico en stderr/salida real, sin exigir `php -l` exitoso a un ejemplo de parse error. Tests de salida comparan saltos LF normalizados y valores semánticos; no eliminar errores reales con normalización excesiva. Test de seguridad de HTTP con `curl -i` y cookie jar local, validación de método y parámetros, estado tras transacción; conservar datos falsos exclusivamente. Para el navegador, tests unitarios del adaptador con dobles no sustituyen pruebas E2E con el WASM real. Registro por punto propuesto `verification/php-point-<n>.md`: commit/build, IDs, versión PHP/npm/driver/navegador, comandos, roja/verde, resultados observados, evidencia, pendientes y alcance realmente acreditado. Los comandos de muestra no implican ejecuciones ya realizadas.

## 8. Decisiones pendientes y referencias

### Decisiones abiertas

| Decisión | Evidencia necesaria | Impacto |
|---|---|---|
| Base 8.4 vs actualizar a 8.5/8.6 antes de publicar | Soporte oficial, binarios WASM y módulos, pruebas CLI comparativas y soporte futuro | P1–P9, P19–P22; versión final se fija con patch y hashes |
| Ajustes al generador y contrato existentes | `sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md` y código real | P1,20,26; no se adjuntaron esos archivos en esta revisión, por lo que rutas/metadata/protocolo son propuesta |
| Motor y licencia de redistribución | Paquetes exactos, avisos y licencias transitivas, dictamen de distribución, build reproducible, matriz y prueba offline | P19–P20; un bloqueo legal o técnico impide habilitar navegador, no contenido local |
| Extensiones y SAPI disponibles | Salidas reales de `get_loaded_extensions`, `PDO::getAvailableDrivers`, `PHP_SAPI`, pruebas de archivos, JSON/XML y diagnósticos | P21–P25; delimita cada ID ejecutable |
| Sesión de archivos y SQLite | Pruebas de persistencia, límite VFS, reset, recuperación tras timeout; decisión de compatibilidad con contrato SQL | P23–P24; sin persistencia acreditada limitar a ejecución aislada |
| HTTP virtual | Prueba de peticiones sin red, cookie jar privado, método/cuerpo/estado y CSP | P25 opcional; HTTP real, red, servidor y frameworks permanecen locales si no se acredita |
| Alcance de Yii/Symfony y temas externos | Confirmar si se desea grupo de introducción o una sección frameworks propia; elegir releases compatibles y licencias | P18; no impide PHP procedural/POO ni MVC puro |
| Presupuestos y navegadores mínimos | Medición real de transferencia, CPU/memoria y navegadores objetivos del proyecto | P19–P26; no marcar soporte universal sin matriz |

### Evidencia disponible en esta revisión


Se ejecutaron comprobaciones pequeñas mediante PHP CLI en el entorno de revisión, **no en AllDoc ni en el navegador**. Entorno observado: Linux x86_64, PHP 8.4.24 CLI NTS, Zend Engine 4.4.24. `php -m` muestra, entre otros, Core, standard, date, PCRE, json, SPL, Reflection y PDO; no aparecen pdo_sqlite, pdo_mysql, mysqli, mbstring, DOM, SimpleXML, intl, cURL ni GD. `PDO::getAvailableDrivers()` devolvió `[]`; Composer no estaba en PATH. Por ello no se ejecutaron proyectos con esos drivers/extensiones ni frameworks.

| Comprobación ejecutada (`php -r` con el código equivalente) | Resultado observado |
|---|---|
| `var_dump(7 == "7"); var_dump(7 === "7");` | `bool(true)` y `bool(false)` |
| `echo 6*7, PHP_EOL; echo 6*8, PHP_EOL;` | `42`, `48` |
| `declare(strict_types=1); function doble(int $n): int {return $n*2;} echo doble("7");` | TypeError: argumento de tipo int, string recibido; salida 255 |
| Mismo código con `doble(7)` | `14` |
| `echo array_sum(array_map(fn($p) => $p[0]*$p[1], [[15000,3],[25000,0],[8000,5],[8000,1],[12000,2]]));` | `117000` |
| `echo ;` | Parse error: unexpected token `";"`; salida 255 |

Estas ejecuciones validan resultados de referencia del SDD, no son una suite TDD del producto. El repositorio AllDoc, su CI y el despliegue no se inspeccionaron; no se compiló ni cargó el WASM. Todas las pruebas funcionales, E2E y de integración del plan son criterios de aceptación pendientes.

### Referencias y trazabilidad

Consulta de referencias web: 2026-11-29. Los IDs A1–A7 corresponden a los adjuntos identificados en el inventario de §1. No se redistribuyen los libros ni se copian sus ejercicios literalmente. Para verificar páginas, consultar los PDF originales del proyecto; la referencia al material preserva su edición y distingue fecha de creación del PDF de fecha de publicación. La guía SDD (`guia-sdd-lenguajes.md`) determina la estructura, despliegue y contrato; no acredita por sí misma una integración PHP.

| ID | Referencia consultada o identificada | Decisión sustentada |
|---|---|---|
| R1 | [Manual oficial PHP (español)](https://www.php.net/manual/es/) — índice de referencia vigente; [referencia del lenguaje](https://www.php.net/manual/es/langref.php), [tipos](https://www.php.net/manual/es/language.types.php), [operadores](https://www.php.net/manual/es/language.operators.php), [funciones](https://www.php.net/manual/es/language.functions.php), [clases](https://www.php.net/manual/es/language.oop5.php), [seguridad](https://www.php.net/manual/es/security.php), [PDO](https://www.php.net/manual/es/book.pdo.php), [JSON](https://www.php.net/manual/es/book.json.php), [CLI](https://www.php.net/manual/es/features.commandline.php) | Fuente normativa para verificar semántica y APIs durante cada entrega; índice consultado, subpáginas enlazadas para comprobación puntual. |
| R2 | [Versiones soportadas](https://www.php.net/supported-versions.php) | Ramas 8.4/8.5/8.6, fechas y decisión de base compatible. |
| R3 | [Migración 8.4](https://www.php.net/manual/en/migration84.php) y [novedades](https://www.php.net/manual/en/migration84.new-features.php) | Hooks, visibilidad asimétrica, APIs nuevas y mínimos. |
| R4 | [Migración 8.5](https://www.php.net/manual/en/migration85.php), [novedades](https://www.php.net/manual/es/migration85.new-features.php), [anuncio 8.5](https://www.php.net/releases/8.5/en.php) | Pipe, URI y clonación; separar ejemplos por versión. |
| R5 | [Migración 8.6](https://www.php.net/manual/en/migration86.php) y [novedades](https://www.php.net/manual/en/migration86.new-features.php) | Referencia de la rama reciente; ampliar en P9 previa comprobación. |
| R6 | [PHP: La Manera Correcta](https://wilsenhc.github.io/php-the-right-way/) — traducción, actualización indicada 2025-01-15, recomienda PHP 8.3 en su índice | Prácticas modernas, CLI, UTF-8, Composer, arquitectura, testing y seguridad; no adoptar su versión recomendada como vigente. |
| R7 | [Styde: PHP y programación orientada a objetos](https://styde.net/php-y-programacion-orientada-a-objetos/) — índice de curso, indica nueva versión | Progresión POO, encapsulación, abstracción, Factory y métodos mágicos; no se afirma acceso a lecciones de pago. |
| R8 | [Symfony: La Vía Rápida](https://symfony.com/doc/current/the-fast-track/es/index.html) — índice dinámico `current` | Secuencia de proyecto, controladores, Doctrine, formularios, seguridad y pruebas. Fijar versión de framework antes de implementar. |
| R9 | [Clean Code PHP — enlace adjunto](https://github.com/fikoborquez/clean-code-php) (no respondió en consulta); [repositorio alternativo de piotrplenik](https://github.com/piotrplenik/clean-code-php) identificado por búsqueda | Fuente de lectura complementaria sobre estilo, no autoridad semántica; revisar el original cuando se recupere. |
| R10 | [Incompatibilidades PHP 8.0](https://www.php.net/manual/es/migration80.incompatible.php) | Comparaciones número/cadena, cambios que afectan ejemplos históricos. |
| R11 | [Incompatibilidades PHP 7.0](https://www.php.net/manual/es/migration70.incompatible.php) | Retirada de ereg y ext/mysql. |
| R12 | [Migración PHP 8.2](https://www.php.net/manual/es/migration82.php) (referencia para validar en P8) | Propiedades dinámicas y deprecaciones. |
| R13 | [Composer: Basic usage](https://getcomposer.org/doc/01-basic-usage.md) | composer.json, lockfile, autoload, requisitos. |
| R14 | [Playground Handbook: PHP.wasm packages](https://developer.wordpress.org/playground/developers/architecture/php-wasm-packages/) — actualizado 2026-11-04 | Carga modular por versión, `PHP`, `loadPHPRuntime`, `runStream`, elección de loader específico. |
| R15 | [WebAssembly PHP](https://wordpress.github.io/wordpress-playground/gu/developers/architecture/wasm-php-overview/) y [compilación](https://developer.wordpress.org/playground/developers/architecture/wasm-php-compiling/) | Intérprete real, Emscripten, API y diferencias de red/entorno. |
| R16 | [Loading PHP extensions](https://developer.wordpress.org/playground/developers/apis/javascript-api/php-extensions/) | Módulos compilados por versión, condiciones JSPI; probar compatibilidad en P22. |
| R17 | [WordPress Playground — repositorio](https://github.com/WordPress/wordpress-playground), [licencia](https://github.com/WordPress/wordpress-playground/blob/trunk/LICENSE) y [limitaciones](https://developer.wordpress.org/playground/developers/limitations/) | Distribución, licencia y restricciones; confirmar licencias de paquetes/binarios exactos. |
| R18 | [Sean Morris — php-wasm](https://github.com/seanmorris/php-wasm), [documentación](https://php-wasm.seanmorr.is/getting-started/home.html), [instalación](https://php-wasm.seanmorr.is/getting-started/install-and-include.html) y [changelog](https://php-wasm.seanmorr.is/CHANGELOG.html) | Alternativa de PHP real en WASM, módulos, licencias y entorno CGI. |

Referencias de AllDoc para contrastar en P1/P20, mencionadas en la guía pero no disponibles como archivos de esta revisión: `sql-sdd.md`, `rust-sdd.md`, `verification/rust-point-6.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`. No se atribuyen a esos archivos requisitos que no figuren en la guía recibida.
