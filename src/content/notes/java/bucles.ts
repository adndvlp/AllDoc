// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/bucles/definicion",
    "remember": "Identifica qué cambia en cada vuelta y cuándo se alcanza la condición de salida.",
    "related": [
      "lenguajes/java/bucles/for",
      "lenguajes/java/bucles/while"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "examples": [
      {
        "id": "java/bucles/definicion/ejemplo",
        "title": "Repite una operación tres veces con un contador",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (int caja = 1; caja <= 3; caja++) {\n            System.out.println(\"Caja \" + caja);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Repite una operación tres veces con un contador.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Caja 1\nCaja 2\nCaja 3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Caja 1\nCaja 2\nCaja 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/while",
    "remember": "Actualiza el dato que controla la condición dentro del bucle.",
    "related": [
      "lenguajes/java/bucles/do-while",
      "lenguajes/java/bucles/acumuladores"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.12",
    "examples": [
      {
        "id": "java/bucles/while/ejemplo",
        "title": "Cuenta las divisiones necesarias para bajar a uno",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int piezas = 16;\n        int pasos = 0;\n        while (piezas > 1) {\n            piezas /= 2;\n            pasos++;\n        }\n        System.out.println(pasos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cuenta las divisiones necesarias para bajar a uno.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/do-while",
    "remember": "Escribe el punto y coma después de la condición final.",
    "related": [
      "lenguajes/java/bucles/while",
      "lenguajes/java/sintaxis/sentencias"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.13",
    "examples": [
      {
        "id": "java/bucles/do-while/ejemplo",
        "title": "Observa una vuelta con una condición que ya es falsa",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int intentos = 0;\n        do {\n            intentos++;\n        } while (intentos < 0);\n        System.out.println(intentos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa una vuelta con una condición que ya es falsa.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/for",
    "remember": "Al recorrer un array por índice, comienza en cero y exige i < array.length.",
    "related": [
      "lenguajes/java/arrays/indices",
      "lenguajes/java/arrays/for-each"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14",
    "examples": [
      {
        "id": "java/bucles/for/ejemplo",
        "title": "Recorre posiciones válidas y muestra índice y valor",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[] pedidos = {6, 2, 8};\n        for (int i = 0; i < pedidos.length; i++) {\n            System.out.println(i + \" \" + pedidos[i]);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Recorre posiciones válidas y muestra índice y valor.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0 6\n1 2\n2 8\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0 6\n1 2\n2 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/break-continue",
    "remember": "Usa continue para saltar un elemento y break para indicar que la búsqueda terminó.",
    "related": [
      "lenguajes/java/bucles/etiquetas",
      "lenguajes/java/bucles/ejercicio-busqueda"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.15",
    "examples": [
      {
        "id": "java/bucles/break-continue/ejemplo",
        "title": "Omite ceros y detén el proceso al encontrar un negativo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (int cantidad : new int[]{4, 0, 6, -1, 8}) {\n            if (cantidad < 0) {\n                break;\n            }\n            if (cantidad == 0) {\n                continue;\n            }\n            System.out.println(cantidad);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Omite ceros y detén el proceso al encontrar un negativo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n6\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4\n6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/etiquetas",
    "remember": "Pon una etiqueta descriptiva en el bucle externo si necesitas salir de varios niveles a la vez.",
    "related": [
      "lenguajes/java/bucles/anidados",
      "lenguajes/java/bucles/break-continue"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.7",
    "examples": [
      {
        "id": "java/bucles/etiquetas/ejemplo",
        "title": "Encuentra el primer número negativo y sal de ambos bucles",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] medidas = {{2, 3}, {5, -4}, {-2}};\n        filas:\n        for (int[] fila : medidas) {\n            for (int medida : fila) {\n                if (medida < 0) {\n                    System.out.println(medida);\n                    break filas;\n                }\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Encuentra el primer número negativo y sal de ambos bucles.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-4\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/anidados",
    "remember": "Si las filas tienen tamaños distintos, calcula el límite interior con la longitud de la fila actual.",
    "related": [
      "lenguajes/java/arrays/multidimensionales",
      "lenguajes/java/bucles/etiquetas"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "examples": [
      {
        "id": "java/bucles/anidados/ejemplo",
        "title": "Recorre cada coordenada de un array irregular",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] filas = {{3, 5}, {8}};\n        for (int i = 0; i < filas.length; i++) {\n            for (int j = 0; j < filas[i].length; j++) {\n                System.out.println(i + \",\" + j + \" \" + filas[i][j]);\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Recorre cada coordenada de un array irregular.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0,0 3\n0,1 5\n1,0 8\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0,0 3\n0,1 5\n1,0 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/acumuladores",
    "remember": "Inicializa la suma y el conteo en cero. Actualízalos únicamente cuando el dato cumple el filtro.",
    "related": [
      "lenguajes/java/operadores/asignacion",
      "lenguajes/java/arrays/for-each"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "examples": [
      {
        "id": "java/bucles/acumuladores/ejemplo",
        "title": "Suma y cuenta solo las cantidades positivas",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        int aceptadas = 0;\n        for (int cantidad : new int[]{3, -2, 7, 0}) {\n            if (cantidad > 0) {\n                total += cantidad;\n                aceptadas++;\n            }\n        }\n        System.out.println(total);\n        System.out.println(aceptadas);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma y cuenta solo las cantidades positivas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "10\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/bucles/ejercicio-busqueda",
    "remember": "Devuelve un índice válido cuando encuentres el objetivo. Reserva -1 para indicar ausencia.",
    "related": [
      "lenguajes/java/bucles/for",
      "lenguajes/java/arrays/orden-busqueda"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "examples": [
      {
        "id": "java/bucles/ejercicio-busqueda/ejemplo",
        "title": "Encuentra la primera coincidencia y comprueba un objetivo ausente",
        "language": "java",
        "code": "public class Main {\n    static int indice(int[] lotes, int objetivo) {\n        for (int i = 0; i < lotes.length; i++) {\n            if (lotes[i] == objetivo) {\n                return i;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] lotes = {8, 3, 3, 9};\n        System.out.println(indice(lotes, 3));\n        System.out.println(indice(lotes, 7));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Encuentra la primera coincidencia y comprueba un objetivo ausente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n-1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "1\n-1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
