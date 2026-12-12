// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/colecciones/definicion",
    "remember": "Elige primero la interfaz según las operaciones que necesitas y después la implementación que cumpla sus requisitos.",
    "related": [
      "lenguajes/java/colecciones/list-arraylist",
      "lenguajes/java/colecciones/set-hashset",
      "lenguajes/java/colecciones/map-hashmap"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html",
    "examples": [
      {
        "id": "java/colecciones/definicion/ejemplo",
        "title": "Distingue posiciones de valores únicos",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> pedidos = Arrays.asList(\"N\", \"C\", \"N\");\n        Set<String> destinos = new HashSet<>(pedidos);\n        System.out.println(pedidos.size());\n        System.out.println(destinos.size());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Distingue posiciones de valores únicos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/collection-iterable",
    "remember": "Acepta Iterable si solo necesitas recorrer los valores. Pide Collection si necesitas su tamaño u otras operaciones.",
    "related": [
      "lenguajes/java/arrays/for-each",
      "lenguajes/java/colecciones/iterator"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collection.html",
    "examples": [
      {
        "id": "java/colecciones/collection-iterable/ejemplo",
        "title": "Suma valores recibidos a través de Iterable",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.Collection;\n\npublic class Main {\n    static int sumar(Iterable<Integer> cantidades) {\n        int total = 0;\n        for (int cantidad : cantidades) {\n            total += cantidad;\n        }\n        return total;\n    }\n\n    public static void main(String[] args) {\n        Collection<Integer> cantidades = Arrays.asList(2, 4, 7);\n        System.out.println(cantidades.size());\n        System.out.println(sumar(cantidades));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma valores recibidos a través de Iterable.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n13\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "3\n13\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/list-arraylist",
    "remember": "Usa ArrayList cuando necesitas acceso frecuente por índice y agregas principalmente al final.",
    "related": [
      "lenguajes/java/colecciones/linked-list",
      "lenguajes/java/colecciones/eleccion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html",
    "examples": [
      {
        "id": "java/colecciones/list-arraylist/ejemplo",
        "title": "Conserva el orden y los valores repetidos en una lista",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> destinos = new ArrayList<>();\n        destinos.add(\"A\");\n        destinos.add(\"B\");\n        destinos.add(\"A\");\n        System.out.println(destinos);\n        System.out.println(destinos.get(1));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Conserva el orden y los valores repetidos en una lista.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[A, B, A]\nB\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[A, B, A]\nB\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/linked-list",
    "remember": "Si solo necesitas una deque sin valores null, ArrayDeque suele ser una opción directa. Usa LinkedList cuando necesites también su interfaz de lista.",
    "related": [
      "lenguajes/java/colecciones/list-arraylist",
      "lenguajes/java/colecciones/queue-deque"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html",
    "examples": [
      {
        "id": "java/colecciones/linked-list/ejemplo",
        "title": "Inserta y retira elementos de los extremos de una LinkedList",
        "language": "java",
        "code": "import java.util.LinkedList;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> ruta = new LinkedList<>();\n        ruta.addLast(\"centro\");\n        ruta.addFirst(\"norte\");\n        ruta.addLast(\"sur\");\n        System.out.println(ruta.removeLast());\n        System.out.println(ruta);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Inserta y retira elementos de los extremos de una LinkedList.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sur\n[norte, centro]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "sur\n[norte, centro]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/set-hashset",
    "remember": "Para verificar un HashSet, comprueba su contenido o su tamaño sin depender del orden del recorrido.",
    "related": [
      "lenguajes/java/igualdad-orden/equals-hashcode",
      "lenguajes/java/colecciones/sets-ordenados"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html",
    "examples": [
      {
        "id": "java/colecciones/set-hashset/ejemplo",
        "title": "Detecta que una segunda inserción del mismo valor se rechaza",
        "language": "java",
        "code": "import java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> reservados = new HashSet<>();\n        System.out.println(reservados.add(\"B5\"));\n        System.out.println(reservados.add(new String(\"B5\")));\n        System.out.println(reservados.contains(\"B5\"));\n        System.out.println(reservados.size());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Detecta que una segunda inserción del mismo valor se rechaza.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\nfalse\ntrue\n1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\nfalse\ntrue\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/sets-ordenados",
    "remember": "El comparador de TreeSet determina también cuándo dos elementos cuentan como duplicados.",
    "related": [
      "lenguajes/java/colecciones/set-hashset",
      "lenguajes/java/igualdad-orden/comparable"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeSet.html",
    "examples": [
      {
        "id": "java/colecciones/sets-ordenados/ejemplo",
        "title": "Compara el orden de inserción con el orden natural",
        "language": "java",
        "code": "import java.util.Arrays;\nimport java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.TreeSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> ruta = Arrays.asList(\"N\", \"C\", \"S\", \"N\");\n        System.out.println(new LinkedHashSet<>(ruta));\n        System.out.println(new TreeSet<>(ruta));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara el orden de inserción con el orden natural.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[N, C, S]\n[C, N, S]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[N, C, S]\n[C, N, S]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/map-hashmap",
    "remember": "Una inserción con una clave existente cambia su valor. Usa containsKey para detectar la presencia si el mapa admite null como valor.",
    "related": [
      "lenguajes/java/colecciones/maps-ordenados",
      "lenguajes/java/igualdad-orden/equals-hashcode"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html",
    "examples": [
      {
        "id": "java/colecciones/map-hashmap/ejemplo",
        "title": "Actualiza el valor de una clave sin crear otra entrada",
        "language": "java",
        "code": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> stock = new HashMap<>();\n        stock.put(\"P1\", 2);\n        Integer anterior = stock.put(\"P1\", 9);\n        System.out.println(anterior);\n        System.out.println(stock.get(\"P1\"));\n        System.out.println(stock.size());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Actualiza el valor de una clave sin crear otra entrada.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n9\n1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\n9\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/maps-ordenados",
    "remember": "Usa el LinkedHashMap habitual para conservar orden de inserción. TreeMap es adecuado cuando necesitas consultas por intervalo de claves.",
    "related": [
      "lenguajes/java/colecciones/map-hashmap",
      "lenguajes/java/colecciones/sequenced-collections"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html",
    "examples": [
      {
        "id": "java/colecciones/maps-ordenados/ejemplo",
        "title": "Compara el orden de claves en LinkedHashMap y TreeMap",
        "language": "java",
        "code": "import java.util.LinkedHashMap;\nimport java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> inventario = new LinkedHashMap<>();\n        inventario.put(\"R2\", 7);\n        inventario.put(\"R1\", 3);\n        inventario.put(\"R3\", 4);\n        System.out.println(inventario.keySet());\n        System.out.println(new TreeMap<>(inventario).keySet());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara el orden de claves en LinkedHashMap y TreeMap.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[R2, R1, R3]\n[R1, R2, R3]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[R2, R1, R3]\n[R1, R2, R3]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/map-entry",
    "remember": "Recorre entrySet si necesitas ambos datos. Cambiar una entrada con setValue depende de que el mapa y esa operación lo admitan.",
    "related": [
      "lenguajes/java/colecciones/maps-ordenados",
      "lenguajes/java/colecciones/collection-iterable"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html#entrySet()",
    "examples": [
      {
        "id": "java/colecciones/map-entry/ejemplo",
        "title": "Lee cada par de un mapa con orden de inserción",
        "language": "java",
        "code": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> pedidos = new LinkedHashMap<>();\n        pedidos.put(\"N\", 3);\n        pedidos.put(\"C\", 8);\n        for (Map.Entry<String, Integer> entrada : pedidos.entrySet()) {\n            System.out.println(entrada.getKey() + \" \" + entrada.getValue());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee cada par de un mapa con orden de inserción.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "N 3\nC 8\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "N 3\nC 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/map-operaciones",
    "remember": "Usa merge para acumular cantidades. Si la función de combinación devuelve null, se elimina la entrada.",
    "related": [
      "lenguajes/java/colecciones/map-hashmap",
      "lenguajes/java/bucles/acumuladores"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html",
    "examples": [
      {
        "id": "java/colecciones/map-operaciones/ejemplo",
        "title": "Conserva el valor inicial y suma dos movimientos",
        "language": "java",
        "code": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> stock = new HashMap<>();\n        System.out.println(stock.getOrDefault(\"A\", 0));\n        stock.putIfAbsent(\"A\", 4);\n        stock.putIfAbsent(\"A\", 99);\n        stock.merge(\"A\", 5, Integer::sum);\n        stock.merge(\"B\", 2, Integer::sum);\n        System.out.println(stock.get(\"A\"));\n        System.out.println(stock.get(\"B\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Conserva el valor inicial y suma dos movimientos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n9\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0\n9\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/queue-deque",
    "remember": "Usa offer y poll para trabajar con los valores de retorno al insertar y retirar. En una ArrayDeque, poll devuelve null cuando está vacía.",
    "related": [
      "lenguajes/java/colecciones/linked-list",
      "lenguajes/java/colecciones/priority-queue"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html",
    "examples": [
      {
        "id": "java/colecciones/queue-deque/ejemplo",
        "title": "Atiende un pedido urgente antes que dos pedidos ordinarios",
        "language": "java",
        "code": "import java.util.ArrayDeque;\nimport java.util.Deque;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<String> pendientes = new ArrayDeque<>();\n        pendientes.offerLast(\"P1\");\n        pendientes.offerLast(\"P2\");\n        pendientes.offerFirst(\"urgente\");\n        while (!pendientes.isEmpty()) {\n            System.out.println(pendientes.pollFirst());\n        }\n        System.out.println(pendientes.pollFirst() == null);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Atiende un pedido urgente antes que dos pedidos ordinarios.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "urgente\nP1\nP2\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "urgente\nP1\nP2\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/priority-queue",
    "remember": "Usa poll repetidamente para observar el orden de prioridad. Añade un desempate si necesitas decidir el orden de valores de igual prioridad.",
    "related": [
      "lenguajes/java/colecciones/queue-deque",
      "lenguajes/java/igualdad-orden/comparator"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html",
    "examples": [
      {
        "id": "java/colecciones/priority-queue/ejemplo",
        "title": "Extrae pedidos por prioridad numérica",
        "language": "java",
        "code": "import java.util.PriorityQueue;\nimport java.util.Queue;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<Integer> prioridad = new PriorityQueue<>();\n        prioridad.offer(5);\n        prioridad.offer(2);\n        prioridad.offer(8);\n        while (!prioridad.isEmpty()) {\n            System.out.println(prioridad.poll());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Extrae pedidos por prioridad numérica.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n5\n8\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\n5\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/iterator",
    "remember": "Para modificar una lista durante el recorrido, usa las operaciones del iterador si la implementación las soporta.",
    "related": [
      "lenguajes/java/colecciones/collection-iterable",
      "lenguajes/java/colecciones/mutabilidad"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ListIterator.html",
    "examples": [
      {
        "id": "java/colecciones/iterator/ejemplo",
        "title": "Elimina un elemento con el iterador y lee los restantes hacia atrás",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\nimport java.util.ListIterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> cajas = new ArrayList<>(Arrays.asList(\"A\", \"vacía\", \"B\"));\n        ListIterator<String> iterador = cajas.listIterator();\n        while (iterador.hasNext()) {\n            if (\"vacía\".equals(iterador.next())) {\n                iterador.remove();\n            }\n        }\n        while (iterador.hasPrevious()) {\n            System.out.println(iterador.previous());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Elimina un elemento con el iterador y lee los restantes hacia atrás.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "B\nA\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "B\nA\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/collections",
    "remember": "Comprueba qué métodos modifican el argumento. reverse necesita una lista que admita reemplazar sus elementos.",
    "related": [
      "lenguajes/java/colecciones/list-arraylist",
      "lenguajes/java/igualdad-orden/ordenacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html",
    "examples": [
      {
        "id": "java/colecciones/collections/ejemplo",
        "title": "Invierte una lista y cuenta las repeticiones de un valor",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.Collections;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> datos = new ArrayList<>(Arrays.asList(7, 2, 7, 4));\n        Collections.reverse(datos);\n        System.out.println(datos);\n        System.out.println(Collections.frequency(datos, 7));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Invierte una lista y cuenta las repeticiones de un valor.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[4, 7, 2, 7]\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[4, 7, 2, 7]\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/factorias",
    "remember": "Usa las factorías para valores fijos. Si vas a agregar elementos, construye una colección mutable con esos valores iniciales.",
    "related": [
      "lenguajes/java/colecciones/mutabilidad",
      "lenguajes/java/colecciones/eleccion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#unmodifiable",
    "examples": [
      {
        "id": "java/colecciones/factorias/ejemplo",
        "title": "Consulta las tres factorías y observa que List.of rechaza add",
        "language": "java",
        "code": "import java.util.List;\nimport java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numeros = List.of(1, 2);\n        System.out.println(numeros);\n        try {\n            numeros.add(3);\n        } catch (UnsupportedOperationException error) {\n            System.out.println(error.getClass().getSimpleName());\n        }\n        System.out.println(Set.of(\"N\", \"S\").contains(\"N\"));\n        System.out.println(Map.of(\"N\", 2).get(\"N\"));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Consulta las tres factorías y observa que List.of rechaza add.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[1, 2]\nUnsupportedOperationException\ntrue\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[1, 2]\nUnsupportedOperationException\ntrue\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/mutabilidad",
    "remember": "Elige una vista para observar el origen o una copia para conservar el estado actual. Los elementos mutables pueden seguir compartiéndose.",
    "related": [
      "lenguajes/java/colecciones/factorias",
      "lenguajes/java/clases-objetos/inmutabilidad"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#copyOf(java.util.Collection)",
    "examples": [
      {
        "id": "java/colecciones/mutabilidad/ejemplo",
        "title": "Cambia el origen y compara la vista con la copia",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> origen = new ArrayList<>(List.of(\"A\"));\n        List<String> vista = Collections.unmodifiableList(origen);\n        List<String> copia = List.copyOf(origen);\n        origen.add(\"B\");\n        System.out.println(vista);\n        System.out.println(copia);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cambia el origen y compara la vista con la copia.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 10.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[A, B]\n[A]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 10,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[A, B]\n[A]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/sequenced-collections",
    "remember": "reversed devuelve una vista del orden opuesto. La implementación determina qué operaciones de cambio admite.",
    "related": [
      "lenguajes/java/colecciones/sets-ordenados",
      "lenguajes/java/colecciones/maps-ordenados"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html",
    "examples": [
      {
        "id": "java/colecciones/sequenced-collections/ejemplo",
        "title": "Consulta extremos y orden invertido en colección, conjunto y mapa",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.LinkedHashMap;\nimport java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.SequencedCollection;\nimport java.util.SequencedMap;\nimport java.util.SequencedSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        SequencedCollection<String> lista = new ArrayList<>(List.of(\"N\", \"C\", \"S\"));\n        SequencedSet<String> conjunto = new LinkedHashSet<>(lista);\n        SequencedMap<String, Integer> mapa = new LinkedHashMap<>();\n        mapa.put(\"N\", 3);\n        mapa.put(\"S\", 4);\n        System.out.println(lista.getFirst() + \" \" + lista.getLast());\n        System.out.println(conjunto.reversed());\n        System.out.println(mapa.reversed().firstEntry().getKey());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Consulta extremos y orden invertido en colección, conjunto y mapa.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 21.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "N S\n[S, C, N]\nS\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 21,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "N S\n[S, C, N]\nS\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/colecciones/eleccion",
    "remember": "Elige una estructura por el contrato de acceso y orden. Considera el costo de desplazar elementos, las comparaciones y la calidad de la distribución del hash.",
    "note": "El ejemplo muestra operaciones de cada interfaz. En HashMap, el costo habitual supone que los hashes distribuyen bien las claves.",
    "related": [
      "lenguajes/java/colecciones/list-arraylist",
      "lenguajes/java/colecciones/map-hashmap",
      "lenguajes/java/colecciones/maps-ordenados"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/package-summary.html",
    "examples": [
      {
        "id": "java/colecciones/eleccion/ejemplo",
        "title": "Usa una lista para posiciones, un mapa para claves y un árbol para rangos",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.NavigableMap;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> ruta = new ArrayList<>(Arrays.asList(\"N\", \"C\", \"S\"));\n        Map<String, Integer> porZona = new HashMap<>();\n        porZona.put(\"N\", 7);\n        porZona.put(\"S\", 3);\n        NavigableMap<String, Integer> ordenado = new TreeMap<>(porZona);\n        System.out.println(ruta.get(1));\n        System.out.println(porZona.get(\"S\"));\n        System.out.println(ordenado.headMap(\"S\", false).keySet());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa una lista para posiciones, un mapa para claves y un árbol para rangos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "C\n3\n[N]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "C\n3\n[N]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
