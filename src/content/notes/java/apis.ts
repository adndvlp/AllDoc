// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/apis/definicion",
    "remember": "Revisa el contrato y la versión mínima de la API. Decide si necesitas un número exacto, un instante o una fecha de calendario.",
    "related": [
      "lenguajes/java/apis/math",
      "lenguajes/java/apis/fecha-hora"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/index.html",
    "examples": [
      {
        "id": "java/apis/definicion/ejemplo",
        "title": "Combina una fecha y un cálculo de capacidad de la biblioteca estándar",
        "language": "java",
        "code": "import java.time.LocalDate;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate inventario = LocalDate.of(2024, 4, 3);\n        int pendientes = Math.max(0, 3 - 4);\n        System.out.println(inventario.plusDays(1));\n        System.out.println(pendientes);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Combina una fecha y un cálculo de capacidad de la biblioteca estándar.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2024-04-04\n0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2024-04-04\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/math",
    "remember": "Usa addExact si el desbordamiento debe producir una excepción. floorDiv redondea hacia abajo en la división entera.",
    "related": [
      "lenguajes/java/operadores/aritmeticos",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html",
    "examples": [
      {
        "id": "java/apis/math/ejemplo",
        "title": "Compara una división hacia abajo y detecta un desbordamiento",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.floorDiv(-7, 3));\n        try {\n            Math.addExact(Integer.MAX_VALUE, 1);\n        } catch (ArithmeticException error) {\n            System.out.println(\"desbordamiento\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compara una división hacia abajo y detecta un desbordamiento.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-3\ndesbordamiento\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-3\ndesbordamiento\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/big-integer",
    "remember": "Guarda el resultado que devuelve cada operación. Usa longValueExact cuando necesites detectar un valor fuera del rango de long.",
    "related": [
      "lenguajes/java/apis/big-decimal",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigInteger.html",
    "examples": [
      {
        "id": "java/apis/big-integer/ejemplo",
        "title": "Eleva un valor más allá del rango de long",
        "language": "java",
        "code": "import java.math.BigInteger;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigInteger base = new BigInteger(\"10000000000\");\n        BigInteger cuadrado = base.pow(2);\n        System.out.println(cuadrado);\n        System.out.println(cuadrado.compareTo(BigInteger.valueOf(Long.MAX_VALUE)) > 0);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Eleva un valor más allá del rango de long.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "100000000000000000000\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "100000000000000000000\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/big-decimal",
    "remember": "Construye a partir de texto si la entrada es decimal. equals compara valor y escala, y compareTo compara el valor numérico.",
    "related": [
      "lenguajes/java/apis/big-integer",
      "lenguajes/java/operadores/overflow-precision"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html",
    "examples": [
      {
        "id": "java/apis/big-decimal/ejemplo",
        "title": "Suma decimales de texto y redondea una división",
        "language": "java",
        "code": "import java.math.BigDecimal;\nimport java.math.RoundingMode;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigDecimal suma = new BigDecimal(\"0.1\").add(new BigDecimal(\"0.2\"));\n        BigDecimal otraEscala = new BigDecimal(\"0.30\");\n        System.out.println(suma);\n        System.out.println(suma.compareTo(otraEscala));\n        System.out.println(suma.equals(otraEscala));\n        System.out.println(BigDecimal.ONE.divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_UP));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Suma decimales de texto y redondea una división.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0.3\n0\nfalse\n0.33\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0.3\n0\nfalse\n0.33\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/random",
    "remember": "Fija una semilla para repetir un ejercicio. Para secretos y otros usos criptográficos, usa SecureRandom.",
    "related": [
      "lenguajes/java/pruebas/casos-limite",
      "lenguajes/java/bucles/for"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html",
    "examples": [
      {
        "id": "java/apis/random/ejemplo",
        "title": "Repite diez extracciones con dos generadores de la misma semilla",
        "language": "java",
        "code": "import java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        Random primera = new Random(42);\n        Random segunda = new Random(42);\n        boolean iguales = true;\n        for (int i = 0; i < 10; i++) {\n            iguales &= primera.nextInt(100) == segunda.nextInt(100);\n        }\n        System.out.println(iguales);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Repite diez extracciones con dos generadores de la misma semilla.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/fecha-hora",
    "remember": "Usa objetos separados cuando el dato sea solo una fecha o una hora. Fija los valores en los ejemplos para repetir los resultados.",
    "related": [
      "lenguajes/java/apis/instantes-zonas",
      "lenguajes/java/apis/duracion-periodo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/LocalDate.html",
    "examples": [
      {
        "id": "java/apis/fecha-hora/ejemplo",
        "title": "Cruza el fin de febrero bisiesto y suma minutos",
        "language": "java",
        "code": "import java.time.LocalDate;\nimport java.time.LocalTime;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate bisiesto = LocalDate.of(2024, 2, 29);\n        LocalTime apertura = LocalTime.of(9, 50);\n        System.out.println(bisiesto.plusDays(1));\n        System.out.println(apertura.plusMinutes(15));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cruza el fin de febrero bisiesto y suma minutos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2024-03-01\n10:05\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2024-03-01\n10:05\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/instantes-zonas",
    "remember": "Para mostrar la hora local de un instante, indica la zona explícitamente.",
    "related": [
      "lenguajes/java/apis/fecha-hora",
      "lenguajes/java/apis/duracion-periodo"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/ZonedDateTime.html",
    "examples": [
      {
        "id": "java/apis/instantes-zonas/ejemplo",
        "title": "Representa el mismo instante en UTC y Tokio",
        "language": "java",
        "code": "import java.time.Instant;\nimport java.time.ZoneId;\nimport java.time.ZonedDateTime;\n\npublic class Main {\n    public static void main(String[] args) {\n        Instant fecha = Instant.parse(\"2024-01-15T12:00:00Z\");\n        ZonedDateTime tokio = fecha.atZone(ZoneId.of(\"Asia/Tokyo\"));\n        System.out.println(fecha);\n        System.out.println(tokio.getHour());\n        System.out.println(tokio.toInstant().equals(fecha));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Representa el mismo instante en UTC y Tokio.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2024-01-15T12:00:00Z\n21\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2024-01-15T12:00:00Z\n21\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/duracion-periodo",
    "remember": "Elige Duration para intervalos de reloj y Period para plazos de calendario. Un mes depende de la fecha de partida.",
    "related": [
      "lenguajes/java/apis/fecha-hora",
      "lenguajes/java/apis/instantes-zonas"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/package-summary.html",
    "examples": [
      {
        "id": "java/apis/duracion-periodo/ejemplo",
        "title": "Aplica un mes de calendario y una duración de reloj",
        "language": "java",
        "code": "import java.time.Duration;\nimport java.time.LocalDate;\nimport java.time.LocalTime;\nimport java.time.Period;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate fecha = LocalDate.of(2024, 1, 31);\n        LocalTime hora = LocalTime.of(8, 0);\n        System.out.println(fecha.plus(Period.ofMonths(1)));\n        System.out.println(hora.plus(Duration.ofMinutes(90)));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Aplica un mes de calendario y una duración de reloj.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2024-02-29\n09:30\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2024-02-29\n09:30\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/date-time-formatter",
    "remember": "Usa uuuu para el año proléptico y ResolverStyle.STRICT cuando quieras rechazar fechas fuera del calendario real.",
    "related": [
      "lenguajes/java/apis/fecha-hora",
      "lenguajes/java/apis/locale-formato"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/format/DateTimeFormatter.html",
    "examples": [
      {
        "id": "java/apis/date-time-formatter/ejemplo",
        "title": "Lee una fecha con un patrón estricto y emite una fecha ISO",
        "language": "java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\nimport java.time.format.DateTimeParseException;\nimport java.time.format.ResolverStyle;\nimport java.util.Locale;\n\npublic class Main {\n    public static void main(String[] args) {\n        DateTimeFormatter formato = DateTimeFormatter.ofPattern(\"dd/MM/uuuu\", Locale.ROOT)\n            .withResolverStyle(ResolverStyle.STRICT);\n        System.out.println(LocalDate.parse(\"29/02/2024\", formato));\n        try {\n            LocalDate.parse(\"29/02/2023\", formato);\n        } catch (DateTimeParseException error) {\n            System.out.println(\"fecha inválida\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee una fecha con un patrón estricto y emite una fecha ISO.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2024-02-29\nfecha inválida\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2024-02-29\nfecha inválida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/locale-formato",
    "remember": "Elige la región de la persona para visualizar. Para un archivo de datos, fija un formato independiente del idioma del sistema.",
    "related": [
      "lenguajes/java/consola/printf",
      "lenguajes/java/apis/big-decimal"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/text/NumberFormat.html",
    "examples": [
      {
        "id": "java/apis/locale-formato/ejemplo",
        "title": "Presenta un importe con dos configuraciones regionales",
        "language": "java",
        "code": "import java.text.NumberFormat;\nimport java.util.Locale;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(NumberFormat.getNumberInstance(Locale.US).format(1234.5));\n        System.out.println(NumberFormat.getNumberInstance(Locale.GERMANY).format(1234.5));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Presenta un importe con dos configuraciones regionales.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,234.5\n1.234,5\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "1,234.5\n1.234,5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/apis/objects",
    "remember": "Úsalo para expresar precondiciones de referencias obligatorias. Si la ausencia es válida, modélala en el contrato.",
    "related": [
      "lenguajes/java/tipos-variables/referencias-null",
      "lenguajes/java/excepciones/validacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Objects.html#requireNonNull(T,java.lang.String)",
    "examples": [
      {
        "id": "java/apis/objects/ejemplo",
        "title": "Acepta una referencia válida y muestra el fallo de una referencia ausente",
        "language": "java",
        "code": "import java.util.Objects;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Objects.requireNonNull(\"P1\", \"falta código\"));\n        try {\n            Objects.requireNonNull(null, \"falta código\");\n        } catch (NullPointerException error) {\n            System.out.println(error.getMessage());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Acepta una referencia válida y muestra el fallo de una referencia ausente.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "P1\nfalta código\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "P1\nfalta código\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
