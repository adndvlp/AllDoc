// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/metodos/definicion",
    "remember": "Extrae un método cuando puedas nombrar una tarea concreta, como calcular un subtotal.",
    "related": [
      "lenguajes/java/metodos/declaracion",
      "lenguajes/java/metodos/modularidad"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4",
    "examples": [
      {
        "id": "java/metodos/definicion/ejemplo",
        "title": "Calcula un subtotal con un método reutilizable",
        "language": "java",
        "code": "public class Main {\n    static int subtotal(int cajas, int unidadesPorCaja) {\n        return cajas * unidadesPorCaja;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(subtotal(4, 6));\n        System.out.println(subtotal(7, 6));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula un subtotal con un método reutilizable.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\n42\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "24\n42\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/declaracion",
    "remember": "Escribe la invocación con paréntesis. El tipo devuelto indica cómo puedes usar el resultado.",
    "related": [
      "lenguajes/java/metodos/parametros",
      "lenguajes/java/metodos/return"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4",
    "examples": [
      {
        "id": "java/metodos/declaracion/ejemplo",
        "title": "Declara un método booleano y usa su resultado",
        "language": "java",
        "code": "public class Main {\n    static boolean tieneStock(int disponibles) {\n        return disponibles > 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(tieneStock(4));\n        System.out.println(tieneStock(0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Declara un método booleano y usa su resultado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\nfalse\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\nfalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/parametros",
    "remember": "Respeta el orden y los tipos. Cuando dos parámetros tienen el mismo tipo, nombres claros ayudan a evitar intercambiarlos.",
    "related": [
      "lenguajes/java/metodos/paso-por-valor",
      "lenguajes/java/metodos/declaracion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12",
    "examples": [
      {
        "id": "java/metodos/parametros/ejemplo",
        "title": "Envía dos números calculados a un método con parámetros",
        "language": "java",
        "code": "public class Main {\n    static int diferencia(int cantidadInicial, int vendidas) {\n        return cantidadInicial - vendidas;\n    }\n\n    public static void main(String[] args) {\n        int inicio = 7;\n        System.out.println(diferencia(inicio + 1, 3));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Envía dos números calculados a un método con parámetros.",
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
    "id": "lenguajes/java/metodos/return",
    "remember": "Un método con retorno debe impedir que un camino normal termine sin un valor. Usa void cuando el método solo realiza una acción.",
    "related": [
      "lenguajes/java/metodos/declaracion",
      "lenguajes/java/condicionales/if"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.17",
    "examples": [
      {
        "id": "java/metodos/return/ejemplo",
        "title": "Devuelve un total y úsalo en un método void",
        "language": "java",
        "code": "public class Main {\n    static int restantes(int inicial, int vendidas) {\n        return inicial - vendidas;\n    }\n\n    static void mostrarSiPositivo(int cantidad) {\n        if (cantidad <= 0) {\n            return;\n        }\n        System.out.println(\"Quedan \" + cantidad);\n    }\n\n    public static void main(String[] args) {\n        mostrarSiPositivo(restantes(9, 4));\n        mostrarSiPositivo(restantes(4, 4));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Devuelve un total y úsalo en un método void.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Quedan 5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Quedan 5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/static",
    "remember": "Llama a los métodos estáticos de otras clases con la forma Clase.metodo.",
    "related": [
      "lenguajes/java/introduccion/main",
      "lenguajes/java/metodos/declaracion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.2",
    "examples": [
      {
        "id": "java/metodos/static/ejemplo",
        "title": "Usa un método estático propio y otro de Math",
        "language": "java",
        "code": "public class Main {\n    static int capacidad(int primera, int segunda) {\n        return Math.max(primera, segunda);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Main.capacidad(12, 8));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa un método estático propio y otro de Math.",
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
    "id": "lenguajes/java/metodos/paso-por-valor",
    "remember": "Modificar el array compartido se observa en el llamador. Reasignar el parámetro deja intacta la variable que entregó la referencia.",
    "related": [
      "lenguajes/java/arrays/copia",
      "lenguajes/java/metodos/parametros"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5",
    "examples": [
      {
        "id": "java/metodos/paso-por-valor/ejemplo",
        "title": "Modifica el array del llamador y luego reasigna el parámetro",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    static void atender(int[] unidades) {\n        unidades[0] += 5;\n        unidades = new int[]{99};\n    }\n\n    public static void main(String[] args) {\n        int[] stock = {3};\n        atender(stock);\n        System.out.println(Arrays.toString(stock));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Modifica el array del llamador y luego reasigna el parámetro.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[8]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[8]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/sobrecarga",
    "remember": "Puedes variar la cantidad o los tipos de los parámetros. Cambiar solo el tipo de retorno produce un conflicto.",
    "related": [
      "lenguajes/java/metodos/parametros",
      "lenguajes/java/tipos-variables/conversiones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.9",
    "examples": [
      {
        "id": "java/metodos/sobrecarga/ejemplo",
        "title": "Invoca sobrecargas con enteros y decimales",
        "language": "java",
        "code": "public class Main {\n    static String formato(int valor) {\n        return \"entero \" + valor;\n    }\n\n    static String formato(double valor) {\n        return \"decimal \" + valor;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(formato(3));\n        System.out.println(formato(3.5));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Invoca sobrecargas con enteros y decimales.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "entero 3\ndecimal 3.5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "entero 3\ndecimal 3.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/varargs",
    "remember": "Declara como máximo un varargs y colócalo al final. Decide qué resultado corresponde a una llamada sin elementos.",
    "related": [
      "lenguajes/java/metodos/parametros",
      "lenguajes/java/arrays/for-each"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.1",
    "examples": [
      {
        "id": "java/metodos/varargs/ejemplo",
        "title": "Suma tres valores y después comprueba una llamada sin argumentos",
        "language": "java",
        "code": "public class Main {\n    static int sumar(int... valores) {\n        int total = 0;\n        for (int valor : valores) {\n            total += valor;\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(sumar(2, 5, 7));\n        System.out.println(sumar());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma tres valores y después comprueba una llamada sin argumentos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "14\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/recursividad",
    "remember": "Haz que cada llamada se acerque al caso base. Usa un bucle cuando la profundidad pueda crecer con una entrada grande.",
    "related": [
      "lenguajes/java/metodos/return",
      "lenguajes/java/bucles/while"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5",
    "examples": [
      {
        "id": "java/metodos/recursividad/ejemplo",
        "title": "Suma los dígitos de un entero no negativo",
        "language": "java",
        "code": "public class Main {\n    static int sumarDigitos(int numero) {\n        if (numero < 10) {\n            return numero;\n        }\n        return numero % 10 + sumarDigitos(numero / 10);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(sumarDigitos(405));\n        System.out.println(sumarDigitos(0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma los dígitos de un entero no negativo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "9\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/metodos/modularidad",
    "remember": "Separa los cálculos de la impresión para poder comprobar el resultado del cálculo directamente.",
    "related": [
      "lenguajes/java/metodos/definicion",
      "lenguajes/java/operadores/ternario"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4",
    "examples": [
      {
        "id": "java/metodos/modularidad/ejemplo",
        "title": "Separa subtotal, envío y presentación en un cálculo de pedido",
        "language": "java",
        "code": "public class Main {\n    static int subtotal(int cantidad, int precio) {\n        return cantidad * precio;\n    }\n\n    static int envio(int subtotal) {\n        return subtotal >= 30 ? 0 : 5;\n    }\n\n    public static void main(String[] args) {\n        int importe = subtotal(4, 6);\n        System.out.println(importe + envio(importe));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Separa subtotal, envío y presentación en un cálculo de pedido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "29\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "29\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
