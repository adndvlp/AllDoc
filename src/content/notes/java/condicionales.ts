// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/condicionales/definicion",
    "remember": "Usa if para intervalos y condiciones combinadas. Usa switch para alternativas discretas cuando sus casos sean claros.",
    "related": [
      "lenguajes/java/condicionales/if",
      "lenguajes/java/condicionales/switch"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "examples": [
      {
        "id": "java/condicionales/definicion/ejemplo",
        "title": "Aplica un recargo cuando el pedido es urgente",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        boolean urgente = true;\n        int tarifa = 12;\n        if (urgente) {\n            tarifa += 4;\n        }\n        System.out.println(tarifa);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Aplica un recargo cuando el pedido es urgente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "16\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/condicionales/if",
    "remember": "Usa llaves incluso si hay una sola sentencia. La condición debe tener tipo boolean.",
    "related": [
      "lenguajes/java/condicionales/else-if",
      "lenguajes/java/operadores/relacionales"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9",
    "examples": [
      {
        "id": "java/condicionales/if/ejemplo",
        "title": "Aplica una bonificación solo cuando el valor supera el umbral",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int puntos = 60;\n        if (puntos >= 50) {\n            puntos += 10;\n        }\n        System.out.println(puntos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Aplica una bonificación solo cuando el valor supera el umbral.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "70\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "70\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/condicionales/else-if",
    "remember": "Ordena los umbrales para que las condiciones más amplias queden después de las más específicas.",
    "related": [
      "lenguajes/java/condicionales/if",
      "lenguajes/java/condicionales/ejercicio-clasificacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9",
    "examples": [
      {
        "id": "java/condicionales/else-if/ejemplo",
        "title": "Selecciona la primera tarifa que coincide",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int kilos = 12;\n        if (kilos >= 20) {\n            System.out.println(\"pesado\");\n        } else if (kilos >= 10) {\n            System.out.println(\"mediano\");\n        } else {\n            System.out.println(\"ligero\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Selecciona la primera tarifa que coincide.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "mediano\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "mediano\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/condicionales/anidadas",
    "remember": "Usa llaves para mostrar a qué if corresponde cada else.",
    "related": [
      "lenguajes/java/condicionales/else-if",
      "lenguajes/java/operadores/logicos"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9",
    "examples": [
      {
        "id": "java/condicionales/anidadas/ejemplo",
        "title": "Comprueba disponibilidad antes de elegir el tipo de envío",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int stock = 3;\n        boolean urgente = true;\n        if (stock > 0) {\n            if (urgente) {\n                System.out.println(\"express\");\n            } else {\n                System.out.println(\"ordinario\");\n            }\n        } else {\n            System.out.println(\"pendiente\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba disponibilidad antes de elegir el tipo de envío.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "express\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "express\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/condicionales/switch",
    "remember": "Escribe break al terminar un caso independiente. Puedes colocar juntas varias etiquetas que comparten el mismo cuerpo.",
    "related": [
      "lenguajes/java/condicionales/switch-expression",
      "lenguajes/java/bucles/break-continue"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11",
    "examples": [
      {
        "id": "java/condicionales/switch/ejemplo",
        "title": "Comparte un cuerpo entre dos etiquetas y termina con break",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String zona = \"N\";\n        switch (zona) {\n            case \"N\":\n            case \"S\":\n                System.out.println(\"ruta periférica\");\n                break;\n            case \"C\":\n                System.out.println(\"ruta central\");\n                break;\n            default:\n                System.out.println(\"zona inválida\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comparte un cuerpo entre dos etiquetas y termina con break.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ruta periférica\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "ruta periférica\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/condicionales/switch-expression",
    "remember": "Usa yield dentro de un bloque de una expresión switch. Con flechas, la ejecución queda en el caso elegido.",
    "related": [
      "lenguajes/java/condicionales/switch",
      "lenguajes/java/operadores/ternario"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.28",
    "examples": [
      {
        "id": "java/condicionales/switch-expression/ejemplo",
        "title": "Calcula una tarifa con un caso de varias sentencias",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String servicio = \"express\";\n        int cajas = 3;\n        int precio = switch (servicio) {\n            case \"recogida\" -> 0;\n            case \"express\" -> {\n                int base = 16;\n                yield base + cajas * 2;\n            }\n            default -> 8;\n        };\n        System.out.println(precio);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula una tarifa con un caso de varias sentencias.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 14.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "22\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 14,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "22\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/condicionales/ejercicio-clasificacion",
    "remember": "Prueba el valor inmediatamente anterior a cada umbral y el propio umbral.",
    "related": [
      "lenguajes/java/condicionales/else-if",
      "lenguajes/java/metodos/return"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "examples": [
      {
        "id": "java/condicionales/ejercicio-clasificacion/ejemplo",
        "title": "Clasifica cinco notas y comprueba los extremos de aprobación",
        "language": "java",
        "code": "public class Main {\n    static String clasificar(int nota) {\n        if (nota < 0 || nota > 100) {\n            return \"inválida\";\n        }\n        if (nota >= 90) {\n            return \"sobresaliente\";\n        }\n        if (nota >= 60) {\n            return \"aprobada\";\n        }\n        return \"insuficiente\";\n    }\n\n    public static void main(String[] args) {\n        for (int nota : new int[]{-1, 59, 60, 89, 90, 101}) {\n            System.out.println(nota + \" \" + clasificar(nota));\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Clasifica cinco notas y comprueba los extremos de aprobación.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-1 inválida\n59 insuficiente\n60 aprobada\n89 aprobada\n90 sobresaliente\n101 inválida\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-1 inválida\n59 insuficiente\n60 aprobada\n89 aprobada\n90 sobresaliente\n101 inválida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
