// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/streams/definicion",
    "remember": "Crea un stream nuevo para cada recorrido. La colección de origen puede seguir utilizándose.",
    "related": [
      "lenguajes/java/streams/pipeline",
      "lenguajes/java/streams/lazy-evaluation"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/definicion/ejemplo",
        "title": "Cuenta elementos de una colección sin modificarla",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> codigos = Arrays.asList(\"P1\", \"P2\", \"P3\");\n        System.out.println(codigos.stream().count());\n        System.out.println(codigos.get(0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cuenta elementos de una colección sin modificarla.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nP1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\nP1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/pipeline",
    "remember": "Ordena con un desempate cuando dos productos tienen el mismo precio. El inventario usa centavos enteros y una copia literal de la semilla.",
    "related": [
      "lenguajes/java/streams/filter",
      "lenguajes/java/streams/imperativo",
      "lenguajes/java/archivos/csv"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/pipeline/ejemplo",
        "title": "Ordena los productos con stock por precio y código",
        "language": "java",
        "code": "import java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    record Producto(String id, String categoria, int precioCentavos, int stock) {}\n\n    static List<Producto> productos() {\n        return List.of(\n            new Producto(\"P1\", \"papeleria\", 1250, 4),\n            new Producto(\"P2\", \"papeleria\", 500, 0),\n            new Producto(\"P3\", \"tecnologia\", 3000, 2),\n            new Producto(\"P4\", \"tecnologia\", 3000, 1),\n            new Producto(\"P5\", \"hogar\", 0, 3)\n        );\n    }\n\n    public static void main(String[] args) {\n        List<String> codigos = productos().stream()\n            .filter(producto -> producto.stock() > 0)\n            .sorted(Comparator.comparingInt(Producto::precioCentavos).reversed()\n                .thenComparing(Producto::id))\n            .map(Producto::id)\n            .toList();\n        System.out.println(codigos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ordena los productos con stock por precio y código.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 16.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[P3, P4, P1, P5]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 16,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[P3, P4, P1, P5]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/filter",
    "remember": "Usa filter para elegir filas y map para transformar los valores que quedan.",
    "related": [
      "lenguajes/java/lambdas/predicate",
      "lenguajes/java/streams/map-flatmap"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/filter/ejemplo",
        "title": "Conserva solo las cantidades vendibles",
        "language": "java",
        "code": "import java.util.List;\nimport java.util.stream.Collectors;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> disponibles = Stream.of(4, 0, 2, -1, 3)\n            .filter(stock -> stock > 0)\n            .collect(Collectors.toList());\n        System.out.println(disponibles);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Conserva solo las cantidades vendibles.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4, 2, 3]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[4, 2, 3]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/map-flatmap",
    "remember": "Si una fila puede aportar varios resultados, usa flatMap para obtener una secuencia plana.",
    "related": [
      "lenguajes/java/lambdas/function",
      "lenguajes/java/arrays/multidimensionales"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/map-flatmap/ejemplo",
        "title": "Distingue las filas transformadas de sus elementos aplanados",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<List<String>> filas = Arrays.asList(\n            Arrays.asList(\"P1\", \"P2\"), Arrays.asList(\"P3\"));\n        System.out.println(filas.stream().map(List::size).collect(Collectors.toList()));\n        System.out.println(filas.stream().flatMap(List::stream).collect(Collectors.toList()));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Distingue las filas transformadas de sus elementos aplanados.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[2, 1]\n[P1, P2, P3]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[2, 1]\n[P1, P2, P3]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/distinct",
    "remember": "Define equals y hashCode de manera coherente si necesitas eliminar duplicados de objetos propios.",
    "related": [
      "lenguajes/java/igualdad-orden/equals-hashcode",
      "lenguajes/java/colecciones/set-hashset"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/distinct/ejemplo",
        "title": "Deduplica códigos conservando el orden de encuentro",
        "language": "java",
        "code": "import java.util.List;\nimport java.util.stream.Collectors;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> unicos = Stream.of(\"P3\", \"P1\", \"P3\", \"P2\", \"P1\")\n            .distinct().collect(Collectors.toList());\n        System.out.println(unicos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Deduplica códigos conservando el orden de encuentro.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[P3, P1, P2]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[P3, P1, P2]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/sorted",
    "remember": "Define el desempate en el comparador si dos elementos pueden compartir la clave principal.",
    "related": [
      "lenguajes/java/igualdad-orden/ordenacion",
      "lenguajes/java/streams/limit-skip"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/sorted/ejemplo",
        "title": "Ordena códigos por longitud y alfabéticamente cuando empatan",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> codigos = Arrays.asList(\"B2\", \"A1\", \"C\", \"F17\");\n        Comparator<String> criterio = Comparator.comparingInt(String::length)\n            .thenComparing(Comparator.naturalOrder());\n        System.out.println(codigos.stream().sorted(criterio).collect(Collectors.toList()));\n        System.out.println(codigos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ordena códigos por longitud y alfabéticamente cuando empatan.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[C, A1, B2, F17]\n[B2, A1, C, F17]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[C, A1, B2, F17]\n[B2, A1, C, F17]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/limit-skip",
    "remember": "Conserva un orden de encuentro definido si quieres seleccionar una página estable de resultados.",
    "related": [
      "lenguajes/java/streams/sorted",
      "lenguajes/java/streams/find"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/limit-skip/ejemplo",
        "title": "Obtén la segunda página de dos códigos",
        "language": "java",
        "code": "import java.util.List;\nimport java.util.stream.Collectors;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> pagina = Stream.of(\"P1\", \"P2\", \"P3\", \"P4\", \"P5\")\n            .skip(2).limit(2).collect(Collectors.toList());\n        System.out.println(pagina);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Obtén la segunda página de dos códigos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[P3, P4]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[P3, P4]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/match",
    "remember": "En un stream vacío, anyMatch devuelve false. allMatch y noneMatch devuelven true.",
    "related": [
      "lenguajes/java/streams/find",
      "lenguajes/java/lambdas/predicate"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/match/ejemplo",
        "title": "Comprueba disponibilidad y el resultado de allMatch en vacío",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> stock = Arrays.asList(4, 0, 3);\n        System.out.println(stock.stream().anyMatch(cantidad -> cantidad > 0));\n        System.out.println(stock.stream().allMatch(cantidad -> cantidad > 0));\n        System.out.println(stock.stream().noneMatch(cantidad -> cantidad < 0));\n        System.out.println(Stream.<Integer>empty().allMatch(cantidad -> cantidad > 0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba disponibilidad y el resultado de allMatch en vacío.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\nfalse\ntrue\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\nfalse\ntrue\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/find",
    "remember": "Usa Optional para tratar el caso sin coincidencias. Elige findFirst si necesitas una posición concreta.",
    "related": [
      "lenguajes/java/lambdas/optional",
      "lenguajes/java/streams/match"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/find/ejemplo",
        "title": "Busca el primer código de una categoría y usa una alternativa",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> codigos = Arrays.asList(\"P3\", \"H5\", \"P1\");\n        System.out.println(codigos.stream().filter(codigo -> codigo.startsWith(\"P\"))\n            .findFirst().orElse(\"ausente\"));\n        System.out.println(codigos.stream().filter(codigo -> codigo.startsWith(\"Z\"))\n            .findAny().orElse(\"ausente\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Busca el primer código de una categoría y usa una alternativa.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "P3\nausente\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "P3\nausente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/agregacion",
    "remember": "Abre un stream por cada operación terminal y trata el caso sin mínimo ni máximo.",
    "related": [
      "lenguajes/java/streams/streams-primitivos",
      "lenguajes/java/streams/reduce"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/agregacion/ejemplo",
        "title": "Cuenta lotes y determina sus cantidades extremas",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> lotes = Arrays.asList(8, 2, 5);\n        System.out.println(lotes.stream().count());\n        System.out.println(lotes.stream().min(Integer::compare).orElse(0));\n        System.out.println(lotes.stream().max(Integer::compare).orElse(0));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cuenta lotes y determina sus cantidades extremas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n2\n8\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\n2\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/reduce",
    "remember": "Usa una operación asociativa y una identidad neutra. Una identidad distinta de cero altera una suma.",
    "related": [
      "lenguajes/java/lambdas/operators",
      "lenguajes/java/streams/parallel-streams"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/reduce/ejemplo",
        "title": "Suma movimientos y comprueba la identidad en el caso vacío",
        "language": "java",
        "code": "import java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(-1, 3, -2, 2).reduce(0, Integer::sum));\n        System.out.println(Stream.<Integer>empty().reduce(0, Integer::sum));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma movimientos y comprueba la identidad en el caso vacío.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/collect",
    "remember": "Usa un colector que exprese el tipo de resultado. joining une texto con separadores y opcionalmente prefijo y sufijo.",
    "related": [
      "lenguajes/java/streams/grouping",
      "lenguajes/java/streams/to-list"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html",
    "examples": [
      {
        "id": "java/streams/collect/ejemplo",
        "title": "Une códigos listos para mostrar",
        "language": "java",
        "code": "import java.util.stream.Collectors;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        String reporte = Stream.of(\"P1\", \"P3\", \"P5\")\n            .collect(Collectors.joining(\" / \", \"[\", \"]\"));\n        System.out.println(reporte);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Une códigos listos para mostrar.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[P1 / P3 / P5]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[P1 / P3 / P5]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/grouping",
    "remember": "Añade un colector secundario si quieres contar o sumar en cada grupo. Usa una estructura con orden explícito para imprimir los grupos.",
    "related": [
      "lenguajes/java/streams/collect",
      "lenguajes/java/colecciones/maps-ordenados"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html",
    "examples": [
      {
        "id": "java/streams/grouping/ejemplo",
        "title": "Cuenta por prefijo y separa los códigos cortos del resto",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.TreeMap;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> codigos = Arrays.asList(\"H5\", \"P123\", \"P1\");\n        Map<Character, Long> grupos = codigos.stream().collect(Collectors.groupingBy(\n            codigo -> codigo.charAt(0), TreeMap::new, Collectors.counting()));\n        Map<Boolean, List<String>> partes = codigos.stream().collect(\n            Collectors.partitioningBy(codigo -> codigo.length() == 2));\n        System.out.println(grupos);\n        System.out.println(partes.get(true));\n        System.out.println(partes.get(false));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cuenta por prefijo y separa los códigos cortos del resto.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "{H=1, P=2}\n[H5, P1]\n[P123]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "{H=1, P=2}\n[H5, P1]\n[P123]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/to-map",
    "remember": "Si la repetición es válida, proporciona una función de mezcla. Si es un error de datos, conserva el rechazo.",
    "related": [
      "lenguajes/java/streams/grouping",
      "lenguajes/java/colecciones/map-operaciones"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html",
    "examples": [
      {
        "id": "java/streams/to-map/ejemplo",
        "title": "Cuenta códigos repetidos con una función de mezcla",
        "language": "java",
        "code": "import java.util.Map;\nimport java.util.TreeMap;\nimport java.util.function.Function;\nimport java.util.stream.Collectors;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> frecuencias = Stream.of(\"P2\", \"P1\", \"P2\")\n            .collect(Collectors.toMap(Function.identity(), codigo -> 1, Integer::sum, TreeMap::new));\n        System.out.println(frecuencias);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cuenta códigos repetidos con una función de mezcla.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "{P1=1, P2=2}\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "{P1=1, P2=2}\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/to-list",
    "remember": "Si necesitas modificar la lista, pide una implementación concreta con Collectors.toCollection.",
    "related": [
      "lenguajes/java/colecciones/mutabilidad",
      "lenguajes/java/streams/collect"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/to-list/ejemplo",
        "title": "Compara una lista no modificable con una ArrayList elegida explícitamente",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.stream.Collectors;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> fija = Stream.of(\"P1\").toList();\n        List<String> mutable = Stream.of(\"P1\").collect(Collectors.toCollection(ArrayList::new));\n        mutable.add(\"P2\");\n        try {\n            fija.add(\"P2\");\n        } catch (UnsupportedOperationException error) {\n            System.out.println(error.getClass().getSimpleName());\n        }\n        System.out.println(mutable);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara una lista no modificable con una ArrayList elegida explícitamente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 16.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "UnsupportedOperationException\n[P1, P2]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 16,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "UnsupportedOperationException\n[P1, P2]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/streams-primitivos",
    "remember": "Para totales monetarios en centavos, multiplica en long antes de acumular.",
    "related": [
      "lenguajes/java/streams/pipeline",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/LongStream.html",
    "examples": [
      {
        "id": "java/streams/streams-primitivos/ejemplo",
        "title": "Calcula el valor inicial de las existencias en centavos",
        "language": "java",
        "code": "import java.util.List;\n\npublic class Main {\n    record Producto(String id, String categoria, int precioCentavos, int stock) {}\n\n    static List<Producto> productos() {\n        return List.of(\n            new Producto(\"P1\", \"papeleria\", 1250, 4),\n            new Producto(\"P2\", \"papeleria\", 500, 0),\n            new Producto(\"P3\", \"tecnologia\", 3000, 2),\n            new Producto(\"P4\", \"tecnologia\", 3000, 1),\n            new Producto(\"P5\", \"hogar\", 0, 3)\n        );\n    }\n\n    public static void main(String[] args) {\n        long total = productos().stream()\n            .mapToLong(producto -> (long) producto.precioCentavos() * producto.stock())\n            .sum();\n        System.out.println(total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula el valor inicial de las existencias en centavos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 16.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14000\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 16,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "14000\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/for-each",
    "remember": "Usa forEachOrdered al escribir una secuencia ordenada. Para construir colecciones, prefiere un colector.",
    "related": [
      "lenguajes/java/lambdas/consumer",
      "lenguajes/java/streams/parallel-streams"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/for-each/ejemplo",
        "title": "Imprime los códigos en orden incluso con ejecución paralela",
        "language": "java",
        "code": "import java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        Stream.of(\"P3\", \"P1\", \"P2\")\n        .parallel()\n        .forEachOrdered(System.out::println);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Imprime los códigos en orden incluso con ejecución paralela.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "P3\nP1\nP2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "P3\nP1\nP2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/lazy-evaluation",
    "remember": "Parte de la misma colección para crear un pipeline nuevo. Evita depender de efectos laterales en filter, map o peek.",
    "note": "El contador solo muestra la evaluación en esta receta. La API permite que algunas operaciones terminales omitan etapas cuyo resultado no necesitan.",
    "related": [
      "lenguajes/java/streams/pipeline",
      "lenguajes/java/streams/agregacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/lazy-evaluation/ejemplo",
        "title": "Observa la evaluación del filtro y el rechazo al reutilizar el stream",
        "language": "java",
        "code": "import java.util.concurrent.atomic.AtomicInteger;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger visitas = new AtomicInteger();\n        Stream<Integer> pipeline = Stream.of(3, 0, 4).filter(stock -> {\n            visitas.incrementAndGet();\n            return stock > 0;\n        });\n        System.out.println(\"antes \" + visitas.get());\n        System.out.println(\"cuenta \" + pipeline.count());\n        System.out.println(\"después \" + visitas.get());\n        try {\n            pipeline.count();\n        } catch (IllegalStateException error) {\n            System.out.println(error.getClass().getSimpleName());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa la evaluación del filtro y el rechazo al reutilizar el stream.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "antes 0\ncuenta 2\ndespués 3\nIllegalStateException\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "antes 0\ncuenta 2\ndespués 3\nIllegalStateException\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/parallel-streams",
    "remember": "Evita estado mutable compartido. Mide con tus datos antes de escoger paralelismo por rendimiento.",
    "related": [
      "lenguajes/java/streams/reduce",
      "lenguajes/java/streams/for-each"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/parallel-streams/ejemplo",
        "title": "Compara la suma secuencial con una suma paralela",
        "language": "java",
        "code": "import java.util.stream.LongStream;\n\npublic class Main {\n    public static void main(String[] args) {\n        long secuencial = LongStream.rangeClosed(1, 1000).sum();\n        long paralelo = LongStream.rangeClosed(1, 1000).parallel().sum();\n        System.out.println(secuencial);\n        System.out.println(secuencial == paralelo);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara la suma secuencial con una suma paralela.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "500500\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "500500\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/streams/imperativo",
    "remember": "Compara resultados con los mismos datos. Mantén explícito el orden si el resultado depende de él.",
    "related": [
      "lenguajes/java/streams/pipeline",
      "lenguajes/java/bucles/acumuladores"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html",
    "examples": [
      {
        "id": "java/streams/imperativo/ejemplo",
        "title": "Comprueba que el bucle y el pipeline calculan el mismo inventario",
        "language": "java",
        "code": "import java.util.List;\n\npublic class Main {\n    record Producto(String id, String categoria, int precioCentavos, int stock) {}\n\n    static List<Producto> productos() {\n        return List.of(\n            new Producto(\"P1\", \"papeleria\", 1250, 4),\n            new Producto(\"P2\", \"papeleria\", 500, 0),\n            new Producto(\"P3\", \"tecnologia\", 3000, 2),\n            new Producto(\"P4\", \"tecnologia\", 3000, 1),\n            new Producto(\"P5\", \"hogar\", 0, 3)\n        );\n    }\n\n    public static void main(String[] args) {\n        List<Producto> datos = productos();\n        long imperativo = 0;\n        for (Producto producto : datos) {\n            imperativo += (long) producto.precioCentavos() * producto.stock();\n        }\n        long funcional = datos.stream()\n            .mapToLong(producto -> (long) producto.precioCentavos() * producto.stock())\n            .sum();\n        System.out.println(imperativo);\n        System.out.println(imperativo == funcional);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba que el bucle y el pipeline calculan el mismo inventario.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 16.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14000\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 16,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "14000\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
