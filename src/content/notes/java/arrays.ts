// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/arrays/definicion",
    "remember": "El primer índice es cero. Para cambiar la capacidad, crea otro array.",
    "related": [
      "lenguajes/java/arrays/creacion",
      "lenguajes/java/arrays/indices"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "examples": [
      {
        "id": "java/arrays/definicion/ejemplo",
        "title": "Lee el primer elemento y la longitud del array",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[] existencias = {7, 3, 12};\n        System.out.println(existencias[0]);\n        System.out.println(existencias.length);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee el primer elemento y la longitud del array.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "7\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/creacion",
    "remember": "new int[3] crea tres ceros. Con un inicializador, la cantidad de valores determina la longitud.",
    "related": [
      "lenguajes/java/tipos-variables/inicializacion",
      "lenguajes/java/arrays/utilidades"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "examples": [
      {
        "id": "java/arrays/creacion/ejemplo",
        "title": "Compara un array recién reservado con uno inicializado",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] reservadas = new int[3];\n        int[] confirmadas = {2, 5, 8};\n        reservadas[1] = confirmadas[0];\n        System.out.println(Arrays.toString(reservadas));\n        System.out.println(Arrays.toString(confirmadas));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara un array recién reservado con uno inicializado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[0, 2, 0]\n[2, 5, 8]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[0, 2, 0]\n[2, 5, 8]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/indices",
    "remember": "Antes de leer el último elemento comprueba que length sea mayor que cero.",
    "related": [
      "lenguajes/java/arrays/limites",
      "lenguajes/java/bucles/for"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "examples": [
      {
        "id": "java/arrays/indices/ejemplo",
        "title": "Accede a los extremos únicamente cuando existen",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (int[] fila : new int[][]{{4, 8, 12}, {}}) {\n            if (fila.length > 0) {\n                System.out.println(fila[0] + \" y \" + fila[fila.length - 1]);\n            } else {\n                System.out.println(\"fila vacía\");\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Accede a los extremos únicamente cuando existen.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4 y 12\nfila vacía\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4 y 12\nfila vacía\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/for-each",
    "remember": "Usa el for clásico si necesitas escribir en una posición concreta. La variable de iteración recibe el valor del elemento.",
    "related": [
      "lenguajes/java/bucles/for",
      "lenguajes/java/bucles/acumuladores"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.2",
    "examples": [
      {
        "id": "java/arrays/for-each/ejemplo",
        "title": "Suma elementos con for mejorado y conserva los valores del array",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[] pedidos = {3, 5, 7};\n        int total = 0;\n        for (int cantidad : pedidos) {\n            total += cantidad;\n            cantidad = 0;\n        }\n        System.out.println(total);\n        System.out.println(pedidos[0]);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma elementos con for mejorado y conserva los valores del array.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "15\n3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "15\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/multidimensionales",
    "remember": "Usa la longitud de la fila actual. Si alguna fila puede faltar, comprueba su referencia antes de recorrerla.",
    "related": [
      "lenguajes/java/bucles/anidados",
      "lenguajes/java/arrays/ejercicio-matriz"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "examples": [
      {
        "id": "java/arrays/multidimensionales/ejemplo",
        "title": "Muestra las longitudes de una matriz irregular",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] entregas = {{2, 5}, {}, {8}};\n        for (int[] fila : entregas) {\n            System.out.println(fila.length);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Muestra las longitudes de una matriz irregular.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n0\n1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\n0\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/copia",
    "remember": "Para arrays de referencias, la copia es superficial. Si el elemento es una fila mutable, ambas copias pueden compartirla.",
    "related": [
      "lenguajes/java/metodos/paso-por-valor",
      "lenguajes/java/arrays/utilidades"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html",
    "examples": [
      {
        "id": "java/arrays/copia/ejemplo",
        "title": "Contrasta el alias de un array con una copia",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] origen = {4, 9};\n        int[] alias = origen;\n        int[] copia = Arrays.copyOf(origen, origen.length);\n        alias[0] = 7;\n        System.out.println(Arrays.toString(origen));\n        System.out.println(Arrays.toString(copia));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Contrasta el alias de un array con una copia.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[7, 9]\n[4, 9]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[7, 9]\n[4, 9]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/orden-busqueda",
    "remember": "Ordena el array antes de buscar. Si el resultado es negativo, el punto de inserción es -resultado - 1.",
    "related": [
      "lenguajes/java/bucles/ejercicio-busqueda",
      "lenguajes/java/arrays/utilidades"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html",
    "examples": [
      {
        "id": "java/arrays/orden-busqueda/ejemplo",
        "title": "Ordena códigos y busca un valor presente y otro ausente",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] codigos = {9, 3, 6};\n        Arrays.sort(codigos);\n        System.out.println(Arrays.toString(codigos));\n        System.out.println(Arrays.binarySearch(codigos, 6));\n        int resultado = Arrays.binarySearch(codigos, 7);\n        System.out.println(-resultado - 1);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ordena códigos y busca un valor presente y otro ausente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[3, 6, 9]\n1\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[3, 6, 9]\n1\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/utilidades",
    "remember": "Para arrays anidados, usa deepEquals o deepToString según el objetivo.",
    "related": [
      "lenguajes/java/operadores/igualdad",
      "lenguajes/java/arrays/copia"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html",
    "examples": [
      {
        "id": "java/arrays/utilidades/ejemplo",
        "title": "Compara dos arrays por identidad y por contenido",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] primera = {2, 4};\n        int[] segunda = {2, 4};\n        System.out.println(primera == segunda);\n        System.out.println(Arrays.equals(primera, segunda));\n        System.out.println(Arrays.toString(segunda));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara dos arrays por identidad y por contenido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false\ntrue\n[2, 4]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "false\ntrue\n[2, 4]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/limites",
    "remember": "La condición de un recorrido típico es i < array.length. Acceder exactamente en length ya excede el límite.",
    "note": "El ejemplo captura la excepción para mostrar su clase y terminar con código de salida cero.",
    "related": [
      "lenguajes/java/arrays/indices",
      "lenguajes/java/bucles/for"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.10.4",
    "examples": [
      {
        "id": "java/arrays/limites/ejemplo",
        "title": "Observa el error al intentar acceder en length",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[] pedidos = {12, 7};\n        System.out.println(pedidos[pedidos.length - 1]);\n        try {\n            System.out.println(pedidos[pedidos.length]);\n        } catch (ArrayIndexOutOfBoundsException error) {\n            System.out.println(error.getClass().getSimpleName());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa el error al intentar acceder en length.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\nArrayIndexOutOfBoundsException\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "7\nArrayIndexOutOfBoundsException\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/arrays/ejercicio-matriz",
    "remember": "Reinicia la suma para cada fila. En una fila vacía, el subtotal es cero.",
    "related": [
      "lenguajes/java/arrays/multidimensionales",
      "lenguajes/java/bucles/acumuladores"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "examples": [
      {
        "id": "java/arrays/ejercicio-matriz/ejemplo",
        "title": "Calcula subtotales de filas con diferentes longitudes",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int[][] pedidos = {{2, 6}, {}, {7, 1, 5}};\n        for (int[] fila : pedidos) {\n            int subtotal = 0;\n            for (int cajas : fila) {\n                subtotal += cajas;\n            }\n            System.out.println(subtotal);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula subtotales de filas con diferentes longitudes.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n0\n13\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "8\n0\n13\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
