// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/archivos/definicion",
    "remember": "Define si el dato es texto o binario. Para texto indica la codificación y cierra los flujos que abras.",
    "related": [
      "lenguajes/java/archivos/path-files",
      "lenguajes/java/archivos/leer-texto"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/definicion/ejemplo",
        "title": "Crea un archivo de texto y comprueba su tamaño",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.Paths;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path ruta = Paths.get(\"estado.txt\");\n        Files.write(ruta, \"listo\\n\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(Files.size(ruta));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea un archivo de texto y comprueba su tamaño.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "expectedFiles": {
          "estado.txt": "listo\n"
        },
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/path-files",
    "remember": "Resuelve los nombres relativos desde un directorio conocido. La creación de Path por sí sola no crea ni abre un archivo.",
    "related": [
      "lenguajes/java/archivos/leer-texto",
      "lenguajes/java/archivos/directorios"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Path.html",
    "examples": [
      {
        "id": "java/archivos/path-files/ejemplo",
        "title": "Compone una ruta relativa y localiza el archivo descargado",
        "language": "java",
        "code": "import java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.Paths;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path carpeta = Paths.get(\"datos\");\n        Path entrada = carpeta.resolve(\"productos.csv\");\n        System.out.println(entrada.getFileName());\n        System.out.println(Files.isRegularFile(entrada));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Compone una ruta relativa y localiza el archivo descargado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "productos.csv\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "inputFiles": [
          "datos/productos.csv"
        ],
        "textOutput": "productos.csv\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/leer-texto",
    "remember": "Indica UTF-8 cuando esa sea la codificación del archivo. Usa la copia descargable para verificar acentos y saltos de línea.",
    "related": [
      "lenguajes/java/archivos/buffered",
      "lenguajes/java/archivos/caracteres"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/leer-texto/ejemplo",
        "title": "Lee un texto UTF-8 con dos etiquetas",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path ruta = Path.of(\"datos\", \"etiquetas.txt\");\n        String texto = Files.readString(ruta, StandardCharsets.UTF_8);\n        System.out.print(texto);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee un texto UTF-8 con dos etiquetas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 11.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lápices\nCafé\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 11,
        "referenceJava": 21,
        "dependencies": [],
        "inputFiles": [
          "datos/etiquetas.txt"
        ],
        "textOutput": "Lápices\nCafé\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/escribir-texto",
    "remember": "Elige las opciones de apertura antes de escribir. La escritura por defecto crea el archivo o reemplaza su contenido.",
    "related": [
      "lenguajes/java/archivos/leer-texto",
      "lenguajes/java/archivos/buffered"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/escribir-texto/ejemplo",
        "title": "Crea un registro y agrega una línea con caracteres UTF-8",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.StandardOpenOption;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path registro = Path.of(\"registro.txt\");\n        Files.writeString(registro, \"Inicio\\n\", StandardCharsets.UTF_8);\n        Files.writeString(registro, \"Llegó café\\n\", StandardCharsets.UTF_8, StandardOpenOption.APPEND);\n        System.out.print(Files.readString(registro, StandardCharsets.UTF_8));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea un registro y agrega una línea con caracteres UTF-8.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 11.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inicio\nLlegó café\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 11,
        "referenceJava": 21,
        "dependencies": [],
        "expectedFiles": {
          "registro.txt": "Inicio\nLlegó café\n"
        },
        "textOutput": "Inicio\nLlegó café\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/buffered",
    "remember": "Declara ambos flujos en try-with-resources. Define el salto de línea explícito si tu formato debe usar LF.",
    "related": [
      "lenguajes/java/archivos/caracteres",
      "lenguajes/java/excepciones/try-with-resources"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/buffered/ejemplo",
        "title": "Prefija las líneas de un archivo UTF-8 y escribe una copia nueva",
        "language": "java",
        "code": "import java.io.BufferedReader;\nimport java.io.BufferedWriter;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.Paths;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path origen = Paths.get(\"datos\", \"etiquetas.txt\");\n        Path destino = Paths.get(\"etiquetas-numeradas.txt\");\n        int numero = 0;\n        try (BufferedReader lector = Files.newBufferedReader(origen, StandardCharsets.UTF_8);\n             BufferedWriter escritor = Files.newBufferedWriter(destino, StandardCharsets.UTF_8)) {\n            for (String linea; (linea = lector.readLine()) != null;) {\n                escritor.write(++numero + \". \" + linea);\n                escritor.write('\\n');\n            }\n        }\n        System.out.println(numero);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Prefija las líneas de un archivo UTF-8 y escribe una copia nueva.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "inputFiles": [
          "datos/etiquetas.txt"
        ],
        "expectedFiles": {
          "etiquetas-numeradas.txt": "1. Lápices\n2. Café\n"
        },
        "textOutput": "2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/bytes",
    "remember": "Conserva bytes sin decodificarlos cuando copies un archivo binario. Atiende la longitud real devuelta por read.",
    "related": [
      "lenguajes/java/archivos/caracteres",
      "lenguajes/java/archivos/buffered"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/InputStream.html",
    "examples": [
      {
        "id": "java/archivos/bytes/ejemplo",
        "title": "Copia una muestra binaria y comprueba sus bytes",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.io.InputStream;\nimport java.io.OutputStream;\nimport java.nio.file.Files;\nimport java.nio.file.Paths;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        byte[] buffer = new byte[4];\n        int copiados = 0;\n        try (InputStream fuente = Files.newInputStream(Paths.get(\"datos\", \"muestra.bin\"));\n             OutputStream destino = Files.newOutputStream(Paths.get(\"copia.bin\"))) {\n            for (int n; (n = fuente.read(buffer)) != -1;) {\n                destino.write(buffer, 0, n);\n                copiados += n;\n            }\n        }\n        System.out.println(copiados);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Copia una muestra binaria y comprueba sus bytes.",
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
        "inputFiles": [
          "datos/muestra.bin"
        ],
        "expectedFiles": {
          "copia.bin": [
            0,
            65,
            128,
            255
          ]
        },
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/caracteres",
    "remember": "Indica la misma codificación al convertir en ambas direcciones si necesitas recuperar el texto original.",
    "related": [
      "lenguajes/java/archivos/bytes",
      "lenguajes/java/archivos/leer-texto"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/InputStreamReader.html",
    "examples": [
      {
        "id": "java/archivos/caracteres/ejemplo",
        "title": "Convierte caracteres a UTF-8 y recupera el primer carácter",
        "language": "java",
        "code": "import java.io.ByteArrayInputStream;\nimport java.io.ByteArrayOutputStream;\nimport java.io.IOException;\nimport java.io.InputStreamReader;\nimport java.io.OutputStreamWriter;\nimport java.io.Reader;\nimport java.io.Writer;\nimport java.nio.charset.StandardCharsets;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (Writer escritor = new OutputStreamWriter(bytes, StandardCharsets.UTF_8)) {\n            escritor.write(\"Ñ\");\n        }\n        try (Reader lector = new InputStreamReader(\n            new ByteArrayInputStream(bytes.toByteArray()), StandardCharsets.UTF_8)) {\n            System.out.println(bytes.size());\n            System.out.println((char) lector.read());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Convierte caracteres a UTF-8 y recupera el primer carácter.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\nÑ\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "2\nÑ\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/directorios",
    "remember": "Limpia los archivos temporales que produzcas. Elimina el contenido antes de eliminar su directorio.",
    "related": [
      "lenguajes/java/archivos/path-files",
      "lenguajes/java/excepciones/finally"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/directorios/ejemplo",
        "title": "Crea un directorio temporal local y elimina su contenido",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.Paths;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path carpeta = Files.createTempDirectory(Paths.get(\".\"), \"inventario-\");\n        Path registro = carpeta.resolve(\"reporte.txt\");\n        try {\n            Files.write(registro, new byte[]{7});\n            System.out.println(Files.exists(registro));\n        } finally {\n            Files.deleteIfExists(registro);\n            Files.deleteIfExists(carpeta);\n        }\n        System.out.println(Files.exists(carpeta));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea un directorio temporal local y elimina su contenido.",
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
    "id": "lenguajes/java/archivos/files-lines",
    "remember": "Usa try-with-resources alrededor del stream, aunque la operación terminal sea corta.",
    "related": [
      "lenguajes/java/excepciones/try-with-resources",
      "lenguajes/java/streams/lazy-evaluation"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/files-lines/ejemplo",
        "title": "Cuenta las líneas y observa el cierre del stream",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Paths;\nimport java.util.stream.Stream;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        try (Stream<String> lineas = Files.lines(\n            Paths.get(\"datos\", \"etiquetas.txt\"), StandardCharsets.UTF_8)\n            .onClose(() -> System.out.println(\"cerrado\"))) {\n            System.out.println(lineas.count());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cuenta las líneas y observa el cierre del stream.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\ncerrado\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "inputFiles": [
          "datos/etiquetas.txt"
        ],
        "textOutput": "2\ncerrado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/csv",
    "remember": "Conserva los campos vacíos con split(\",\", -1). Para comillas, comas dentro de campos y saltos de línea internos, utiliza un parser de CSV.",
    "note": "Los CSV son copias de la semilla. El programa rechaza fechas desordenadas, claves repetidas y cantidades no válidas. Solo imprime los totales cuando ha validado toda la entrada.",
    "related": [
      "lenguajes/java/streams/pipeline",
      "lenguajes/java/apis/fecha-hora"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html",
    "examples": [
      {
        "id": "java/archivos/csv/ejemplo",
        "title": "Calcula el valor antes y después de los movimientos de inventario",
        "language": "java",
        "code": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.time.LocalDate;\nimport java.util.HashSet;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n    static String[] campos(String linea) {\n        String[] campos = linea.split(\",\", -1);\n        if (campos.length != 4 || linea.indexOf('\"') >= 0) {\n            throw new IllegalArgumentException(\"fila inválida\");\n        }\n        return campos;\n    }\n\n    static long valor(Map<String, Integer> precios, Map<String, Integer> stock) {\n        long total = 0;\n        for (Map.Entry<String, Integer> producto : precios.entrySet()) {\n            total += (long) producto.getValue() * stock.get(producto.getKey());\n        }\n        return total;\n    }\n\n    public static void main(String[] args) throws IOException {\n        Map<String, Integer> precios = new LinkedHashMap<>();\n        Map<String, Integer> stock = new LinkedHashMap<>();\n        List<String> productos = Files.readAllLines(Path.of(\"datos\", \"productos.csv\"), StandardCharsets.UTF_8);\n        List<String> movimientos = Files.readAllLines(Path.of(\"datos\", \"movimientos.csv\"), StandardCharsets.UTF_8);\n        if (productos.isEmpty() || !productos.get(0).equals(\"id,categoria,precioCentavos,stock\")\n            || movimientos.isEmpty() || !movimientos.get(0).equals(\"id,productoId,delta,fecha\")) {\n            throw new IllegalArgumentException(\"encabezados inválidos\");\n        }\n\n        for (String linea : productos.subList(1, productos.size())) {\n            String[] campos = campos(linea);\n            int precio = Integer.parseInt(campos[2]);\n            int cantidad = Integer.parseInt(campos[3]);\n            if (!campos[0].matches(\"P[0-9]+\") || campos[1].isBlank()\n                || precio < 0 || cantidad < 0 || precios.containsKey(campos[0])) {\n                throw new IllegalArgumentException(\"producto inválido\");\n            }\n            precios.put(campos[0], precio);\n            stock.put(campos[0], cantidad);\n        }\n\n        long inicial = valor(precios, stock);\n        LocalDate anterior = LocalDate.MIN;\n        Set<String> ids = new HashSet<>();\n        for (String linea : movimientos.subList(1, movimientos.size())) {\n            String[] campos = campos(linea);\n            int delta = Integer.parseInt(campos[2]);\n            LocalDate fecha = LocalDate.parse(campos[3]);\n            Integer disponibles = stock.get(campos[1]);\n            if (!campos[0].matches(\"M[0-9]+\") || !ids.add(campos[0])\n                || disponibles == null || delta == 0 || fecha.isBefore(anterior)) {\n                throw new IllegalArgumentException(\"movimiento inválido\");\n            }\n            int nuevo = Math.addExact(disponibles, delta);\n            if (nuevo < 0) {\n                throw new IllegalArgumentException(\"stock insuficiente\");\n            }\n            stock.put(campos[1], nuevo);\n            anterior = fecha;\n        }\n        System.out.println(inicial);\n        System.out.println(valor(precios, stock));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula el valor antes y después de los movimientos de inventario.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 11.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14000\n10750\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 11,
        "referenceJava": 21,
        "dependencies": [],
        "inputFiles": [
          "datos/productos.csv",
          "datos/movimientos.csv"
        ],
        "textOutput": "14000\n10750\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/archivos/serializacion",
    "remember": "Deserializa solo datos de origen confiable. Para intercambiar datos entre aplicaciones, prefiere un formato con esquema y valida su contenido.",
    "note": "El ejemplo solo lee su propia salida. El filtro acota el grafo que necesita este caso y complementa la comprobación del origen.",
    "related": [
      "lenguajes/java/archivos/bytes",
      "lenguajes/java/clases-objetos/inmutabilidad"
    ],
    "reference": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/ObjectInputFilter.html",
    "examples": [
      {
        "id": "java/archivos/serializacion/ejemplo",
        "title": "Reconstruye un valor propio desde bytes producidos en memoria",
        "language": "java",
        "code": "import java.io.ByteArrayInputStream;\nimport java.io.ByteArrayOutputStream;\nimport java.io.IOException;\nimport java.io.ObjectInputFilter;\nimport java.io.ObjectInputStream;\nimport java.io.ObjectOutputStream;\nimport java.io.Serializable;\n\npublic class Main {\n    static final class Lote implements Serializable {\n        private static final long serialVersionUID = 1L;\n        final int unidades;\n\n        Lote(int unidades) {\n            this.unidades = unidades;\n        }\n    }\n\n    public static void main(String[] args) throws IOException, ClassNotFoundException {\n        ByteArrayOutputStream datos = new ByteArrayOutputStream();\n        try (ObjectOutputStream salida = new ObjectOutputStream(datos)) {\n            salida.writeObject(new Lote(7));\n        }\n        try (ObjectInputStream entrada = new ObjectInputStream(new ByteArrayInputStream(datos.toByteArray()))) {\n            entrada.setObjectInputFilter(info -> {\n                if (info.depth() > 2 || info.references() > 4) {\n                    return ObjectInputFilter.Status.REJECTED;\n                }\n                Class<?> tipo = info.serialClass();\n                if (tipo == null) {\n                    return ObjectInputFilter.Status.UNDECIDED;\n                }\n                return tipo == Lote.class ? ObjectInputFilter.Status.ALLOWED : ObjectInputFilter.Status.REJECTED;\n            });\n            Lote recuperado = (Lote) entrada.readObject();\n            System.out.println(recuperado.unidades);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Reconstruye un valor propio desde bytes producidos en memoria.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
