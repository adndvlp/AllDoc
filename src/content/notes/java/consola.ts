// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/consola/definicion",
    "remember": "Envía resultados a System.out y avisos a System.err. Esto permite redirigirlos por separado.",
    "note": "Escribe A17 y presiona Enter para reproducir la salida.",
    "related": [
      "lenguajes/java/consola/scanner",
      "lenguajes/java/consola/stderr"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html",
    "examples": [
      {
        "id": "java/consola/definicion/ejemplo",
        "title": "Recibe un dato por entrada estándar y confirma su lectura",
        "language": "java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (Scanner entrada = new Scanner(System.in, \"UTF-8\")) {\n            System.out.println(\"Pedido \" + entrada.nextLine());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Recibe un dato por entrada estándar y confirma su lectura.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pedido A17\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "stdin": "A17\n",
        "textOutput": "Pedido A17\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/consola/print-println",
    "remember": "Combina print y println si quieres que una etiqueta y su valor queden en la misma línea.",
    "related": [
      "lenguajes/java/consola/printf",
      "lenguajes/java/consola/stderr"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/PrintStream.html",
    "examples": [
      {
        "id": "java/consola/print-println/ejemplo",
        "title": "Escribe dos etiquetas en líneas diferentes",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.print(\"Cajas \");\n        System.out.println(3);\n        System.out.println(\"Pedido completo\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Escribe dos etiquetas en líneas diferentes.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cajas 3\nPedido completo\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Cajas 3\nPedido completo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/consola/printf",
    "remember": "Indica Locale.ROOT cuando la salida deba conservar el punto decimal en cualquier equipo.",
    "related": [
      "lenguajes/java/consola/print-println",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html",
    "examples": [
      {
        "id": "java/consola/printf/ejemplo",
        "title": "Imprime un precio con dos decimales",
        "language": "java",
        "code": "import java.util.Locale;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.printf(Locale.ROOT, \"%s %d a %.2f%n\", \"Cajas\", 3, 12.5);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Imprime un precio con dos decimales.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cajas 3 a 12.50\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Cajas 3 a 12.50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/consola/stderr",
    "remember": "Dirige los avisos a System.err. Si rediriges solo System.out, los avisos siguen en su canal.",
    "related": [
      "lenguajes/java/consola/definicion",
      "lenguajes/java/consola/print-println"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html",
    "examples": [
      {
        "id": "java/consola/stderr/ejemplo",
        "title": "Mantiene el resultado y el aviso en canales separados",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Total 18\");\n        System.err.println(\"Aviso: se usó el precio base\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Mantiene el resultado y el aviso en canales separados.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total 18\n",
          "stderr": "Aviso: se usó el precio base\n",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Total 18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/consola/scanner",
    "remember": "Tras leer un token con nextInt, consume el resto de su línea antes de leer el nombre de la siguiente.",
    "note": "Introduce primero 3 y después Ana Ruiz, cada valor en su propia línea. Cerrar el Scanner de este programa también cierra System.in.",
    "related": [
      "lenguajes/java/consola/parseo",
      "lenguajes/java/consola/definicion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html",
    "examples": [
      {
        "id": "java/consola/scanner/ejemplo",
        "title": "Lee la cantidad de la primera línea y el nombre completo de la segunda",
        "language": "java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (Scanner entrada = new Scanner(System.in, \"UTF-8\")) {\n            int cajas = entrada.nextInt();\n            entrada.nextLine();\n            String nombre = entrada.nextLine();\n            System.out.println(nombre + \" pidió \" + cajas + \" cajas\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee la cantidad de la primera línea y el nombre completo de la segunda.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ana Ruiz pidió 3 cajas\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "stdin": "3\nAna Ruiz\n",
        "textOutput": "Ana Ruiz pidió 3 cajas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/consola/parseo",
    "remember": "Separa la conversión de las reglas de tu programa. Un entero negativo puede convertirse correctamente y quedar fuera del rango permitido.",
    "related": [
      "lenguajes/java/consola/scanner",
      "lenguajes/java/consola/argumentos"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html#parseInt(java.lang.String)",
    "examples": [
      {
        "id": "java/consola/parseo/ejemplo",
        "title": "Diferencia un entero válido, uno negativo y texto inválido",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (String texto : new String[]{\" 12 \", \"-3\", \"docena\"}) {\n            try {\n                int cantidad = Integer.parseInt(texto.trim());\n                System.out.println(cantidad >= 0 ? \"cantidad \" + cantidad : \"fuera de rango\");\n            } catch (NumberFormatException error) {\n                System.out.println(\"entero inválido\");\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Diferencia un entero válido, uno negativo y texto inválido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "cantidad 12\nfuera de rango\nentero inválido\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "cantidad 12\nfuera de rango\nentero inválido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/consola/argumentos",
    "remember": "Comprueba args.length antes de acceder a sus elementos y convierte los valores que deban ser números.",
    "related": [
      "lenguajes/java/introduccion/main",
      "lenguajes/java/consola/parseo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/consola/argumentos/ejemplo",
        "title": "Ejecuta un programa con un nombre y una cantidad",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        if (args.length != 2) {\n            System.err.println(\"Indica nombre y cantidad\");\n            return;\n        }\n        int cajas = Integer.parseInt(args[1]);\n        System.out.println(args[0] + \" pidió \" + cajas + \" cajas\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main Ana 3",
        "instructions": "Ejecuta un programa con un nombre y una cantidad.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ana pidió 3 cajas\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "args": [
          "Ana",
          "3"
        ],
        "textOutput": "Ana pidió 3 cajas\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
