// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/pruebas/definicion",
    "remember": "Elige expectativas observables y reproducibles. Incluye un caso normal y condiciones de frontera.",
    "related": [
      "lenguajes/java/pruebas/casos-limite",
      "lenguajes/java/pruebas/junit"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/pruebas/definicion/ejemplo",
        "title": "Comprueba una función de cálculo con dos resultados esperados",
        "language": "java",
        "code": "public class Main {\n    static int unidades(int cajas) {\n        return cajas * 6;\n    }\n\n    static void verificar(int esperado, int real) {\n        if (real != esperado) {\n            throw new AssertionError(\"esperado \" + esperado + \", obtenido \" + real);\n        }\n    }\n\n    public static void main(String[] args) {\n        verificar(0, unidades(0));\n        verificar(18, unidades(3));\n        System.out.println(\"2 casos correctos\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba una función de cálculo con dos resultados esperados.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2 casos correctos\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2 casos correctos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/tipos-error",
    "remember": "Aísla la fase del fallo antes de corregirlo. Un código de salida cero todavía requiere comprobar el resultado.",
    "related": [
      "lenguajes/java/pruebas/diagnosticos",
      "lenguajes/java/operadores/aritmeticos"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/pruebas/tipos-error/ejemplo",
        "title": "Contrasta un cociente con pérdida de decimales y una excepción en ejecución",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int divisor = 2;\n        System.out.println(\"cociente \" + (3 / divisor));\n        divisor = 0;\n        try {\n            System.out.println(3 / divisor);\n        } catch (ArithmeticException error) {\n            System.out.println(\"fallo en ejecución\");\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Contrasta un cociente con pérdida de decimales y una excepción en ejecución.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "cociente 1\nfallo en ejecución\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "cociente 1\nfallo en ejecución\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/diagnosticos",
    "remember": "Corrige el primer error que explique el problema y vuelve a compilar. Varios mensajes pueden derivar de la misma causa.",
    "related": [
      "lenguajes/java/pruebas/tipos-error",
      "lenguajes/java/tipos-variables/inicializacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html",
    "examples": [
      {
        "id": "java/pruebas/diagnosticos/ejemplo",
        "title": "Compila un método con la sentencia completa",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"compilado\");\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compila un método con la sentencia completa.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "compilado\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compilado\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/pruebas/diagnosticos/falta-separador",
        "title": "Observa el diagnóstico al omitir el punto y coma",
        "language": "java",
        "code": "public class ErrorSeparador {\n    public static void main(String[] args) {\n        System.out.println(\"incompleto\")\n    }\n}",
        "filename": "ErrorSeparador.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorSeparador.java",
        "instructions": "Observa el diagnóstico al omitir el punto y coma.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 3,
          "fragment": "compiler.err.expected: ';'"
        },
        "mainClass": "ErrorSeparador",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.expected: ';'",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/assert",
    "remember": "Habilita las aserciones con -ea para revisar invariantes internas. Valida datos de usuarios con código que se ejecute siempre.",
    "related": [
      "lenguajes/java/excepciones/validacion",
      "lenguajes/java/pruebas/casos-limite"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.10",
    "examples": [
      {
        "id": "java/pruebas/assert/ejemplo",
        "title": "Activa comprobaciones internas y conserva un estado válido",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int stock = 3;\n        assert stock >= 0 : \"stock negativo\";\n        System.out.println(stock);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava -ea Main",
        "instructions": "Activa comprobaciones internas y conserva un estado válido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "assert",
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/pruebas/assert/asercion-fallida",
        "title": "Comprueba el código de salida de una aserción fallida",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        int stock = -1;\n        assert stock >= 0 : \"stock negativo\";\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava -ea Main",
        "instructions": "Comprueba el código de salida de una aserción fallida.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "",
          "stderr": "Exception in thread \"main\" java.lang.AssertionError: stock negativo\n\tat Main.main(Main.java:4)\n",
          "status": 1
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "mode": "assert",
        "textOutput": "",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/casos-limite",
    "remember": "Incluye estados vacíos, valores en el límite y al menos un valor fuera del intervalo.",
    "related": [
      "lenguajes/java/pruebas/parametrizadas",
      "lenguajes/java/condicionales/ejercicio-clasificacion"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html",
    "examples": [
      {
        "id": "java/pruebas/casos-limite/ejemplo",
        "title": "Ejercita el mínimo y el máximo de un rango de capacidad",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        for (int cajas : new int[]{-1, 0, 5, 6}) {\n            boolean admite = cajas >= 0 && cajas <= 5;\n            System.out.println(cajas + \" \" + admite);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Ejercita el mínimo y el máximo de un rango de capacidad.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "-1 false\n0 true\n5 true\n6 false\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "-1 false\n0 true\n5 true\n6 false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/junit",
    "remember": "Coloca las pruebas en src/test/java y JUnit en el alcance test del POM. La lógica de producción puede usar solo Java SE.",
    "note": "mvn -B test debe ejecutar dos pruebas. El segundo comando ejecuta la aplicación para mostrar un caso de la misma función.",
    "related": [
      "lenguajes/java/pruebas/parametrizadas",
      "lenguajes/java/pruebas/tdd"
    ],
    "reference": "https://docs.junit.org/5.12.2/user-guide/#writing-tests",
    "examples": [
      {
        "id": "java/pruebas/junit/jupiter-cajas",
        "title": "Prueba el cálculo normal y el rechazo de entradas negativas",
        "language": "java",
        "code": "package demo.app;\n\npublic class Main {\n    static int unidades(int cajas) {\n        if (cajas < 0) {\n            throw new IllegalArgumentException(\"cantidad negativa\");\n        }\n        return Math.multiplyExact(cajas, 6);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(unidades(2));\n    }\n}",
        "filename": "src/main/java/demo/app/Main.java",
        "commands": "mvn -B test\njava -cp target/classes demo.app.Main",
        "instructions": "Prueba el cálculo normal y el rechazo de entradas negativas.",
        "requirements": "JDK 21 y Maven 3.9 o posterior. Maven descarga JUnit y los plugins fijados.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "pom.xml",
            "language": "text",
            "code": "<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n    <groupId>org.alldoc</groupId>\n    <artifactId>java-prueba-cajas</artifactId>\n    <version>1.0.0</version>\n    <properties>\n        <maven.compiler.release>21</maven.compiler.release>\n        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>\n    </properties>\n    <dependencies>\n        <dependency>\n            <groupId>org.junit.jupiter</groupId>\n            <artifactId>junit-jupiter</artifactId>\n            <version>5.12.2</version>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.apache.maven.plugins</groupId>\n                <artifactId>maven-resources-plugin</artifactId>\n                <version>3.3.1</version>\n            </plugin>\n            <plugin>\n                <groupId>org.apache.maven.plugins</groupId>\n                <artifactId>maven-compiler-plugin</artifactId>\n                <version>3.14.1</version>\n            </plugin>\n            <plugin>\n                <groupId>org.apache.maven.plugins</groupId>\n                <artifactId>maven-surefire-plugin</artifactId>\n                <version>3.5.6</version>\n            </plugin>\n        </plugins>\n    </build>\n</project>"
          },
          {
            "path": "src/test/java/demo/app/CajasTest.java",
            "language": "java",
            "code": "package demo.app;\n\nimport org.junit.jupiter.api.Test;\n\nimport static org.junit.jupiter.api.Assertions.assertEquals;\nimport static org.junit.jupiter.api.Assertions.assertThrows;\n\nclass CajasTest {\n    @Test\n    void cuentaLasUnidadesDeDosCajas() {\n        assertEquals(12, Main.unidades(2));\n    }\n\n    @Test\n    void rechazaCajasNegativas() {\n        assertThrows(IllegalArgumentException.class, () -> Main.unidades(-1));\n    }\n}"
          }
        ],
        "archive": "proyectos/pruebas/junit/jupiter-cajas.zip",
        "mainClass": "demo.app.Main",
        "minJava": 21,
        "referenceJava": 21,
        "dependencies": [
          "org.junit.jupiter:junit-jupiter:5.12.2"
        ],
        "mode": "maven",
        "testCount": 2,
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/parametrizadas",
    "remember": "Incluye una fila por escenario. El nombre de cada invocación ayuda a localizar un fallo sin recorrer todos los valores manualmente.",
    "note": "mvn -B test debe mostrar tres invocaciones correctas. El código probado está en src/main/java y el CSV de la anotación pertenece a las pruebas.",
    "related": [
      "lenguajes/java/pruebas/junit",
      "lenguajes/java/pruebas/casos-limite"
    ],
    "reference": "https://docs.junit.org/5.12.2/user-guide/#writing-tests-parameterized-tests",
    "examples": [
      {
        "id": "java/pruebas/parametrizadas/jupiter-parametrizado",
        "title": "Ejecuta el mismo contrato con tres entradas, incluido cero",
        "language": "java",
        "code": "package demo.app;\n\npublic class Main {\n    static int unidades(int cajas) {\n        if (cajas < 0) {\n            throw new IllegalArgumentException(\"cantidad negativa\");\n        }\n        return Math.multiplyExact(cajas, 6);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(unidades(3));\n    }\n}",
        "filename": "src/main/java/demo/app/Main.java",
        "commands": "mvn -B test\njava -cp target/classes demo.app.Main",
        "instructions": "Ejecuta el mismo contrato con tres entradas, incluido cero.",
        "requirements": "JDK 21 y Maven 3.9 o posterior. Maven descarga JUnit y los plugins fijados.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "18\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "pom.xml",
            "language": "text",
            "code": "<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n    <groupId>org.alldoc</groupId>\n    <artifactId>java-prueba-cajas</artifactId>\n    <version>1.0.0</version>\n    <properties>\n        <maven.compiler.release>21</maven.compiler.release>\n        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>\n    </properties>\n    <dependencies>\n        <dependency>\n            <groupId>org.junit.jupiter</groupId>\n            <artifactId>junit-jupiter</artifactId>\n            <version>5.12.2</version>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.apache.maven.plugins</groupId>\n                <artifactId>maven-resources-plugin</artifactId>\n                <version>3.3.1</version>\n            </plugin>\n            <plugin>\n                <groupId>org.apache.maven.plugins</groupId>\n                <artifactId>maven-compiler-plugin</artifactId>\n                <version>3.14.1</version>\n            </plugin>\n            <plugin>\n                <groupId>org.apache.maven.plugins</groupId>\n                <artifactId>maven-surefire-plugin</artifactId>\n                <version>3.5.6</version>\n            </plugin>\n        </plugins>\n    </build>\n</project>"
          },
          {
            "path": "src/test/java/demo/app/CajasTest.java",
            "language": "java",
            "code": "package demo.app;\n\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.CsvSource;\n\nimport static org.junit.jupiter.api.Assertions.assertEquals;\n\nclass CajasTest {\n    @ParameterizedTest\n    @CsvSource({\"0,0\", \"1,6\", \"3,18\"})\n    void convierteCajasEnUnidades(int cajas, int total) {\n        assertEquals(total, Main.unidades(cajas));\n    }\n}"
          }
        ],
        "archive": "proyectos/pruebas/parametrizadas/jupiter-parametrizado.zip",
        "mainClass": "demo.app.Main",
        "minJava": 21,
        "referenceJava": 21,
        "dependencies": [
          "org.junit.jupiter:junit-jupiter:5.12.2"
        ],
        "mode": "maven",
        "testCount": 3,
        "textOutput": "18\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/debugging",
    "remember": "Coloca el breakpoint antes de que cambie el valor que buscas. Usa un caso pequeño que reproduzca el problema.",
    "note": "Para una sesión local, recompila el ejemplo con -g y abre jdb Main. Usa stop in Main.total, después run y next. Ya ejecutada la asignación, locals muestra subtotal con valor 12.",
    "related": [
      "lenguajes/java/pruebas/tipos-error",
      "lenguajes/java/pruebas/casos-limite"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html",
    "examples": [
      {
        "id": "java/pruebas/debugging/ejemplo",
        "title": "Identifica un punto en el que inspeccionar el subtotal",
        "language": "java",
        "code": "public class Main {\n    static int total(int cajas, int precio) {\n        int subtotal = cajas * precio;\n        int envio = 2;\n        return subtotal + envio;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(total(2, 6));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Identifica un punto en el que inspeccionar el subtotal.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/pruebas/tdd",
    "remember": "Confirma que el fallo inicial proviene del comportamiento. Conserva en verde los casos previamente resueltos durante el refactor.",
    "note": "Para observar el rojo, cambia temporalmente la comparación de pedido > stock a pedido >= stock. La misma prueba pasa al restaurar el límite correcto.",
    "related": [
      "lenguajes/java/pruebas/casos-limite",
      "lenguajes/java/pruebas/junit"
    ],
    "reference": "https://docs.junit.org/5.12.2/user-guide/#writing-tests-assertions",
    "examples": [
      {
        "id": "java/pruebas/tdd/ejemplo",
        "title": "Conserva cero como resultado válido al agotar las existencias",
        "language": "java",
        "code": "public class Main {\n    static int retirar(int stock, int pedido) {\n        if (pedido < 0 || pedido > stock) {\n            throw new IllegalArgumentException(\"pedido inválido\");\n        }\n        return stock - pedido;\n    }\n\n    public static void main(String[] args) {\n        int quedan = retirar(3, 3);\n        if (quedan != 0) {\n            throw new AssertionError(\"debe otorgar todo el stock disponible\");\n        }\n        System.out.println(quedan);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Conserva cero como resultado válido al agotar las existencias.",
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
  }
];
