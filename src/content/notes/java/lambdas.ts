// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/lambdas/definicion",
    "remember": "Lee la firma de la interfaz para saber qué recibe y qué devuelve tu lambda.",
    "related": [
      "lenguajes/java/lambdas/lambda",
      "lenguajes/java/lambdas/predicate"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27",
    "examples": [
      {
        "id": "java/lambdas/definicion/ejemplo",
        "title": "Guarda un criterio y úsalo para comprobar dos cantidades",
        "language": "java",
        "code": "import java.util.function.Predicate;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<Integer> disponible = stock -> stock > 0;\n        System.out.println(disponible.test(4));\n        System.out.println(disponible.test(0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Guarda un criterio y úsalo para comprobar dos cantidades.",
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
    "id": "lenguajes/java/lambdas/functional-interface",
    "remember": "Usa @FunctionalInterface para que el compilador verifique que el contrato admite una lambda.",
    "related": [
      "lenguajes/java/lambdas/lambda",
      "lenguajes/java/herencia-interfaces/interfaces"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.8",
    "examples": [
      {
        "id": "java/lambdas/functional-interface/ejemplo",
        "title": "Implementa una interfaz de precio mediante una lambda",
        "language": "java",
        "code": "public class Main {\n    @FunctionalInterface\n    interface Tarifa {\n        int calcular(int cajas);\n    }\n\n    public static void main(String[] args) {\n        Tarifa porCaja = cajas -> cajas * 6;\n        System.out.println(porCaja.calcular(4));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Implementa una interfaz de precio mediante una lambda.",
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
    "id": "lenguajes/java/lambdas/lambda",
    "remember": "Si la firma devuelve un valor y escribes un bloque, entrega el resultado con return en todos los caminos que terminan normalmente.",
    "related": [
      "lenguajes/java/lambdas/functional-interface",
      "lenguajes/java/lambdas/operators"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27",
    "examples": [
      {
        "id": "java/lambdas/lambda/ejemplo",
        "title": "Calcula el mismo importe con una expresión y con un bloque",
        "language": "java",
        "code": "import java.util.function.IntUnaryOperator;\n\npublic class Main {\n    public static void main(String[] args) {\n        IntUnaryOperator expresion = cajas -> cajas * 5;\n        IntUnaryOperator bloque = cajas -> {\n            int subtotal = cajas * 5;\n            return subtotal;\n        };\n        System.out.println(expresion.applyAsInt(3));\n        System.out.println(bloque.applyAsInt(3));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula el mismo importe con una expresión y con un bloque.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "15\n15\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "15\n15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/captura",
    "remember": "Capturar una referencia no vuelve inmutable su objeto. Prefiere capturar datos estables si la función debe ser predecible.",
    "related": [
      "lenguajes/java/tipos-variables/final",
      "lenguajes/java/lambdas/lambda"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27.2",
    "examples": [
      {
        "id": "java/lambdas/captura/ejemplo",
        "title": "Captura un factor y reutilízalo con dos argumentos",
        "language": "java",
        "code": "import java.util.function.IntUnaryOperator;\n\npublic class Main {\n    public static void main(String[] args) {\n        int unidadesPorCaja = 6;\n        IntUnaryOperator unidades = cajas -> cajas * unidadesPorCaja;\n        System.out.println(unidades.applyAsInt(2));\n        System.out.println(unidades.applyAsInt(5));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Captura un factor y reutilízalo con dos argumentos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n30\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "12\n30\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/method-reference",
    "remember": "Distingue Tipo::metodo, que puede recibir la instancia como argumento, de objeto::metodo, que ya tiene un receptor.",
    "related": [
      "lenguajes/java/lambdas/function",
      "lenguajes/java/lambdas/predicate"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.13",
    "examples": [
      {
        "id": "java/lambdas/method-reference/ejemplo",
        "title": "Mide una cadena y aplica una búsqueda sobre un receptor fijo",
        "language": "java",
        "code": "import java.util.function.Predicate;\nimport java.util.function.ToIntFunction;\n\npublic class Main {\n    public static void main(String[] args) {\n        ToIntFunction<String> longitud = String::length;\n        Predicate<String> aparece = \"L7-L8\"::contains;\n        System.out.println(longitud.applyAsInt(\"L7\"));\n        System.out.println(aparece.test(\"L8\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Mide una cadena y aplica una búsqueda sobre un receptor fijo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/predicate",
    "remember": "Usa and y or para conservar el cortocircuito al combinar predicados.",
    "related": [
      "lenguajes/java/operadores/logicos",
      "lenguajes/java/streams/filter"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Predicate.html",
    "examples": [
      {
        "id": "java/lambdas/predicate/ejemplo",
        "title": "Comprueba que una cantidad esté dentro de un intervalo",
        "language": "java",
        "code": "import java.util.function.Predicate;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<Integer> positiva = valor -> valor > 0;\n        Predicate<Integer> admitida = positiva.and(valor -> valor <= 12);\n        System.out.println(admitida.test(7));\n        System.out.println(admitida.test(13));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba que una cantidad esté dentro de un intervalo.",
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
    "id": "lenguajes/java/lambdas/function",
    "remember": "Usa apply para invocar ambas interfaces. Elige el tipo de retorno que representa la conversión.",
    "related": [
      "lenguajes/java/lambdas/composicion",
      "lenguajes/java/lambdas/operators"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/BiFunction.html",
    "examples": [
      {
        "id": "java/lambdas/function/ejemplo",
        "title": "Extrae una longitud y también combina dos textos",
        "language": "java",
        "code": "import java.util.function.BiFunction;\nimport java.util.function.Function;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> longitud = String::length;\n        BiFunction<String, Integer, String> folio = (prefijo, numero) -> prefijo + \"-\" + numero;\n        System.out.println(longitud.apply(\"R12\"));\n        System.out.println(folio.apply(\"R\", 12));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Extrae una longitud y también combina dos textos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nR-12\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\nR-12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/consumer",
    "remember": "Usa estas interfaces cuando la operación sea una acción como imprimir o anotar un dato.",
    "related": [
      "lenguajes/java/lambdas/function",
      "lenguajes/java/streams/for-each"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/BiConsumer.html",
    "examples": [
      {
        "id": "java/lambdas/consumer/ejemplo",
        "title": "Imprime un aviso simple y después un par de datos",
        "language": "java",
        "code": "import java.util.function.BiConsumer;\nimport java.util.function.Consumer;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> aviso = System.out::println;\n        BiConsumer<String, Integer> etiqueta = (codigo, stock) -> aviso.accept(codigo + \" \" + stock);\n        aviso.accept(\"Inventario\");\n        etiqueta.accept(\"P2\", 3);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Imprime un aviso simple y después un par de datos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inventario\nP2 3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Inventario\nP2 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/supplier",
    "remember": "Si cada llamada necesita un objeto nuevo, coloca la construcción dentro del Supplier.",
    "related": [
      "lenguajes/java/lambdas/method-reference",
      "lenguajes/java/lambdas/optional"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Supplier.html",
    "examples": [
      {
        "id": "java/lambdas/supplier/ejemplo",
        "title": "Crea listas independientes con una referencia a constructor",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.function.Supplier;\n\npublic class Main {\n    public static void main(String[] args) {\n        Supplier<List<String>> nueva = ArrayList::new;\n        List<String> primera = nueva.get();\n        List<String> segunda = nueva.get();\n        primera.add(\"P1\");\n        System.out.println(primera.size() + \" \" + segunda.size());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea listas independientes con una referencia a constructor.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "1 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/operators",
    "remember": "Elige estas interfaces cuando argumentos y resultado tengan el mismo tipo.",
    "related": [
      "lenguajes/java/lambdas/function",
      "lenguajes/java/streams/reduce"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/BinaryOperator.html",
    "examples": [
      {
        "id": "java/lambdas/operators/ejemplo",
        "title": "Ajusta una cantidad y combina dos movimientos",
        "language": "java",
        "code": "import java.util.function.BinaryOperator;\nimport java.util.function.UnaryOperator;\n\npublic class Main {\n    public static void main(String[] args) {\n        UnaryOperator<Integer> doble = valor -> valor * 2;\n        BinaryOperator<Integer> sumar = Integer::sum;\n        System.out.println(doble.apply(7));\n        System.out.println(sumar.apply(7, -2));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ajusta una cantidad y combina dos movimientos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "14\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/composicion",
    "remember": "Lee de izquierda a derecha con andThen. Comprueba que los tipos entre pasos sean compatibles.",
    "related": [
      "lenguajes/java/lambdas/function",
      "lenguajes/java/streams/pipeline"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Function.html",
    "examples": [
      {
        "id": "java/lambdas/composicion/ejemplo",
        "title": "Cambia el orden de dos transformaciones numéricas",
        "language": "java",
        "code": "import java.util.function.Function;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> sumarDos = valor -> valor + 2;\n        Function<Integer, Integer> triplicar = valor -> valor * 3;\n        System.out.println(sumarDos.andThen(triplicar).apply(4));\n        System.out.println(sumarDos.compose(triplicar).apply(4));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cambia el orden de dos transformaciones numéricas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n14\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "18\n14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/lambdas/optional",
    "remember": "Devuelve un Optional vacío para una búsqueda sin resultado. Usa una alternativa explícita cuando la ausencia tenga un significado válido.",
    "related": [
      "lenguajes/java/lambdas/supplier",
      "lenguajes/java/streams/find"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html",
    "examples": [
      {
        "id": "java/lambdas/optional/ejemplo",
        "title": "Busca una etiqueta y aplica una alternativa diferida",
        "language": "java",
        "code": "import java.util.Optional;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> codigo = Optional.ofNullable(null);\n        System.out.println(codigo.map(String::trim).orElseGet(() -> \"sin código\"));\n        System.out.println(Optional.of(\" L7 \").map(String::trim).orElse(\"sin código\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Busca una etiqueta y aplica una alternativa diferida.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sin código\nL7\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "sin código\nL7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
