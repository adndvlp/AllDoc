// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/paquetes-modulos/definicion",
    "remember": "Usa nombres de paquete que eviten colisiones. Para un proyecto modular, declara qué paquetes ofrece a otros módulos.",
    "related": [
      "lenguajes/java/paquetes-modulos/package",
      "lenguajes/java/paquetes-modulos/jpms"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html",
    "examples": [
      {
        "id": "java/paquetes-modulos/definicion/ejemplo",
        "title": "Muestra el nombre cualificado de un tipo de la biblioteca estándar",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.ArrayList.class.getName());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Muestra el nombre cualificado de un tipo de la biblioteca estándar.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "java.util.ArrayList\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "java.util.ArrayList\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/package",
    "remember": "Coloca los archivos bajo directorios que correspondan al paquete. Invoca la clase con su nombre cualificado.",
    "related": [
      "lenguajes/java/paquetes-modulos/import",
      "lenguajes/java/paquetes-modulos/classpath"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.4",
    "examples": [
      {
        "id": "java/paquetes-modulos/package/paquete-basico",
        "title": "Usa una clase declarada en otro paquete y muestra su nombre",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.datos.Caja;\n\npublic class Main {\n    public static void main(String[] args) {\n        Caja caja = new Caja(4);\n        System.out.println(caja.getClass().getName());\n    }\n}",
        "filename": "src/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java\njava -cp out demo.app.Main",
        "instructions": "Usa una clase declarada en otro paquete y muestra su nombre.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "demo.datos.Caja\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo/datos/Caja.java",
            "language": "java",
            "code": "package demo.datos;\n\npublic final class Caja {\n    private final int stock;\n\n    public Caja(int stock) {\n        this.stock = stock;\n    }\n\n    public int stock() {\n        return stock;\n    }\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/package/paquete-basico.zip",
        "mainClass": "demo.app.Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "classpath",
        "textOutput": "demo.datos.Caja\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/import",
    "remember": "Evita imports ambiguos. Usa el nombre cualificado cuando dos tipos tengan el mismo nombre simple.",
    "related": [
      "lenguajes/java/paquetes-modulos/package",
      "lenguajes/java/metodos/static"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.5",
    "examples": [
      {
        "id": "java/paquetes-modulos/import/ejemplo",
        "title": "Usa un import de tipo y otro de una operación estática",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\n\nimport static java.lang.Math.max;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> lotes = Arrays.asList(4, 8);\n        System.out.println(max(lotes.get(0), lotes.get(1)));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa un import de tipo y otro de una operación estática.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/classpath",
    "remember": "Con javac -d out y java -cp out, indica out como raíz. El lanzador recibe demo.app.Main con puntos.",
    "related": [
      "lenguajes/java/paquetes-modulos/multifichero",
      "lenguajes/java/paquetes-modulos/module-path"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/paquetes-modulos/classpath/nombre-clase",
        "title": "Lanza una clase de un paquete desde la raíz de clases compiladas",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.datos.Caja;\n\npublic class Main {\n    public static void main(String[] args) {\n        Caja caja = new demo.datos.Caja(5);\n        System.out.println(Main.class.getName() + \" \" + caja.stock());\n    }\n}",
        "filename": "src/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java\njava -cp out demo.app.Main",
        "instructions": "Lanza una clase de un paquete desde la raíz de clases compiladas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "demo.app.Main 5\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo/datos/Caja.java",
            "language": "java",
            "code": "package demo.datos;\n\npublic final class Caja {\n    private final int stock;\n\n    public Caja(int stock) {\n        this.stock = stock;\n    }\n\n    public int stock() {\n        return stock;\n    }\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/classpath/nombre-clase.zip",
        "mainClass": "demo.app.Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "classpath",
        "textOutput": "demo.app.Main 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/multifichero",
    "remember": "Compila desde la raíz del proyecto, indicando todos los archivos de la receta y un directorio de salida.",
    "related": [
      "lenguajes/java/paquetes-modulos/classpath",
      "lenguajes/java/paquetes-modulos/jar"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html",
    "examples": [
      {
        "id": "java/paquetes-modulos/multifichero/compilar-dos-clases",
        "title": "Compila dos paquetes y consulta el stock desde la clase principal",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.datos.Caja;\n\npublic class Main {\n    public static void main(String[] args) {\n        Caja caja = new Caja(12);\n        System.out.println(\"stock \" + caja.stock());\n    }\n}",
        "filename": "src/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java\njava -cp out demo.app.Main",
        "instructions": "Compila dos paquetes y consulta el stock desde la clase principal.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "stock 12\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo/datos/Caja.java",
            "language": "java",
            "code": "package demo.datos;\n\npublic final class Caja {\n    private final int stock;\n\n    public Caja(int stock) {\n        this.stock = stock;\n    }\n\n    public int stock() {\n        return stock;\n    }\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/multifichero/compilar-dos-clases.zip",
        "mainClass": "demo.app.Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "classpath",
        "textOutput": "stock 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/jar",
    "remember": "Empaqueta las clases desde su raíz con -C out. Usa java -jar para iniciar la clase que indica el manifiesto.",
    "related": [
      "lenguajes/java/paquetes-modulos/multifichero",
      "lenguajes/java/paquetes-modulos/module-path"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jar.html",
    "examples": [
      {
        "id": "java/paquetes-modulos/jar/jar-ejecutable",
        "title": "Empaqueta dos clases y ejecuta el JAR",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.datos.Caja;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"JAR \" + new Caja(7).stock());\n    }\n}",
        "filename": "src/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out src/demo/app/Main.java src/demo/datos/Caja.java\njar --create --file ejemplo.jar --main-class demo.app.Main -C out .\njava -jar ejemplo.jar",
        "instructions": "Empaqueta dos clases y ejecuta el JAR.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "JAR 7\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo/datos/Caja.java",
            "language": "java",
            "code": "package demo.datos;\n\npublic final class Caja {\n    private final int stock;\n\n    public Caja(int stock) {\n        this.stock = stock;\n    }\n\n    public int stock() {\n        return stock;\n    }\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/jar/jar-ejecutable.zip",
        "mainClass": "demo.app.Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "jar",
        "textOutput": "JAR 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/jpms",
    "remember": "Cada raíz de módulo tiene su descriptor. Compila los módulos juntos con --module-source-path y usa sus nombres para ejecutarlos.",
    "related": [
      "lenguajes/java/paquetes-modulos/directivas",
      "lenguajes/java/paquetes-modulos/module-path"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.7",
    "examples": [
      {
        "id": "java/paquetes-modulos/jpms/modulos-nombrados",
        "title": "Compila dos módulos y comprueba el nombre del módulo de arranque",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.api.Inventario;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getModule().getName());\n        System.out.println(Inventario.stock());\n    }\n}",
        "filename": "src/demo.app/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out --module-source-path src src/demo.app/demo/app/Main.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java\njava --module-path out -m demo.app/demo.app.Main",
        "instructions": "Compila dos módulos y comprueba el nombre del módulo de arranque.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "demo.app\n8\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo.app/module-info.java",
            "language": "java",
            "code": "module demo.app {\n    requires demo.lib;\n}"
          },
          {
            "path": "src/demo.lib/module-info.java",
            "language": "java",
            "code": "module demo.lib {\n    exports demo.api;\n    opens demo.oculto to demo.app;\n}"
          },
          {
            "path": "src/demo.lib/demo/api/Inventario.java",
            "language": "java",
            "code": "package demo.api;\n\npublic final class Inventario {\n    private Inventario() {}\n\n    public static int stock() {\n        return 8;\n    }\n}"
          },
          {
            "path": "src/demo.lib/demo/oculto/Secreto.java",
            "language": "java",
            "code": "package demo.oculto;\n\npublic final class Secreto {\n    private static final String ETIQUETA = \"interno\";\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/jpms/modulos-nombrados.zip",
        "mainClass": "demo.app.Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "module",
        "moduleName": "demo.app",
        "textOutput": "demo.app\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/directivas",
    "remember": "Usa exports para la API pública. Si una herramienta necesita reflexión profunda, limita opens al módulo que la requiere.",
    "related": [
      "lenguajes/java/paquetes-modulos/jpms",
      "lenguajes/java/paquetes-modulos/module-path"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.7.2",
    "examples": [
      {
        "id": "java/paquetes-modulos/directivas/exportar-y-abrir",
        "title": "Usa un paquete exportado y lee por reflexión uno abierto",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.api.Inventario;\nimport java.lang.reflect.Field;\n\npublic class Main {\n    public static void main(String[] args) throws ReflectiveOperationException {\n        System.out.println(Inventario.stock());\n        Class<?> tipo = Class.forName(\"demo.oculto.Secreto\");\n        Field campo = tipo.getDeclaredField(\"ETIQUETA\");\n        campo.setAccessible(true);\n        System.out.println(campo.get(null));\n    }\n}",
        "filename": "src/demo.app/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out --module-source-path src src/demo.app/demo/app/Main.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java\njava --module-path out -m demo.app/demo.app.Main",
        "instructions": "Usa un paquete exportado y lee por reflexión uno abierto.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\ninterno\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo.app/module-info.java",
            "language": "java",
            "code": "module demo.app {\n    requires demo.lib;\n}"
          },
          {
            "path": "src/demo.lib/module-info.java",
            "language": "java",
            "code": "module demo.lib {\n    exports demo.api;\n    opens demo.oculto to demo.app;\n}"
          },
          {
            "path": "src/demo.lib/demo/api/Inventario.java",
            "language": "java",
            "code": "package demo.api;\n\npublic final class Inventario {\n    private Inventario() {}\n\n    public static int stock() {\n        return 8;\n    }\n}"
          },
          {
            "path": "src/demo.lib/demo/oculto/Secreto.java",
            "language": "java",
            "code": "package demo.oculto;\n\npublic final class Secreto {\n    private static final String ETIQUETA = \"interno\";\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/directivas/exportar-y-abrir.zip",
        "mainClass": "demo.app.Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "module",
        "moduleName": "demo.app",
        "textOutput": "8\ninterno\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/paquetes-modulos/directivas/import-no-exportado",
        "title": "Observa el rechazo de un import de un paquete abierto pero sin exportar",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.oculto.Secreto;\n\npublic class ErrorAcceso {\n    public static void main(String[] args) {\n        System.out.println(Secreto.class.getName());\n    }\n}",
        "filename": "src/demo.app/demo/app/ErrorAcceso.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics -d out --module-source-path src src/demo.app/demo/app/ErrorAcceso.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java",
        "instructions": "Observa el rechazo de un import de un paquete abierto pero sin exportar.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 3,
          "fragment": "compiler.err.package.not.visible: demo.oculto, (compiler.misc.not.def.access.not.exported: demo.oculto, demo.lib)"
        },
        "sourceFiles": [
          {
            "path": "src/demo.app/module-info.java",
            "language": "java",
            "code": "module demo.app {\n    requires demo.lib;\n}"
          },
          {
            "path": "src/demo.lib/module-info.java",
            "language": "java",
            "code": "module demo.lib {\n    exports demo.api;\n    opens demo.oculto to demo.app;\n}"
          },
          {
            "path": "src/demo.lib/demo/api/Inventario.java",
            "language": "java",
            "code": "package demo.api;\n\npublic final class Inventario {\n    private Inventario() {}\n\n    public static int stock() {\n        return 8;\n    }\n}"
          },
          {
            "path": "src/demo.lib/demo/oculto/Secreto.java",
            "language": "java",
            "code": "package demo.oculto;\n\npublic final class Secreto {\n    private static final String ETIQUETA = \"interno\";\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/directivas/import-no-exportado.zip",
        "mainClass": "demo.app.ErrorAcceso",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "module",
        "moduleName": "demo.app",
        "textOutput": "compiler.err.package.not.visible: demo.oculto, (compiler.misc.not.def.access.not.exported: demo.oculto, demo.lib)",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/module-path",
    "remember": "Indica --module-path para estos módulos compilados y -m módulo/clase para elegir la entrada.",
    "related": [
      "lenguajes/java/paquetes-modulos/jpms",
      "lenguajes/java/paquetes-modulos/classpath"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/paquetes-modulos/module-path/lanzar-modulo",
        "title": "Lanza la aplicación y muestra el módulo del que procede Inventario",
        "language": "java",
        "code": "package demo.app;\n\nimport demo.api.Inventario;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Inventario.class.getModule().getName());\n        System.out.println(Inventario.stock());\n    }\n}",
        "filename": "src/demo.app/demo/app/Main.java",
        "commands": "javac --release 21 -encoding UTF-8 -d out --module-source-path src src/demo.app/demo/app/Main.java src/demo.app/module-info.java src/demo.lib/module-info.java src/demo.lib/demo/api/Inventario.java src/demo.lib/demo/oculto/Secreto.java\njava --module-path out -m demo.app/demo.app.Main",
        "instructions": "Lanza la aplicación y muestra el módulo del que procede Inventario.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "demo.lib\n8\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "src/demo.app/module-info.java",
            "language": "java",
            "code": "module demo.app {\n    requires demo.lib;\n}"
          },
          {
            "path": "src/demo.lib/module-info.java",
            "language": "java",
            "code": "module demo.lib {\n    exports demo.api;\n    opens demo.oculto to demo.app;\n}"
          },
          {
            "path": "src/demo.lib/demo/api/Inventario.java",
            "language": "java",
            "code": "package demo.api;\n\npublic final class Inventario {\n    private Inventario() {}\n\n    public static int stock() {\n        return 8;\n    }\n}"
          },
          {
            "path": "src/demo.lib/demo/oculto/Secreto.java",
            "language": "java",
            "code": "package demo.oculto;\n\npublic final class Secreto {\n    private static final String ETIQUETA = \"interno\";\n}"
          }
        ],
        "archive": "proyectos/paquetes-modulos/module-path/lanzar-modulo.zip",
        "mainClass": "demo.app.Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "module",
        "moduleName": "demo.app",
        "textOutput": "demo.lib\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/paquetes-modulos/herramientas",
    "remember": "Tras compilar, usa javap -c Main. Ejecuta javadoc -d docs Main.java para generar una página con el contrato del método.",
    "related": [
      "lenguajes/java/introduccion/bytecode",
      "lenguajes/java/sintaxis/comentarios"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html",
    "examples": [
      {
        "id": "java/paquetes-modulos/herramientas/ejemplo",
        "title": "Documenta y ejecuta un método que calcula unidades",
        "language": "java",
        "code": "public class Main {\n    /**\n     * Calcula las unidades de un lote de cajas de seis.\n     * @param cajas cantidad de cajas\n     * @return unidades totales\n     */\n    public static int unidades(int cajas) {\n        return cajas * 6;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(unidades(3));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Documenta y ejecuta un método que calcula unidades.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
