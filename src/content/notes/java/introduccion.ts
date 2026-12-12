// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/introduccion/definicion",
    "remember": "Para tus primeros programas, guarda el código como Main.java y usa un JDK.",
    "related": [
      "lenguajes/java/introduccion/main",
      "lenguajes/java/introduccion/java-jvm-jdk-jre"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/introduccion/definicion/ejemplo",
        "title": "Muestra un saludo con un programa completo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hola, Java\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Muestra un saludo con un programa completo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Hola, Java\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Hola, Java\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/java-jvm-jdk-jre",
    "remember": "Instala un JDK si vas a compilar. La distribución de un entorno de ejecución separado depende del proveedor.",
    "related": [
      "lenguajes/java/introduccion/instalacion",
      "lenguajes/java/introduccion/bytecode"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.compiler/javax/tools/ToolProvider.html",
    "examples": [
      {
        "id": "java/introduccion/java-jvm-jdk-jre/ejemplo",
        "title": "Identifica las API de compilación y ejecución en un JDK",
        "language": "java",
        "code": "import javax.tools.ToolProvider;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ToolProvider.getSystemJavaCompiler() != null);\n        System.out.println(Runtime.getRuntime() != null);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Identifica las API de compilación y ejecución en un JDK.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/instalacion",
    "remember": "Ejecuta `java --version` y `javac --version` en la misma terminal. Para seguir este curso, elige una instalación de JDK 21.",
    "note": "Si tienes varias instalaciones, pon el directorio bin del JDK elegido al inicio de PATH. JAVA_HOME es la ruta al JDK que consultan algunas herramientas. Configura ambos para que correspondan al mismo JDK.",
    "related": [
      "lenguajes/java/introduccion/versiones",
      "lenguajes/java/introduccion/java-jvm-jdk-jre"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html",
    "examples": [
      {
        "id": "java/introduccion/instalacion/ejemplo",
        "title": "Comprueba que la VM satisface la versión de referencia",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Runtime.version().feature() >= 21);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba que la VM satisface la versión de referencia.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 10.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 10,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/main",
    "remember": "El lanzador invoca main sin crear una instancia. Los argumentos llegan como un array de cadenas.",
    "related": [
      "lenguajes/java/consola/argumentos",
      "lenguajes/java/metodos/static"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/introduccion/main/ejemplo",
        "title": "Separa el punto de entrada del mensaje",
        "language": "java",
        "code": "public class Main {\n    static String saludo() {\n        return \"Hola desde main\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(saludo());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Separa el punto de entrada del mensaje.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Hola desde main\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Hola desde main\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/compilar-ejecutar",
    "remember": "En una carpeta de trabajo nueva, compila Main.java. Después ejecuta `java Main` desde esa carpeta.",
    "note": "Para indicar explícitamente que las clases están en la carpeta actual puedes ejecutar `java -cp . Main`.",
    "related": [
      "lenguajes/java/introduccion/bytecode",
      "lenguajes/java/introduccion/archivo-fuente"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html",
    "examples": [
      {
        "id": "java/introduccion/compilar-ejecutar/ejemplo",
        "title": "Compila Main.java y ejecuta la clase compilada",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(12, 8));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compila Main.java y ejecuta la clase compilada.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/bytecode",
    "remember": "Inspecciona el bytecode del ejemplo con `javap -c Main` después de compilar. Busca la instrucción que invoca println.",
    "related": [
      "lenguajes/java/introduccion/compilar-ejecutar",
      "lenguajes/java/introduccion/java-jvm-jdk-jre"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html",
    "examples": [
      {
        "id": "java/introduccion/bytecode/ejemplo",
        "title": "Genera una clase y produce un resultado desde la JVM",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(4 * args.length + 6);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Genera una clase y produce un resultado desde la JVM.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/archivo-fuente",
    "remember": "En una carpeta con Main.java, prueba `java Main.java` e identifica la misma salida de la receta.",
    "related": [
      "lenguajes/java/introduccion/compilar-ejecutar",
      "lenguajes/java/introduccion/versiones"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/introduccion/archivo-fuente/ejemplo",
        "title": "Obtén la misma salida a partir del archivo fuente",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Modo fuente\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Obtén la misma salida a partir del archivo fuente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 11.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Modo fuente\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 11,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Modo fuente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/jshell",
    "remember": "En la terminal ejecuta `jshell`, escribe `int cajas = 4;` y luego `cajas * 6`. Observa el valor 24 y sal con `/exit`.",
    "note": "JShell conserva las declaraciones entre entradas de una sesión. La receta muestra el mismo cálculo como programa compilable.",
    "related": [
      "lenguajes/java/introduccion/archivo-fuente",
      "lenguajes/java/operadores/aritmeticos"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jshell.html",
    "examples": [
      {
        "id": "java/introduccion/jshell/ejemplo",
        "title": "Reproduce el cálculo en un archivo Java",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int cajas = 4;\n        System.out.println(cajas * 6);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Reproduce el cálculo en un archivo Java.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/ide-api",
    "remember": "Antes de usar un método sugerido por el IDE, abre su documentación y verifica qué devuelve y qué versión requiere.",
    "note": "Math.floorDiv redondea hacia abajo. La división entera con / trunca hacia cero.",
    "related": [
      "lenguajes/java/operadores/aritmeticos",
      "lenguajes/java/sintaxis/comentarios"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html#floorDiv(int,int)",
    "examples": [
      {
        "id": "java/introduccion/ide-api/ejemplo",
        "title": "Usa Math.floorDiv para un cociente redondeado hacia abajo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.floorDiv(-7, 3));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa Math.floorDiv para un cociente redondeado hacia abajo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/introduccion/versiones",
    "remember": "Elige el destino que requiere tu entorno. Prueba también en el runtime de destino cuando quieras confirmar compatibilidad de ejecución.",
    "note": "Con un JDK compatible, sustituye `--release 21` por `--release 8` para este ejemplo. El formato .class depende del destino aunque el compilador instalado sea más reciente.",
    "related": [
      "lenguajes/java/introduccion/instalacion",
      "lenguajes/java/cadenas/split-join"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html",
    "examples": [
      {
        "id": "java/introduccion/versiones/ejemplo",
        "title": "Compila el mismo código con una API disponible desde Java 8",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(String.join(\"-\", \"a\", \"b\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compila el mismo código con una API disponible desde Java 8.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "a-b\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "a-b\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
