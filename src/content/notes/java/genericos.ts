// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/genericos/definicion",
    "remember": "Elige un argumento que exprese qué valores acepta tu código. Usa el envoltorio correspondiente si necesitas representar un primitivo.",
    "related": [
      "lenguajes/java/genericos/tipos-genericos",
      "lenguajes/java/genericos/diamond"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "examples": [
      {
        "id": "java/genericos/definicion/ejemplo",
        "title": "Lee una cadena tipada sin conversión explícita",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> etiquetas = new ArrayList<>();\n        etiquetas.add(\"L4\");\n        String lectura = etiquetas.get(0);\n        System.out.println(lectura);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee una cadena tipada sin conversión explícita.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "L4\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "L4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/tipos-genericos",
    "remember": "Limita la información de tipos a la necesaria. Un nombre corto como T resulta útil para un único valor genérico.",
    "related": [
      "lenguajes/java/genericos/metodos-genericos",
      "lenguajes/java/herencia-interfaces/interfaces"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.2",
    "examples": [
      {
        "id": "java/genericos/tipos-genericos/ejemplo",
        "title": "Implementa una interfaz genérica y úsala para leer un entero",
        "language": "java",
        "code": "public class Main {\n    interface Lectura<T> {\n        T leer();\n    }\n\n    static class Valor<T> implements Lectura<T> {\n        private final T dato;\n\n        Valor(T dato) {\n            this.dato = dato;\n        }\n\n        @Override\n        public T leer() {\n            return dato;\n        }\n    }\n\n    public static void main(String[] args) {\n        Lectura<Integer> sensor = new Valor<>(12);\n        System.out.println(sensor.leer() + 3);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Implementa una interfaz genérica y úsala para leer un entero.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "15\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/metodos-genericos",
    "remember": "Declara un parámetro de tipo cuando necesitas que dos posiciones de la firma estén relacionadas.",
    "related": [
      "lenguajes/java/genericos/tipos-genericos",
      "lenguajes/java/genericos/bounds"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.4",
    "examples": [
      {
        "id": "java/genericos/metodos-genericos/ejemplo",
        "title": "Devuelve el primer valor de arrays con tipos distintos",
        "language": "java",
        "code": "public class Main {\n    static <T> T primero(T[] datos) {\n        if (datos.length == 0) {\n            throw new IllegalArgumentException(\"array vacío\");\n        }\n        return datos[0];\n    }\n\n    public static void main(String[] args) {\n        String codigo = primero(new String[]{\"P9\", \"P3\"});\n        Integer unidades = primero(new Integer[]{12, 7});\n        System.out.println(codigo);\n        System.out.println(unidades);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Devuelve el primer valor de arrays con tipos distintos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "P9\n12\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "P9\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/diamond",
    "remember": "Mantén <> al construir la instancia si el tipo es inferible. Omitir los signos por completo crea un tipo raw.",
    "related": [
      "lenguajes/java/genericos/type-erasure",
      "lenguajes/java/colecciones/map-hashmap"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.9",
    "examples": [
      {
        "id": "java/genericos/diamond/ejemplo",
        "title": "Infiere los tipos de un mapa a partir de la declaración",
        "language": "java",
        "code": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> stock = new HashMap<>();\n        stock.put(\"A4\", 9);\n        int cantidad = stock.get(\"A4\");\n        System.out.println(cantidad);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Infiere los tipos de un mapa a partir de la declaración.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/bounds",
    "remember": "En límites múltiples, escribe primero la clase si hay una y después las interfaces.",
    "related": [
      "lenguajes/java/genericos/metodos-genericos",
      "lenguajes/java/genericos/wildcards"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.4",
    "examples": [
      {
        "id": "java/genericos/bounds/ejemplo",
        "title": "Lee dos subtipos de Number con un método acotado",
        "language": "java",
        "code": "public class Main {\n    static <T extends Number> double duplicar(T numero) {\n        return numero.doubleValue() * 2;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(duplicar(6));\n        System.out.println(duplicar(2.5));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee dos subtipos de Number con un método acotado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12.0\n5.0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "12.0\n5.0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/wildcards",
    "remember": "Lee un T desde ? extends T. Inserta un T en ? super T y lee como Object si desconoces el tipo exacto.",
    "related": [
      "lenguajes/java/genericos/invarianza-pecs",
      "lenguajes/java/genericos/bounds"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.5.1",
    "examples": [
      {
        "id": "java/genericos/wildcards/ejemplo",
        "title": "Transfiere un entero desde una lista productora a una consumidora",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    static void copiarPrimero(List<? extends Number> origen, List<? super Number> destino) {\n        destino.add(origen.get(0));\n    }\n\n    public static void main(String[] args) {\n        List<Integer> origen = Arrays.asList(4, 7);\n        List<Object> destino = new ArrayList<>();\n        copiarPrimero(origen, destino);\n        List<?> lectura = destino;\n        System.out.println(lectura.get(0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Transfiere un entero desde una lista productora a una consumidora.",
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
    "id": "lenguajes/java/genericos/invarianza-pecs",
    "remember": "PECS resume cómo elegir comodines. Usa extends para la fuente de elementos y super para el destino.",
    "related": [
      "lenguajes/java/genericos/wildcards",
      "lenguajes/java/colecciones/list-arraylist"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.10.2",
    "examples": [
      {
        "id": "java/genericos/invarianza-pecs/ejemplo",
        "title": "Copia enteros a una lista de números con comodines acotados",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    static <T> void copiar(List<? extends T> origen, List<? super T> destino) {\n        for (T valor : origen) {\n            destino.add(valor);\n        }\n    }\n\n    public static void main(String[] args) {\n        List<Integer> lotes = Arrays.asList(2, 5);\n        List<Number> numeros = new ArrayList<>();\n        copiar(lotes, numeros);\n        System.out.println(numeros);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Copia enteros a una lista de números con comodines acotados.",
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
      },
      {
        "id": "java/genericos/invarianza-pecs/tipo-invariante",
        "title": "Obtén el diagnóstico de una asignación incompatible entre listas",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\n\npublic class ErrorInvarianza {\n    public static void main(String[] args) {\n        List<Integer> enteros = Arrays.asList(2, 5);\n        List<Number> numeros = enteros;\n    }\n}",
        "filename": "ErrorInvarianza.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorInvarianza.java",
        "instructions": "Obtén el diagnóstico de una asignación incompatible entre listas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 7,
          "fragment": "compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.util.List<java.lang.Integer>, java.util.List<java.lang.Number>)"
        },
        "mainClass": "ErrorInvarianza",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.util.List<java.lang.Integer>, java.util.List<java.lang.Number>)",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/type-erasure",
    "remember": "Evita raw types en código nuevo. Usa un tipo concreto o List<?> según lo que sabes de los elementos.",
    "related": [
      "lenguajes/java/genericos/diamond",
      "lenguajes/java/genericos/restricciones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.6",
    "examples": [
      {
        "id": "java/genericos/type-erasure/ejemplo",
        "title": "Observa la misma clase en ejecución para dos listas parametrizadas",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> nombres = new ArrayList<>();\n        List<Integer> cantidades = new ArrayList<>();\n        System.out.println(nombres.getClass().getSimpleName());\n        System.out.println(nombres.getClass() == cantidades.getClass());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa la misma clase en ejecución para dos listas parametrizadas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "ArrayList\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "ArrayList\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/genericos/restricciones",
    "remember": "Usa una colección de elementos parametrizados. Si una API requiere un array, recibe una fábrica o un array con el tipo concreto necesario.",
    "related": [
      "lenguajes/java/arrays/multidimensionales",
      "lenguajes/java/genericos/type-erasure"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.10.1",
    "examples": [
      {
        "id": "java/genericos/restricciones/ejemplo",
        "title": "Guarda listas tipadas dentro de otra lista",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<List<String>> filas = new ArrayList<>();\n        filas.add(Arrays.asList(\"A\", \"B\"));\n        filas.add(Arrays.asList(\"C\"));\n        System.out.println(filas.get(0).get(1));\n        System.out.println(filas.get(1).size());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Guarda listas tipadas dentro de otra lista.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "B\n1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "B\n1\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/genericos/restricciones/array-rechazado",
        "title": "Obtén el diagnóstico al crear un array genérico",
        "language": "java",
        "code": "import java.util.List;\n\npublic class ErrorArrayGenerico {\n    public static void main(String[] args) {\n        List<String>[] filas = new List<String>[2];\n    }\n}",
        "filename": "ErrorArrayGenerico.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorArrayGenerico.java",
        "instructions": "Obtén el diagnóstico al crear un array genérico.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 5,
          "fragment": "compiler.err.generic.array.creation"
        },
        "mainClass": "ErrorArrayGenerico",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.generic.array.creation",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  }
];
