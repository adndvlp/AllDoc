// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/sintaxis/definicion",
    "remember": "Distingue la expresión que calcula un valor, la declaración que le da nombre y la sentencia que lo usa.",
    "related": [
      "lenguajes/java/sintaxis/archivo-java",
      "lenguajes/java/sintaxis/sentencias"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html",
    "examples": [
      {
        "id": "java/sintaxis/definicion/ejemplo",
        "title": "Declara un valor y muéstralo desde un bloque",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int paquetes = 3 + 2;\n        System.out.println(paquetes);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Declara un valor y muéstralo desde un bloque.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/sintaxis/archivo-java",
    "remember": "Guarda `public class Main` en Main.java. Escribe los imports antes de la declaración de clase.",
    "related": [
      "lenguajes/java/introduccion/main",
      "lenguajes/java/sintaxis/convenciones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.3",
    "examples": [
      {
        "id": "java/sintaxis/archivo-java/ejemplo",
        "title": "Importa una clase y declara dos tipos en un archivo",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(Lote.medidas()));\n    }\n}\n\nclass Lote {\n    static int[] medidas() {\n        return new int[]{2, 5};\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Importa una clase y declara dos tipos en un archivo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[2, 5]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[2, 5]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/sintaxis/identificadores",
    "remember": "Elige nombres claros y evita palabras reservadas como class, int y return. Una letra Unicode puede formar parte de un identificador.",
    "note": "La variable Total existe solo para mostrar la diferencia de mayúsculas. En código normal, usa nombres que se distingan por sus palabras.",
    "related": [
      "lenguajes/java/sintaxis/convenciones",
      "lenguajes/java/tipos-variables/declaracion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.8",
    "examples": [
      {
        "id": "java/sintaxis/identificadores/ejemplo",
        "title": "Usa nombres Unicode y observa que las mayúsculas distinguen nombres",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int año = 21;\n        int total = 5;\n        int Total = 8;\n        System.out.println(año + total + Total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa nombres Unicode y observa que las mayúsculas distinguen nombres.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "34\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "34\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/sintaxis/comentarios",
    "remember": "Documenta lo que promete el método. Usa `@param` y `@return` cuando aporten contexto.",
    "note": "Genera la documentación del ejemplo con `javadoc -d docs Main.java`.",
    "related": [
      "lenguajes/java/introduccion/ide-api",
      "lenguajes/java/metodos/declaracion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html",
    "examples": [
      {
        "id": "java/sintaxis/comentarios/ejemplo",
        "title": "Documenta un cálculo y ejecútalo",
        "language": "java",
        "code": "public class Main {\n    /**\n     * Calcula el número de unidades de un pedido.\n     * @param cajas número de cajas\n     * @return unidades en cajas de seis\n     */\n    public static int unidades(int cajas) {\n        return cajas * 6;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(unidades(4)); // Cuatro cajas\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Documenta un cálculo y ejecútalo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/sintaxis/sentencias",
    "remember": "Termina declaraciones locales y asignaciones con punto y coma. Las llaves marcan el final de un bloque.",
    "related": [
      "lenguajes/java/tipos-variables/ambito",
      "lenguajes/java/operadores/asignacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.2",
    "examples": [
      {
        "id": "java/sintaxis/sentencias/ejemplo",
        "title": "Usa una variable temporal dentro de un bloque",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int total = 1;\n        {\n            int adicional = 4;\n            total += adicional;\n        }\n        System.out.println(total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa una variable temporal dentro de un bloque.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/sintaxis/convenciones",
    "remember": "Usa nombres que expliquen su función, como `calcularTotal` o `UNIDADES_POR_CAJA`.",
    "related": [
      "lenguajes/java/tipos-variables/final",
      "lenguajes/java/metodos/declaracion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.1",
    "examples": [
      {
        "id": "java/sintaxis/convenciones/ejemplo",
        "title": "Distingue por el nombre una constante, un método y una variable",
        "language": "java",
        "code": "public class Main {\n    static final int UNIDADES_POR_CAJA = 6;\n\n    static int calcularTotal(int cajas) {\n        return cajas * UNIDADES_POR_CAJA;\n    }\n\n    public static void main(String[] args) {\n        int totalUnidades = calcularTotal(4);\n        System.out.println(totalUnidades);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Distingue por el nombre una constante, un método y una variable.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
