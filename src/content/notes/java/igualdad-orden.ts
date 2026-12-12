// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/igualdad-orden/definicion",
    "remember": "Decide qué valores identifican el concepto que modelas y qué criterio de orden necesita tu operación.",
    "related": [
      "lenguajes/java/igualdad-orden/identidad",
      "lenguajes/java/igualdad-orden/comparable"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html",
    "examples": [
      {
        "id": "java/igualdad-orden/definicion/ejemplo",
        "title": "Compara instancias distintas del mismo valor y luego ordénalas",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        String primero = new String(\"A1\");\n        String copia = new String(\"A1\");\n        System.out.println(primero == copia);\n        System.out.println(primero.equals(copia));\n        System.out.println(primero.compareTo(\"B1\") < 0);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara instancias distintas del mismo valor y luego ordénalas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "false\ntrue\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "false\ntrue\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/object",
    "remember": "Consulta getClass para saber la clase en ejecución. Usa equals según el contrato que implementa el tipo.",
    "related": [
      "lenguajes/java/herencia-interfaces/override",
      "lenguajes/java/igualdad-orden/to-string"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html",
    "examples": [
      {
        "id": "java/igualdad-orden/object/ejemplo",
        "title": "Observa la clase real y la igualdad heredada",
        "language": "java",
        "code": "public class Main {\n    static class Caja {}\n\n    public static void main(String[] args) {\n        Object una = new Caja();\n        Object otra = new Caja();\n        System.out.println(una.getClass().getSimpleName());\n        System.out.println(una.equals(una));\n        System.out.println(una.equals(otra));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa la clase real y la igualdad heredada.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Caja\ntrue\nfalse\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Caja\ntrue\nfalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/identidad",
    "remember": "Usa Objects.equals cuando necesitas comparar valores que pueden ser null.",
    "related": [
      "lenguajes/java/cadenas/equals",
      "lenguajes/java/igualdad-orden/equals-hashcode"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Objects.html#equals(java.lang.Object,java.lang.Object)",
    "examples": [
      {
        "id": "java/igualdad-orden/identidad/ejemplo",
        "title": "Distingue un alias, una copia equivalente y un valor ausente",
        "language": "java",
        "code": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        String original = new String(\"P4\");\n        String alias = original;\n        String copia = new String(\"P4\");\n        System.out.println(original == alias);\n        System.out.println(original == copia);\n        System.out.println(Objects.equals(original, copia));\n        System.out.println(Objects.equals(null, copia));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Distingue un alias, una copia equivalente y un valor ausente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\nfalse\ntrue\nfalse\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\nfalse\ntrue\nfalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/equals-hashcode",
    "remember": "Sobrescribe los dos métodos juntos con los mismos campos relevantes. Conserva estables esos campos mientras el objeto es una clave de hash.",
    "related": [
      "lenguajes/java/colecciones/set-hashset",
      "lenguajes/java/igualdad-orden/identidad"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode()",
    "examples": [
      {
        "id": "java/igualdad-orden/equals-hashcode/ejemplo",
        "title": "Comprueba igualdad, hash compatible y deduplicación en HashSet",
        "language": "java",
        "code": "import java.util.HashSet;\nimport java.util.Objects;\nimport java.util.Set;\n\npublic class Main {\n    static final class Codigo {\n        private final String valor;\n\n        Codigo(String valor) {\n            this.valor = Objects.requireNonNull(valor);\n        }\n\n        @Override\n        public boolean equals(Object otro) {\n            if (!(otro instanceof Codigo)) {\n                return false;\n            }\n            return valor.equals(((Codigo) otro).valor);\n        }\n\n        @Override\n        public int hashCode() {\n            return valor.hashCode();\n        }\n    }\n\n    public static void main(String[] args) {\n        Codigo uno = new Codigo(\"B8\");\n        Codigo dos = new Codigo(\"B8\");\n        Set<Codigo> unicos = new HashSet<>();\n        unicos.add(uno);\n        unicos.add(dos);\n        System.out.println(uno.equals(dos));\n        System.out.println(uno.hashCode() == dos.hashCode());\n        System.out.println(unicos.size());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba igualdad, hash compatible y deduplicación en HashSet.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\ntrue\n1\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\ntrue\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/to-string",
    "remember": "Incluye campos relevantes y excluye valores sensibles. Define un formato explícito si otra aplicación debe interpretar el texto.",
    "related": [
      "lenguajes/java/igualdad-orden/object",
      "lenguajes/java/consola/print-println"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString()",
    "examples": [
      {
        "id": "java/igualdad-orden/to-string/ejemplo",
        "title": "Muestra una representación legible de una caja",
        "language": "java",
        "code": "public class Main {\n    static class Caja {\n        final String codigo;\n        final int unidades;\n\n        Caja(String codigo, int unidades) {\n            this.codigo = codigo;\n            this.unidades = unidades;\n        }\n\n        @Override\n        public String toString() {\n            return \"Caja \" + codigo + \" (\" + unidades + \" unidades)\";\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(new Caja(\"B2\", 7));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Muestra una representación legible de una caja.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Caja B2 (7 unidades)\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Caja B2 (7 unidades)\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/comparable",
    "remember": "Usa Integer.compare o una comparación explícita para evitar el desbordamiento de una resta. Hacer coincidir compareTo igual a cero con equals suele evitar sorpresas.",
    "note": "Este tipo de ejemplo conserva la igualdad de identidad de Object. Si lo usas como valor en una colección ordenada, define cómo debe relacionarse su orden con equals.",
    "related": [
      "lenguajes/java/igualdad-orden/comparator",
      "lenguajes/java/colecciones/sets-ordenados"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Comparable.html",
    "examples": [
      {
        "id": "java/igualdad-orden/comparable/ejemplo",
        "title": "Ordena códigos mediante su orden natural",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    static class Codigo implements Comparable<Codigo> {\n        final int numero;\n\n        Codigo(int numero) {\n            this.numero = numero;\n        }\n\n        @Override\n        public int compareTo(Codigo otro) {\n            return Integer.compare(numero, otro.numero);\n        }\n    }\n\n    public static void main(String[] args) {\n        Codigo[] codigos = {new Codigo(12), new Codigo(4), new Codigo(8)};\n        Arrays.sort(codigos);\n        for (Codigo codigo : codigos) {\n            System.out.println(codigo.numero);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ordena códigos mediante su orden natural.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n8\n12\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "4\n8\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/comparator",
    "remember": "Usa comparingInt para claves int. Precisa el criterio de desempate cuando el valor primario puede repetirse.",
    "related": [
      "lenguajes/java/igualdad-orden/comparable",
      "lenguajes/java/igualdad-orden/ordenacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html",
    "examples": [
      {
        "id": "java/igualdad-orden/comparator/ejemplo",
        "title": "Ordena etiquetas por longitud y en orden descendente",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> codigos = new ArrayList<>(Arrays.asList(\"A1\", \"B234\", \"C56\"));\n        codigos.sort(Comparator.comparingInt(String::length).reversed());\n        System.out.println(codigos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ordena etiquetas por longitud y en orden descendente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[B234, C56, A1]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[B234, C56, A1]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/igualdad-orden/ordenacion",
    "remember": "Añade thenComparing si necesitas un resultado que no dependa del orden inicial al empatar.",
    "related": [
      "lenguajes/java/igualdad-orden/comparator",
      "lenguajes/java/colecciones/sets-ordenados"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html#sort(java.util.Comparator)",
    "examples": [
      {
        "id": "java/igualdad-orden/ordenacion/ejemplo",
        "title": "Compara un orden estable con un desempate alfabético",
        "language": "java",
        "code": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> codigos = new ArrayList<>(Arrays.asList(\"B2\", \"A7\", \"C\"));\n        Comparator<String> porLongitud = Comparator.comparingInt(String::length);\n        codigos.sort(porLongitud);\n        System.out.println(codigos);\n        codigos.sort(porLongitud.thenComparing(Comparator.naturalOrder()));\n        System.out.println(codigos);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara un orden estable con un desempate alfabético.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[C, B2, A7]\n[C, A7, B2]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[C, B2, A7]\n[C, A7, B2]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
