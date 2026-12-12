// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/operadores/definicion",
    "remember": "Usa paréntesis para hacer explícita la intención en expresiones que mezclan operaciones.",
    "related": [
      "lenguajes/java/operadores/aritmeticos",
      "lenguajes/java/operadores/precedencia"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "examples": [
      {
        "id": "java/operadores/definicion/ejemplo",
        "title": "Calcula el total de varias cajas y un sobrante",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int total = 3 * 8 + 2;\n        System.out.println(total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula el total de varias cajas y un sobrante.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "26\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "26\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/aritmeticos",
    "remember": "Convierte un operando a double antes de dividir para obtener decimales. El signo de un resto distinto de cero coincide con el dividendo.",
    "related": [
      "lenguajes/java/tipos-variables/conversiones",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.17",
    "examples": [
      {
        "id": "java/operadores/aritmeticos/ejemplo",
        "title": "Compara división entera, división decimal y resto negativo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(3 / 2);\n        System.out.println(3 / 2.0);\n        System.out.println(-7 % 3);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara división entera, división decimal y resto negativo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n1.5\n-1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "1\n1.5\n-1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/asignacion",
    "remember": "Usa += para actualizar un acumulador. En tipos pequeños, esa conversión implícita puede perder información.",
    "related": [
      "lenguajes/java/tipos-variables/conversiones",
      "lenguajes/java/bucles/acumuladores"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.26",
    "examples": [
      {
        "id": "java/operadores/asignacion/ejemplo",
        "title": "Actualiza un total y observa la conversión de una suma compuesta",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int total = 10;\n        total += 5;\n        total *= 2;\n        byte pequeño = 120;\n        pequeño += 10;\n        System.out.println(total);\n        System.out.println(pequeño);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Actualiza un total y observa la conversión de una suma compuesta.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "30\n-126\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "30\n-126\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/incremento-decremento",
    "remember": "Si solo actualizas un contador, escribe la operación en una sentencia separada para que se vea dónde cambia.",
    "related": [
      "lenguajes/java/operadores/asignacion",
      "lenguajes/java/bucles/for"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "examples": [
      {
        "id": "java/operadores/incremento-decremento/ejemplo",
        "title": "Compara el valor producido por incremento posfijo y prefijo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int contador = 4;\n        System.out.println(contador++);\n        System.out.println(++contador);\n        contador--;\n        System.out.println(contador);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara el valor producido por incremento posfijo y prefijo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n6\n5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4\n6\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/relacionales",
    "remember": "Comprueba los dos extremos de un intervalo con dos comparaciones unidas por &&.",
    "related": [
      "lenguajes/java/operadores/logicos",
      "lenguajes/java/condicionales/if"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.20",
    "examples": [
      {
        "id": "java/operadores/relacionales/ejemplo",
        "title": "Comprueba si una temperatura pertenece a un intervalo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int grados = 18;\n        System.out.println(grados < 18);\n        System.out.println(grados >= 18 && grados <= 24);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba si una temperatura pertenece a un intervalo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "false\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/igualdad",
    "remember": "Usa la comparación de contenido que corresponda al tipo. Para String, llama a equals.",
    "related": [
      "lenguajes/java/cadenas/equals",
      "lenguajes/java/tipos-variables/referencias-null"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21",
    "examples": [
      {
        "id": "java/operadores/igualdad/ejemplo",
        "title": "Compara dos valores primitivos y una referencia nula",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int esperadas = 5;\n        int recibidas = 2 + 3;\n        String pendiente = null;\n        System.out.println(esperadas == recibidas);\n        System.out.println(recibidas != 4);\n        System.out.println(pendiente == null);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara dos valores primitivos y una referencia nula.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\ntrue\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\ntrue\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/logicos",
    "remember": "Pon a la izquierda la comprobación que hace segura la de la derecha.",
    "note": "& y | también admiten boolean, pero evalúan ambos operandos.",
    "related": [
      "lenguajes/java/operadores/bits",
      "lenguajes/java/condicionales/if"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.23",
    "examples": [
      {
        "id": "java/operadores/logicos/ejemplo",
        "title": "Evita dividir por cero mediante cortocircuito",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int divisor = 0;\n        System.out.println(false && (1 / divisor > 0));\n        System.out.println(divisor == 0 || 1 / divisor > 0);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Evita dividir por cero mediante cortocircuito.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "false\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/bits",
    "remember": "Usa una máscara con & para comprobar una bandera. Agrupa el resultado antes de compararlo.",
    "related": [
      "lenguajes/java/tipos-variables/literales",
      "lenguajes/java/operadores/logicos"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.19",
    "examples": [
      {
        "id": "java/operadores/bits/ejemplo",
        "title": "Activa una bandera y compara desplazamientos a la derecha",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int lectura = 1 << 0;\n        int escritura = 1 << 1;\n        int permisos = lectura | escritura;\n        System.out.println((permisos & escritura) != 0);\n        System.out.println(-8 >> 1);\n        System.out.println(-8 >>> 1);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Activa una bandera y compara desplazamientos a la derecha.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\n-4\n2147483644\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\n-4\n2147483644\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/ternario",
    "remember": "Úsalo para seleccionar un valor sencillo. Un if suele leerse mejor cuando hay varias acciones por rama.",
    "related": [
      "lenguajes/java/condicionales/else-if",
      "lenguajes/java/operadores/logicos"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.25",
    "examples": [
      {
        "id": "java/operadores/ternario/ejemplo",
        "title": "Elige una etiqueta según la disponibilidad",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int unidades = 0;\n        String estado = unidades > 0 ? \"disponible\" : \"agotado\";\n        System.out.println(estado);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Elige una etiqueta según la disponibilidad.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "agotado\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "agotado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/precedencia",
    "remember": "Usa paréntesis para agrupar un cálculo. Si una expresión tiene efectos laterales, sepárala en sentencias para mostrar el orden.",
    "related": [
      "lenguajes/java/operadores/aritmeticos",
      "lenguajes/java/operadores/incremento-decremento"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.7",
    "examples": [
      {
        "id": "java/operadores/precedencia/ejemplo",
        "title": "Cambia la agrupación y observa el orden de evaluación",
        "language": "java",
        "code": "public class Main {\n    static int paso(int valor) {\n        System.out.println(\"paso \" + valor);\n        return valor;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(2 + 3 * 4);\n        System.out.println((2 + 3) * 4);\n        System.out.println(paso(2) + paso(3) * paso(4));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cambia la agrupación y observa el orden de evaluación.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n20\npaso 2\npaso 3\npaso 4\n14\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "14\n20\npaso 2\npaso 3\npaso 4\n14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/operadores/overflow-precision",
    "remember": "Usa Math.addExact si necesitas detectar un desbordamiento. Para decimales exactos, crea BigDecimal a partir de texto.",
    "related": [
      "lenguajes/java/tipos-variables/primitivos",
      "lenguajes/java/tipos-variables/conversiones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "examples": [
      {
        "id": "java/operadores/overflow-precision/ejemplo",
        "title": "Observa el desbordamiento y compara sumas decimales",
        "language": "java",
        "code": "import java.math.BigDecimal;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.MAX_VALUE + 1);\n        System.out.println(0.1 + 0.2);\n        BigDecimal total = new BigDecimal(\"0.1\").add(new BigDecimal(\"0.2\"));\n        System.out.println(total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa el desbordamiento y compara sumas decimales.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-2147483648\n0.30000000000000004\n0.3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-2147483648\n0.30000000000000004\n0.3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
