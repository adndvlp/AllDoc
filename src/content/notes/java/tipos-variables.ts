// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/tipos-variables/definicion",
    "remember": "Un primitivo guarda un valor. Una variable de referencia guarda una referencia a un objeto o null.",
    "related": [
      "lenguajes/java/tipos-variables/primitivos",
      "lenguajes/java/tipos-variables/referencias-null"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/tipos-variables/definicion/ejemplo",
        "title": "Declara un número y una referencia a texto",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int cantidad = 4;\n        String producto = \"lápices\";\n        System.out.println(cantidad + \" \" + producto);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Declara un número y una referencia a texto.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 lápices\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4 lápices\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/primitivos",
    "remember": "Usa int para enteros habituales y long si el rango lo exige. El tipo del cálculo importa antes de guardar el resultado.",
    "related": [
      "lenguajes/java/tipos-variables/literales",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/tipos-variables/primitivos/ejemplo",
        "title": "Multiplica con long y observa el rango de byte",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        byte minimo = Byte.MIN_VALUE;\n        long unidades = 50_000L * 50_000;\n        double promedio = unidades / 4.0;\n        System.out.println(minimo);\n        System.out.println(unidades);\n        System.out.println((long) promedio);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Multiplica con long y observa el rango de byte.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-128\n2500000000\n625000000\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-128\n2500000000\n625000000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/literales",
    "remember": "Usa 0b para binario, 0x para hexadecimal y L para long. Agrupa dígitos con _ dentro del literal.",
    "note": "Un cero inicial marca un entero octal, salvo los prefijos de otras bases. Los literales decimales con punto son double de forma predeterminada.",
    "related": [
      "lenguajes/java/tipos-variables/primitivos",
      "lenguajes/java/tipos-variables/conversiones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10",
    "examples": [
      {
        "id": "java/tipos-variables/literales/ejemplo",
        "title": "Suma literales de distintas bases y formatos",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int binario = 0b1010;\n        int hexadecimal = 0x0F;\n        int octal = 010;\n        long presupuesto = 10_000_000_000L;\n        float mitad = 0.5F;\n        System.out.println(binario + hexadecimal + octal);\n        System.out.println(presupuesto);\n        System.out.println(mitad);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma literales de distintas bases y formatos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "33\n10000000000\n0.5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "33\n10000000000\n0.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/boolean-char",
    "remember": "Escribe un literal char con comillas simples. Si recorres texto Unicode, decide si necesitas unidades UTF-16 o puntos de código.",
    "related": [
      "lenguajes/java/cadenas/longitud-caracteres",
      "lenguajes/java/operadores/logicos"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/tipos-variables/boolean-char/ejemplo",
        "title": "Evalúa una condición y obtiene el valor numérico de un char",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        char letra = 'A';\n        boolean mayuscula = Character.isUpperCase(letra);\n        System.out.println(mayuscula);\n        System.out.println((int) letra);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Evalúa una condición y obtiene el valor numérico de un char.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\n65\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\n65\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/referencias-null",
    "remember": "Comprueba que una referencia tiene valor antes de usarla cuando la ausencia sea válida.",
    "related": [
      "lenguajes/java/operadores/igualdad",
      "lenguajes/java/operadores/ternario"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/tipos-variables/referencias-null/ejemplo",
        "title": "Distingue un valor ausente de una cadena presente",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String apodo = null;\n        System.out.println(apodo == null ? \"sin apodo\" : apodo.length());\n        apodo = \"Ana\";\n        System.out.println(apodo.length());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Distingue un valor ausente de una cadena presente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sin apodo\n3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "sin apodo\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/declaracion",
    "remember": "Para leer una variable local, todos los caminos que lleven a la lectura deben asignarle un valor.",
    "related": [
      "lenguajes/java/tipos-variables/inicializacion",
      "lenguajes/java/operadores/asignacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/tipos-variables/declaracion/ejemplo",
        "title": "Asigna un valor después de declarar una variable local",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int entregas;\n        entregas = 4;\n        System.out.println(entregas);\n        entregas = 7;\n        System.out.println(entregas);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Asigna un valor después de declarar una variable local.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n7\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/ambito",
    "remember": "Declara una variable en el bloque más pequeño que la necesita. Una variable declarada dentro de un bucle pertenece a esa iteración.",
    "related": [
      "lenguajes/java/sintaxis/sentencias",
      "lenguajes/java/bucles/for"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.3",
    "examples": [
      {
        "id": "java/tipos-variables/ambito/ejemplo",
        "title": "Crea un subtotal cada vez que se ejecuta el bloque del bucle",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        for (int cajas = 1; cajas <= 2; cajas++) {\n            int subtotal = cajas * 3;\n            total += subtotal;\n            System.out.println(subtotal);\n        }\n        System.out.println(total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea un subtotal cada vez que se ejecuta el bloque del bucle.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n6\n9\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\n6\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/final",
    "remember": "Usa static final para una constante de clase. Un array final conserva su referencia y sus elementos pueden cambiar.",
    "related": [
      "lenguajes/java/arrays/copia",
      "lenguajes/java/sintaxis/convenciones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/tipos-variables/final/ejemplo",
        "title": "Modifica un elemento de un array cuya referencia es final",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        final int[] stock = {3, 8};\n        stock[0] += 2;\n        System.out.println(stock[0]);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Modifica un elemento de un array cuya referencia es final.",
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
      },
      {
        "id": "java/tipos-variables/final/reasignacion-rechazada",
        "title": "Observa el diagnóstico al reasignar una variable final",
        "language": "java",
        "code": "public class ErrorFinal {\n    public static void main(String[] args) {\n        final int cantidad;\n        cantidad = 3;\n        cantidad = 4;\n    }\n}",
        "filename": "ErrorFinal.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorFinal.java",
        "instructions": "Observa el diagnóstico al reasignar una variable final.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 5,
          "fragment": "compiler.err.var.might.already.be.assigned: cantidad"
        },
        "mainClass": "ErrorFinal",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.var.might.already.be.assigned: cantidad",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/var",
    "remember": "Incluye un inicializador con tipo inferible. La variable conserva el tipo inferido durante su ámbito.",
    "related": [
      "lenguajes/java/tipos-variables/declaracion",
      "lenguajes/java/cadenas/string"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.4",
    "examples": [
      {
        "id": "java/tipos-variables/var/ejemplo",
        "title": "Infiere los tipos de un int y de un String",
        "language": "java",
        "code": "import java.util.Locale;\n\npublic class Main {\n    public static void main(String[] args) {\n        var cajas = 6;\n        var etiqueta = \"A\" + cajas;\n        System.out.println(etiqueta.toLowerCase(Locale.ROOT));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Infiere los tipos de un int y de un String.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 10.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "a6\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 10,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "a6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/conversiones",
    "remember": "Un cast de double a int trunca hacia cero en valores finitos dentro del rango. Algunas conversiones widening, como long a double, pueden perder precisión.",
    "related": [
      "lenguajes/java/operadores/aritmeticos",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html",
    "examples": [
      {
        "id": "java/tipos-variables/conversiones/ejemplo",
        "title": "Amplía un int y trunca un double negativo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int pedidos = 12;\n        long total = pedidos;\n        int truncado = (int) -3.9;\n        System.out.println(total);\n        System.out.println(truncado);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Amplía un int y trunca un double negativo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n-3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "12\n-3\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/tipos-variables/conversiones/texto-no-es-entero",
        "title": "Observa el diagnóstico al asignar String a int",
        "language": "java",
        "code": "public class ErrorTipo {\n    public static void main(String[] args) {\n        int total = \"3\";\n    }\n}",
        "filename": "ErrorTipo.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorTipo.java",
        "instructions": "Observa el diagnóstico al asignar String a int.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 3,
          "fragment": "compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.lang.String, int)"
        },
        "mainClass": "ErrorTipo",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.lang.String, int)",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/wrappers",
    "remember": "Compara valores de envoltorios con equals cuando corresponda. Desempaquetar un valor null lanza NullPointerException.",
    "related": [
      "lenguajes/java/tipos-variables/referencias-null",
      "lenguajes/java/operadores/igualdad"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.7",
    "examples": [
      {
        "id": "java/tipos-variables/wrappers/ejemplo",
        "title": "Empaqueta un entero y recupéralo como primitivo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        Integer pendiente = 42;\n        int completados = pendiente;\n        System.out.println(completados + 1);\n        System.out.println(Integer.valueOf(42).equals(pendiente));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Empaqueta un entero y recupéralo como primitivo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "43\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "43\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/tipos-variables/inicializacion",
    "remember": "Inicializa las variables locales antes de leerlas. Los campos numéricos empiezan en cero y los campos de referencia en null cuando les falta inicializador.",
    "related": [
      "lenguajes/java/tipos-variables/declaracion",
      "lenguajes/java/arrays/creacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-16.html",
    "examples": [
      {
        "id": "java/tipos-variables/inicializacion/ejemplo",
        "title": "Observa el valor por defecto de campos y elementos",
        "language": "java",
        "code": "public class Main {\n    static int pendientes;\n    static String etiqueta;\n\n    public static void main(String[] args) {\n        System.out.println(pendientes);\n        System.out.println(etiqueta == null);\n        System.out.println((new boolean[1])[0]);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa el valor por defecto de campos y elementos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\ntrue\nfalse\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0\ntrue\nfalse\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/tipos-variables/inicializacion/local-sin-valor",
        "title": "Observa el diagnóstico al leer una variable local sin asignar",
        "language": "java",
        "code": "public class ErrorLocal {\n    public static void main(String[] args) {\n        int total;\n        System.out.println(total);\n    }\n}",
        "filename": "ErrorLocal.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorLocal.java",
        "instructions": "Observa el diagnóstico al leer una variable local sin asignar.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 4,
          "fragment": "compiler.err.var.might.not.have.been.initialized: total"
        },
        "mainClass": "ErrorLocal",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.var.might.not.have.been.initialized: total",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  }
];
