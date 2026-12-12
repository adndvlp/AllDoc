// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/excepciones/definicion",
    "remember": "Captura una excepción en un nivel que pueda recuperarse, dar contexto o comunicar el error.",
    "related": [
      "lenguajes/java/excepciones/try-catch",
      "lenguajes/java/consola/parseo"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html",
    "examples": [
      {
        "id": "java/excepciones/definicion/ejemplo",
        "title": "Recupera una conversión inválida con un valor alternativo",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int cantidad;\n        try {\n            cantidad = Integer.parseInt(\"docena\");\n        } catch (NumberFormatException error) {\n            cantidad = 0;\n        }\n        System.out.println(cantidad);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Recupera una conversión inválida con un valor alternativo.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/jerarquia",
    "remember": "Captura excepciones específicas que puedas manejar. Los subtipos de Error y RuntimeException son unchecked.",
    "related": [
      "lenguajes/java/excepciones/checked-unchecked",
      "lenguajes/java/excepciones/stack-trace"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html",
    "examples": [
      {
        "id": "java/excepciones/jerarquia/ejemplo",
        "title": "Comprueba las ramas de la jerarquía sin provocar un fallo grave",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        Throwable entrada = new IllegalArgumentException(\"cantidad\");\n        Throwable sistema = new AssertionError(\"invariante\");\n        System.out.println(entrada instanceof RuntimeException);\n        System.out.println(entrada instanceof Exception);\n        System.out.println(sistema instanceof Error);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba las ramas de la jerarquía sin provocar un fallo grave.",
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
    "id": "lenguajes/java/excepciones/checked-unchecked",
    "remember": "Incluye en throws la excepción checked que el llamador deba gestionar. Captura una excepción concreta cuando puedas dar una respuesta.",
    "related": [
      "lenguajes/java/excepciones/throw-throws",
      "lenguajes/java/excepciones/jerarquia"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-11.html#jls-11.2",
    "examples": [
      {
        "id": "java/excepciones/checked-unchecked/ejemplo",
        "title": "Captura una IOException declarada por el método",
        "language": "java",
        "code": "import java.io.IOException;\n\npublic class Main {\n    static void cargar() throws IOException {\n        throw new IOException(\"fuente cerrada\");\n    }\n\n    public static void main(String[] args) {\n        try {\n            cargar();\n        } catch (IOException error) {\n            System.out.println(error.getMessage());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Captura una IOException declarada por el método.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fuente cerrada\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "fuente cerrada\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/excepciones/checked-unchecked/falta-manejar-checked",
        "title": "Obtén el diagnóstico al olvidar una excepción checked",
        "language": "java",
        "code": "import java.io.IOException;\n\npublic class ErrorChecked {\n    static void cargar() throws IOException {\n        throw new IOException(\"fuente cerrada\");\n    }\n\n    public static void main(String[] args) {\n        cargar();\n    }\n}",
        "filename": "ErrorChecked.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorChecked.java",
        "instructions": "Obtén el diagnóstico al olvidar una excepción checked.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 9,
          "fragment": "compiler.err.unreported.exception.need.to.catch.or.throw: java.io.IOException"
        },
        "mainClass": "ErrorChecked",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.unreported.exception.need.to.catch.or.throw: java.io.IOException",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/try-catch",
    "remember": "Coloca los catch específicos antes de los generales. Limita el try a la operación cuyo fallo quieres reconocer.",
    "related": [
      "lenguajes/java/consola/parseo",
      "lenguajes/java/excepciones/multi-catch"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.1",
    "examples": [
      {
        "id": "java/excepciones/try-catch/ejemplo",
        "title": "Clasifica entradas que producen una lectura o una excepción",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (String dato : new String[]{\"17\", \"tres\"}) {\n            try {\n                System.out.println(Integer.parseInt(dato));\n            } catch (NumberFormatException error) {\n                System.out.println(\"cantidad inválida\");\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Clasifica entradas que producen una lectura o una excepción.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "17\ncantidad inválida\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "17\ncantidad inválida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/finally",
    "remember": "Evita return y excepciones accidentales dentro de finally. Una terminación abrupta de finally puede reemplazar el resultado o el error anterior.",
    "related": [
      "lenguajes/java/excepciones/try-with-resources",
      "lenguajes/java/metodos/return"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.2",
    "examples": [
      {
        "id": "java/excepciones/finally/ejemplo",
        "title": "Observa que finally ejecuta una acción antes de devolver el valor",
        "language": "java",
        "code": "public class Main {\n    static int total() {\n        try {\n            return 7;\n        } finally {\n            System.out.println(\"termina\");\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(total());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa que finally ejecuta una acción antes de devolver el valor.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "termina\n7\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "termina\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/throw-throws",
    "remember": "Lanza una excepción que explique el fallo y declara las checked que correspondan al contrato del método.",
    "related": [
      "lenguajes/java/excepciones/checked-unchecked",
      "lenguajes/java/excepciones/personalizadas"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.6",
    "examples": [
      {
        "id": "java/excepciones/throw-throws/ejemplo",
        "title": "Declara IOException y propaga el fallo hasta main",
        "language": "java",
        "code": "import java.io.IOException;\n\npublic class Main {\n    static int obtener(int origen) throws IOException {\n        if (origen < 0) {\n            throw new IOException(\"fuente inválida\");\n        }\n        return origen;\n    }\n\n    public static void main(String[] args) {\n        try {\n            obtener(-1);\n        } catch (IOException error) {\n            System.out.println(error.getMessage());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Declara IOException y propaga el fallo hasta main.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "fuente inválida\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "fuente inválida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/multi-catch",
    "remember": "Comparte el manejador cuando la acción sea la misma. Si la recuperación depende de la causa, declara catch diferentes.",
    "related": [
      "lenguajes/java/excepciones/try-catch",
      "lenguajes/java/excepciones/checked-unchecked"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20",
    "examples": [
      {
        "id": "java/excepciones/multi-catch/ejemplo",
        "title": "Gestiona dos fallos de entrada con el mismo manejador",
        "language": "java",
        "code": "import java.io.IOException;\n\npublic class Main {\n    static void procesar(String dato) throws IOException {\n        if (\"cerrado\".equals(dato)) {\n            throw new IOException(\"origen cerrado\");\n        }\n        Integer.parseInt(dato);\n    }\n\n    public static void main(String[] args) {\n        for (String dato : new String[]{\"?\", \"cerrado\"}) {\n            try {\n                procesar(dato);\n            } catch (IOException | NumberFormatException error) {\n                System.out.println(error.getClass().getSimpleName());\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Gestiona dos fallos de entrada con el mismo manejador.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "NumberFormatException\nIOException\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "NumberFormatException\nIOException\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/try-with-resources",
    "remember": "Consulta getSuppressed para recuperar los fallos de cierre. Con varios recursos, Java los cierra en orden inverso al de adquisición.",
    "related": [
      "lenguajes/java/excepciones/finally",
      "lenguajes/java/excepciones/stack-trace"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.20.3",
    "examples": [
      {
        "id": "java/excepciones/try-with-resources/ejemplo",
        "title": "Comprueba el cierre de un recurso y conserva los dos errores",
        "language": "java",
        "code": "import java.io.IOException;\n\npublic class Main {\n    static class Lector implements AutoCloseable {\n        Lector() {\n            System.out.println(\"abrir\");\n        }\n\n        void leer() throws IOException {\n            System.out.println(\"procesar\");\n            throw new IOException(\"lectura\");\n        }\n\n        @Override\n        public void close() throws IOException {\n            System.out.println(\"cerrar\");\n            throw new IOException(\"cierre\");\n        }\n    }\n\n    public static void main(String[] args) {\n        try (Lector lector = new Lector()) {\n            lector.leer();\n        } catch (IOException error) {\n            System.out.println(\"principal: \" + error.getMessage());\n            for (Throwable suprimida : error.getSuppressed()) {\n                System.out.println(\"suprimida: \" + suprimida.getMessage());\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba el cierre de un recurso y conserva los dos errores.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "abrir\nprocesar\ncerrar\nprincipal: lectura\nsuprimida: cierre\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "abrir\nprocesar\ncerrar\nprincipal: lectura\nsuprimida: cierre\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/personalizadas",
    "remember": "Crea un tipo propio cuando el llamador necesite distinguir ese fallo para tomar una decisión.",
    "related": [
      "lenguajes/java/excepciones/throw-throws",
      "lenguajes/java/clases-objetos/encapsulacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Exception.html",
    "examples": [
      {
        "id": "java/excepciones/personalizadas/ejemplo",
        "title": "Comunica la cantidad disponible en una reserva rechazada",
        "language": "java",
        "code": "public class Main {\n    static class StockInsuficiente extends Exception {\n        final int disponible;\n\n        StockInsuficiente(int disponible) {\n            super(\"stock insuficiente\");\n            this.disponible = disponible;\n        }\n    }\n\n    static void reservar(int cantidad) throws StockInsuficiente {\n        int disponible = 3;\n        if (cantidad > disponible) {\n            throw new StockInsuficiente(disponible);\n        }\n    }\n\n    public static void main(String[] args) {\n        try {\n            reservar(7);\n        } catch (StockInsuficiente error) {\n            System.out.println(error.getMessage());\n            System.out.println(error.disponible);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comunica la cantidad disponible en una reserva rechazada.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "stock insuficiente\n3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "stock insuficiente\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/stack-trace",
    "remember": "Conserva la causa al agregar contexto. Usa getCause y lee los marcos que corresponden al código que puedes corregir.",
    "related": [
      "lenguajes/java/excepciones/try-with-resources",
      "lenguajes/java/excepciones/personalizadas"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html#getCause()",
    "examples": [
      {
        "id": "java/excepciones/stack-trace/ejemplo",
        "title": "Agrega contexto y muestra la causa con su método de origen",
        "language": "java",
        "code": "public class Main {\n    static void ejecutar() {\n        try {\n            cantidad(\"?\");\n        } catch (NumberFormatException error) {\n            throw new IllegalStateException(\"pedido inválido\", error);\n        }\n    }\n\n    static int cantidad(String texto) {\n        return Integer.parseInt(texto);\n    }\n\n    public static void main(String[] args) {\n        try {\n            ejecutar();\n        } catch (IllegalStateException error) {\n            Throwable causa = error.getCause();\n            System.out.println(error.getMessage());\n            System.out.println(causa.getClass().getSimpleName());\n            for (StackTraceElement marco : causa.getStackTrace()) {\n                if (marco.getClassName().equals(Main.class.getName())) {\n                    System.out.println(marco.getMethodName());\n                    break;\n                }\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Agrega contexto y muestra la causa con su método de origen.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "pedido inválido\nNumberFormatException\ncantidad\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "pedido inválido\nNumberFormatException\ncantidad\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/excepciones/validacion",
    "remember": "Expresa los casos esperados como decisiones del flujo. Usa la excepción concreta de una operación para distinguir un fallo que esa API comunica por excepción.",
    "related": [
      "lenguajes/java/clases-objetos/encapsulacion",
      "lenguajes/java/consola/parseo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html#parseInt(java.lang.String)",
    "examples": [
      {
        "id": "java/excepciones/validacion/ejemplo",
        "title": "Separa una entrada inválida para el negocio de un formato inválido",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (String texto : new String[]{\"4\", \"-1\", \"NA\"}) {\n            try {\n                int cantidad = Integer.parseInt(texto);\n                if (cantidad <= 0) {\n                    System.out.println(\"fuera de rango\");\n                } else {\n                    System.out.println(\"aceptada \" + cantidad);\n                }\n            } catch (NumberFormatException error) {\n                System.out.println(\"formato inválido\");\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Separa una entrada inválida para el negocio de un formato inválido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "aceptada 4\nfuera de rango\nformato inválido\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "aceptada 4\nfuera de rango\nformato inválido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
