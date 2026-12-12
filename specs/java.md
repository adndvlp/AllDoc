# Java

## Introducción y entorno
**Clave** `introduccion`

### Definición
**Clave** `definicion`
**Definición** Java es un lenguaje de propósito general con tipos estáticos. El JDK permite compilar el código y la máquina virtual ejecuta el bytecode resultante.
**Búsqueda** Java, introducción, JDK, empezar Java, hello world, primer programa
**Para recordar** Para tus primeros programas, guarda el código como Main.java y usa un JDK.
**Ver también** `introduccion/main`, `introduccion/java-jvm-jdk-jre`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Muestra un saludo con un programa completo
**Clave** `ejemplo`
**Objetivo** Muestra un saludo con un programa completo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola, Java");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Hola, Java\n","stderr":"","status":0}

### Java, JVM, JDK y JRE
**Clave** `java-jvm-jdk-jre`
**Definición** La JVM ejecuta bytecode. Un JRE reúne la máquina virtual y bibliotecas de ejecución. Un JDK incluye esas capacidades más herramientas de desarrollo como javac.
**Búsqueda** JVM, JDK, JRE, java runtime, máquina virtual, kit de desarrollo
**Para recordar** Instala un JDK si vas a compilar. La distribución de un entorno de ejecución separado depende del proveedor.
**Ver también** `introduccion/instalacion`, `introduccion/bytecode`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.compiler/javax/tools/ToolProvider.html

#### Identifica las API de compilación y ejecución en un JDK
**Clave** `ejemplo`
**Objetivo** Identifica las API de compilación y ejecución en un JDK.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import javax.tools.ToolProvider;

public class Main {
    public static void main(String[] args) {
        System.out.println(ToolProvider.getSystemJavaCompiler() != null);
        System.out.println(Runtime.getRuntime() != null);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\ntrue\n","stderr":"","status":0}

### Instalar y verificar JDK
**Clave** `instalacion`
**Definición** El JDK instala java para iniciar la aplicación y javac para compilarla. La terminal los localiza mediante PATH.
**Búsqueda** instalar JDK, descargar Java, JAVA_HOME, PATH, java --version, javac --version
**Para recordar** Ejecuta `java --version` y `javac --version` en la misma terminal. Para seguir este curso, elige una instalación de JDK 21.
**Nota** Si tienes varias instalaciones, pon el directorio bin del JDK elegido al inicio de PATH. JAVA_HOME es la ruta al JDK que consultan algunas herramientas. Configura ambos para que correspondan al mismo JDK.
**Ver también** `introduccion/versiones`, `introduccion/java-jvm-jdk-jre`
**Referencia** https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html

#### Comprueba que la VM satisface la versión de referencia
**Clave** `ejemplo`
**Objetivo** Comprueba que la VM satisface la versión de referencia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 10.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 10
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Runtime.version().feature() >= 21);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n","stderr":"","status":0}

### Hola mundo y main
**Clave** `main`
**Definición** En el punto de entrada clásico, `public static void main(String[] args)` recibe los argumentos y comienza la ejecución.
**Búsqueda** hola mundo, main, public static void main, punto de entrada, hello world
**Para recordar** El lanzador invoca main sin crear una instancia. Los argumentos llegan como un array de cadenas.
**Ver también** `consola/argumentos`, `metodos/static`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Separa el punto de entrada del mensaje
**Clave** `ejemplo`
**Objetivo** Separa el punto de entrada del mensaje.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static String saludo() {
        return "Hola desde main";
    }

    public static void main(String[] args) {
        System.out.println(saludo());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Hola desde main\n","stderr":"","status":0}

### Compilar con javac y ejecutar con java
**Clave** `compilar-ejecutar`
**Definición** javac transforma una unidad fuente en archivos de clase. java recibe el nombre de la clase que contiene el punto de entrada.
**Búsqueda** javac, compilar Java, java Main, ejecutar clase, classpath
**Para recordar** En una carpeta de trabajo nueva, compila Main.java. Después ejecuta `java Main` desde esa carpeta.
**Nota** Para indicar explícitamente que las clases están en la carpeta actual puedes ejecutar `java -cp . Main`.
**Ver también** `introduccion/bytecode`, `introduccion/archivo-fuente`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html

#### Compila Main.java y ejecuta la clase compilada
**Clave** `ejemplo`
**Objetivo** Compila Main.java y ejecuta la clase compilada.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(12, 8));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Bytecode y archivos .class
**Clave** `bytecode`
**Definición** Un archivo .class contiene bytecode y metadatos de una clase en el formato que lee la JVM.
**Búsqueda** bytecode, archivo .class, javap, desensamblar Java, JVM
**Para recordar** Inspecciona el bytecode del ejemplo con `javap -c Main` después de compilar. Busca la instrucción que invoca println.
**Ver también** `introduccion/compilar-ejecutar`, `introduccion/java-jvm-jdk-jre`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html

#### Genera una clase y produce un resultado desde la JVM
**Clave** `ejemplo`
**Objetivo** Genera una clase y produce un resultado desde la JVM.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(4 * args.length + 6);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\n","stderr":"","status":0}

### Ejecutar archivo fuente
**Clave** `archivo-fuente`
**Definición** Desde Java 11, `java Main.java` permite iniciar un programa desde su archivo fuente. El lanzador lo compila en memoria antes de ejecutarlo.
**Búsqueda** java Main.java, archivo fuente, source-file mode, JEP 330, ejecutar sin archivo class
**Para recordar** En una carpeta con Main.java, prueba `java Main.java` e identifica la misma salida de la receta.
**Ver también** `introduccion/compilar-ejecutar`, `introduccion/versiones`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Obtén la misma salida a partir del archivo fuente
**Clave** `ejemplo`
**Objetivo** Obtén la misma salida a partir del archivo fuente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Modo fuente");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Modo fuente\n","stderr":"","status":0}

### JShell
**Clave** `jshell`
**Definición** JShell es la consola interactiva del JDK para evaluar expresiones y probar pequeños fragmentos a partir de Java 9.
**Búsqueda** JShell, REPL, consola interactiva Java, jshell /exit
**Para recordar** En la terminal ejecuta `jshell`, escribe `int cajas = 4;` y luego `cajas * 6`. Observa el valor 24 y sal con `/exit`.
**Nota** JShell conserva las declaraciones entre entradas de una sesión. La receta muestra el mismo cálculo como programa compilable.
**Ver también** `introduccion/archivo-fuente`, `operadores/aritmeticos`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/jshell.html

#### Reproduce el cálculo en un archivo Java
**Clave** `ejemplo`
**Objetivo** Reproduce el cálculo en un archivo Java.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 9.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 9
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int cajas = 4;
        System.out.println(cajas * 6);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

### IDE y documentación de API
**Clave** `ide-api`
**Definición** El IDE ayuda a editar, compilar y depurar. La documentación de la API describe los tipos, métodos, argumentos y resultados disponibles en la biblioteca.
**Búsqueda** IDE Java, IntelliJ, VS Code, Eclipse, Java API, Javadoc
**Para recordar** Antes de usar un método sugerido por el IDE, abre su documentación y verifica qué devuelve y qué versión requiere.
**Nota** Math.floorDiv redondea hacia abajo. La división entera con / trunca hacia cero.
**Ver también** `operadores/aritmeticos`, `sintaxis/comentarios`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html#floorDiv(int,int)

#### Usa Math.floorDiv para un cociente redondeado hacia abajo
**Clave** `ejemplo`
**Objetivo** Usa Math.floorDiv para un cociente redondeado hacia abajo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.floorDiv(-7, 3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-3\n","stderr":"","status":0}

### Versiones y --release
**Clave** `versiones`
**Definición** `javac --release N` aplica las reglas del lenguaje, el formato de clase y la API pública de la versión Java N que admite ese compilador.
**Búsqueda** javac --release, versión mínima de Java, Java 8, Java 21, compatibilidad, target
**Para recordar** Elige el destino que requiere tu entorno. Prueba también en el runtime de destino cuando quieras confirmar compatibilidad de ejecución.
**Nota** Con un JDK compatible, sustituye `--release 21` por `--release 8` para este ejemplo. El formato .class depende del destino aunque el compilador instalado sea más reciente.
**Ver también** `introduccion/instalacion`, `cadenas/split-join`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html

#### Compila el mismo código con una API disponible desde Java 8
**Clave** `ejemplo`
**Objetivo** Compila el mismo código con una API disponible desde Java 8.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(String.join("-", "a", "b"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"a-b\n","stderr":"","status":0}

## Sintaxis
**Clave** `sintaxis`

### Definición
**Clave** `definicion`
**Definición** La sintaxis define cómo se escriben declaraciones, expresiones y sentencias que el compilador puede interpretar.
**Búsqueda** sintaxis Java, declaración, sentencia, expresión, bloque Java
**Para recordar** Distingue la expresión que calcula un valor, la declaración que le da nombre y la sentencia que lo usa.
**Ver también** `sintaxis/archivo-java`, `sintaxis/sentencias`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html

#### Declara un valor y muéstralo desde un bloque
**Clave** `ejemplo`
**Objetivo** Declara un valor y muéstralo desde un bloque.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int paquetes = 3 + 2;
        System.out.println(paquetes);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### Estructura de un archivo .java
**Clave** `archivo-java`
**Definición** Un archivo fuente puede tener declaración de paquete, imports y tipos de nivel superior. El nombre del archivo coincide con el tipo público que contiene.
**Búsqueda** archivo .java, public class, imports, unidad de compilación, nombre de archivo
**Para recordar** Guarda `public class Main` en Main.java. Escribe los imports antes de la declaración de clase.
**Ver también** `introduccion/main`, `sintaxis/convenciones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html#jls-7.3

#### Importa una clase y declara dos tipos en un archivo
**Clave** `ejemplo`
**Objetivo** Importa una clase y declara dos tipos en un archivo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        System.out.println(Arrays.toString(Lote.medidas()));
    }
}

class Lote {
    static int[] medidas() {
        return new int[]{2, 5};
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[2, 5]\n","stderr":"","status":0}

### Identificadores y palabras reservadas
**Clave** `identificadores`
**Definición** Los identificadores nombran entidades como variables y clases. Java distingue mayúsculas y minúsculas y reserva palabras que forman su gramática.
**Búsqueda** identificadores Java, keywords, palabras reservadas, nombres válidos, Unicode
**Para recordar** Elige nombres claros y evita palabras reservadas como class, int y return. Una letra Unicode puede formar parte de un identificador.
**Nota** La variable Total existe solo para mostrar la diferencia de mayúsculas. En código normal, usa nombres que se distingan por sus palabras.
**Ver también** `sintaxis/convenciones`, `tipos-variables/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.8

#### Usa nombres Unicode y observa que las mayúsculas distinguen nombres
**Clave** `ejemplo`
**Objetivo** Usa nombres Unicode y observa que las mayúsculas distinguen nombres.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int año = 21;
        int total = 5;
        int Total = 8;
        System.out.println(año + total + Total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"34\n","stderr":"","status":0}

### Comentarios y Javadoc
**Clave** `comentarios`
**Definición** Java tiene comentarios de línea y de bloque. Las herramientas de Javadoc procesan los comentarios de documentación que acompañan a declaraciones.
**Búsqueda** comentarios Java, //, /* */, /** */, Javadoc, @param, @return
**Para recordar** Documenta lo que promete el método. Usa `@param` y `@return` cuando aporten contexto.
**Nota** Genera la documentación del ejemplo con `javadoc -d docs Main.java`.
**Ver también** `introduccion/ide-api`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html

#### Documenta un cálculo y ejecútalo
**Clave** `ejemplo`
**Objetivo** Documenta un cálculo y ejecútalo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    /**
     * Calcula el número de unidades de un pedido.
     * @param cajas número de cajas
     * @return unidades en cajas de seis
     */
    public static int unidades(int cajas) {
        return cajas * 6;
    }

    public static void main(String[] args) {
        System.out.println(unidades(4)); // Cuatro cajas
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

### Sentencias, bloques y separadores
**Clave** `sentencias`
**Definición** Una sentencia describe un paso. Un bloque delimitado por llaves agrupa declaraciones y sentencias y define un ámbito.
**Búsqueda** sentencia Java, bloque, llaves, separadores, punto y coma
**Para recordar** Termina declaraciones locales y asignaciones con punto y coma. Las llaves marcan el final de un bloque.
**Ver también** `tipos-variables/ambito`, `operadores/asignacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.2

#### Usa una variable temporal dentro de un bloque
**Clave** `ejemplo`
**Objetivo** Usa una variable temporal dentro de un bloque.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 1;
        {
            int adicional = 4;
            total += adicional;
        }
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### Convenciones de nombres
**Clave** `convenciones`
**Definición** Los nombres de clases suelen usar UpperCamelCase. Variables y métodos usan lowerCamelCase y las constantes habituales se escriben en mayúsculas con guiones bajos.
**Búsqueda** convenciones Java, camelCase, UpperCamelCase, nombres constantes
**Para recordar** Usa nombres que expliquen su función, como `calcularTotal` o `UNIDADES_POR_CAJA`.
**Ver también** `tipos-variables/final`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.1

#### Distingue por el nombre una constante, un método y una variable
**Clave** `ejemplo`
**Objetivo** Distingue por el nombre una constante, un método y una variable.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static final int UNIDADES_POR_CAJA = 6;

    static int calcularTotal(int cajas) {
        return cajas * UNIDADES_POR_CAJA;
    }

    public static void main(String[] args) {
        int totalUnidades = calcularTotal(4);
        System.out.println(totalUnidades);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n","stderr":"","status":0}

## Tipos y variables
**Clave** `tipos-variables`

### Definición
**Clave** `definicion`
**Definición** El tipo de una variable determina qué valores puede guardar y qué operaciones admite el compilador.
**Búsqueda** tipos y variables Java, tipado estático, tipos de datos, variable primitiva, referencia
**Para recordar** Un primitivo guarda un valor. Una variable de referencia guarda una referencia a un objeto o null.
**Ver también** `tipos-variables/primitivos`, `tipos-variables/referencias-null`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Declara un número y una referencia a texto
**Clave** `ejemplo`
**Objetivo** Declara un número y una referencia a texto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int cantidad = 4;
        String producto = "lápices";
        System.out.println(cantidad + " " + producto);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4 lápices\n","stderr":"","status":0}

### Tipos primitivos
**Clave** `primitivos`
**Definición** Los ocho tipos primitivos son byte, short, int, long, float, double, char y boolean. Los enteros con signo tienen rangos fijos.
**Búsqueda** primitivos Java, byte, short, int, long, float, double, char, boolean
**Para recordar** Usa int para enteros habituales y long si el rango lo exige. El tipo del cálculo importa antes de guardar el resultado.
**Ver también** `tipos-variables/literales`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Multiplica con long y observa el rango de byte
**Clave** `ejemplo`
**Objetivo** Multiplica con long y observa el rango de byte.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        byte minimo = Byte.MIN_VALUE;
        long unidades = 50_000L * 50_000;
        double promedio = unidades / 4.0;
        System.out.println(minimo);
        System.out.println(unidades);
        System.out.println((long) promedio);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-128\n2500000000\n625000000\n","stderr":"","status":0}

### Literales numéricos
**Clave** `literales`
**Definición** Los literales representan valores escritos en el código. Java ofrece bases decimal, binaria, octal y hexadecimal para enteros.
**Búsqueda** literales Java, binario, hexadecimal, octal, sufijo L, sufijo F
**Para recordar** Usa 0b para binario, 0x para hexadecimal y L para long. Agrupa dígitos con _ dentro del literal.
**Nota** Un cero inicial marca un entero octal, salvo los prefijos de otras bases. Los literales decimales con punto son double de forma predeterminada.
**Ver también** `tipos-variables/primitivos`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10

#### Suma literales de distintas bases y formatos
**Clave** `ejemplo`
**Objetivo** Suma literales de distintas bases y formatos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int binario = 0b1010;
        int hexadecimal = 0x0F;
        int octal = 010;
        long presupuesto = 10_000_000_000L;
        float mitad = 0.5F;
        System.out.println(binario + hexadecimal + octal);
        System.out.println(presupuesto);
        System.out.println(mitad);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"33\n10000000000\n0.5\n","stderr":"","status":0}

### boolean y char
**Clave** `boolean-char`
**Definición** boolean tiene los valores true y false. char almacena una unidad de código UTF-16 entre 0 y 65535.
**Búsqueda** boolean Java, char Java, true false, Unicode, UTF-16, carácter
**Para recordar** Escribe un literal char con comillas simples. Si recorres texto Unicode, decide si necesitas unidades UTF-16 o puntos de código.
**Ver también** `cadenas/longitud-caracteres`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Evalúa una condición y obtiene el valor numérico de un char
**Clave** `ejemplo`
**Objetivo** Evalúa una condición y obtiene el valor numérico de un char.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        char letra = 'A';
        boolean mayuscula = Character.isUpperCase(letra);
        System.out.println(mayuscula);
        System.out.println((int) letra);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n65\n","stderr":"","status":0}

### Tipos de referencia y null
**Clave** `referencias-null`
**Definición** Una referencia puede apuntar a un objeto o contener null. Invocar un método de instancia mediante una referencia nula provoca NullPointerException.
**Búsqueda** referencias Java, null, NullPointerException, objeto, referencia nula
**Para recordar** Comprueba que una referencia tiene valor antes de usarla cuando la ausencia sea válida.
**Ver también** `operadores/igualdad`, `operadores/ternario`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Distingue un valor ausente de una cadena presente
**Clave** `ejemplo`
**Objetivo** Distingue un valor ausente de una cadena presente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String apodo = null;
        System.out.println(apodo == null ? "sin apodo" : apodo.length());
        apodo = "Ana";
        System.out.println(apodo.length());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"sin apodo\n3\n","stderr":"","status":0}

### Declaración, inicialización y asignación
**Clave** `declaracion`
**Definición** Declarar una variable le da nombre y tipo. Inicializarla le da su primer valor al declarar. Una asignación posterior guarda otro valor.
**Búsqueda** declaración Java, inicializar variable, asignación, int total
**Para recordar** Para leer una variable local, todos los caminos que lleven a la lectura deben asignarle un valor.
**Ver también** `tipos-variables/inicializacion`, `operadores/asignacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Asigna un valor después de declarar una variable local
**Clave** `ejemplo`
**Objetivo** Asigna un valor después de declarar una variable local.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int entregas;
        entregas = 4;
        System.out.println(entregas);
        entregas = 7;
        System.out.println(entregas);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n7\n","stderr":"","status":0}

### Ámbito y duración
**Clave** `ambito`
**Definición** El ámbito de una variable es la región donde se puede usar su nombre. Una variable local se crea al ejecutar su declaración.
**Búsqueda** ámbito Java, scope, duración, variable local, alcance, bloque
**Para recordar** Declara una variable en el bloque más pequeño que la necesita. Una variable declarada dentro de un bucle pertenece a esa iteración.
**Ver también** `sintaxis/sentencias`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.3

#### Crea un subtotal cada vez que se ejecuta el bloque del bucle
**Clave** `ejemplo`
**Objetivo** Crea un subtotal cada vez que se ejecuta el bloque del bucle.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 0;
        for (int cajas = 1; cajas <= 2; cajas++) {
            int subtotal = cajas * 3;
            total += subtotal;
            System.out.println(subtotal);
        }
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\n6\n9\n","stderr":"","status":0}

### final y constantes
**Clave** `final`
**Definición** Una variable final se asigna una sola vez. Si guarda una referencia, el objeto referenciado todavía puede admitir cambios.
**Búsqueda** final Java, static final, constantes, referencia final
**Para recordar** Usa static final para una constante de clase. Un array final conserva su referencia y sus elementos pueden cambiar.
**Ver también** `arrays/copia`, `sintaxis/convenciones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html

#### Modifica un elemento de un array cuya referencia es final
**Clave** `ejemplo`
**Objetivo** Modifica un elemento de un array cuya referencia es final.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        final int[] stock = {3, 8};
        stock[0] += 2;
        System.out.println(stock[0]);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

#### Observa el diagnóstico al reasignar una variable final
**Clave** `reasignacion-rechazada`
**Objetivo** Observa el diagnóstico al reasignar una variable final.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorFinal.java`
**Clase principal** `ErrorFinal`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorFinal {
    public static void main(String[] args) {
        final int cantidad;
        cantidad = 3;
        cantidad = 4;
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorFinal.java
```

**Resultado esperado** {"line":5,"fragment":"compiler.err.var.might.already.be.assigned: cantidad"}

### Inferencia local var
**Clave** `var`
**Definición** Desde Java 10, var permite al compilador inferir el tipo de una variable local a partir de su inicializador.
**Búsqueda** var Java, inferencia local, JEP 286, tipo inferido
**Para recordar** Incluye un inicializador con tipo inferible. La variable conserva el tipo inferido durante su ámbito.
**Ver también** `tipos-variables/declaracion`, `cadenas/string`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.4

#### Infiere los tipos de un int y de un String
**Clave** `ejemplo`
**Objetivo** Infiere los tipos de un int y de un String.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 10.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 10
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        var cajas = 6;
        var etiqueta = "A" + cajas;
        System.out.println(etiqueta.toLowerCase(Locale.ROOT));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"a6\n","stderr":"","status":0}

### Conversiones widening y narrowing
**Clave** `conversiones`
**Definición** Una conversión widening amplía el tipo sin exigir cast en casos como int a long. Una narrowing reduce el rango o cambia la representación y suele exigir cast.
**Búsqueda** widening, narrowing, cast Java, conversión implícita, conversión explícita, truncar
**Para recordar** Un cast de double a int trunca hacia cero en valores finitos dentro del rango. Algunas conversiones widening, como long a double, pueden perder precisión.
**Ver también** `operadores/aritmeticos`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html

#### Amplía un int y trunca un double negativo
**Clave** `ejemplo`
**Objetivo** Amplía un int y trunca un double negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int pedidos = 12;
        long total = pedidos;
        int truncado = (int) -3.9;
        System.out.println(total);
        System.out.println(truncado);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n-3\n","stderr":"","status":0}

#### Observa el diagnóstico al asignar String a int
**Clave** `texto-no-es-entero`
**Objetivo** Observa el diagnóstico al asignar String a int.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorTipo.java`
**Clase principal** `ErrorTipo`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorTipo {
    public static void main(String[] args) {
        int total = "3";
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorTipo.java
```

**Resultado esperado** {"line":3,"fragment":"compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.lang.String, int)"}

### Wrappers y autoboxing
**Clave** `wrappers`
**Definición** Las clases wrapper, como Integer y Double, representan valores primitivos como objetos. Boxing y unboxing convierten entre ambos tipos.
**Búsqueda** wrapper, Integer, autoboxing, unboxing, envoltorios Java
**Para recordar** Compara valores de envoltorios con equals cuando corresponda. Desempaquetar un valor null lanza NullPointerException.
**Ver también** `tipos-variables/referencias-null`, `operadores/igualdad`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5.1.7

#### Empaqueta un entero y recupéralo como primitivo
**Clave** `ejemplo`
**Objetivo** Empaqueta un entero y recupéralo como primitivo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        Integer pendiente = 42;
        int completados = pendiente;
        System.out.println(completados + 1);
        System.out.println(Integer.valueOf(42).equals(pendiente));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"43\ntrue\n","stderr":"","status":0}

### Valores por defecto y asignación definida
**Clave** `inicializacion`
**Definición** Los campos y los elementos de arrays reciben un valor por defecto. El compilador exige asignación definida antes de leer una variable local.
**Búsqueda** asignación definida, definite assignment, variable sin inicializar, valores por defecto Java
**Para recordar** Inicializa las variables locales antes de leerlas. Los campos numéricos empiezan en cero y los campos de referencia en null cuando les falta inicializador.
**Ver también** `tipos-variables/declaracion`, `arrays/creacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-16.html

#### Observa el valor por defecto de campos y elementos
**Clave** `ejemplo`
**Objetivo** Observa el valor por defecto de campos y elementos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int pendientes;
    static String etiqueta;

    public static void main(String[] args) {
        System.out.println(pendientes);
        System.out.println(etiqueta == null);
        System.out.println((new boolean[1])[0]);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0\ntrue\nfalse\n","stderr":"","status":0}

#### Observa el diagnóstico al leer una variable local sin asignar
**Clave** `local-sin-valor`
**Objetivo** Observa el diagnóstico al leer una variable local sin asignar.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `ErrorLocal.java`
**Clase principal** `ErrorLocal`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `diagnostico`

```java
public class ErrorLocal {
    public static void main(String[] args) {
        int total;
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorLocal.java
```

**Resultado esperado** {"line":4,"fragment":"compiler.err.var.might.not.have.been.initialized: total"}

## Operadores
**Clave** `operadores`

### Definición
**Clave** `definicion`
**Definición** Un operador combina o transforma operandos. El tipo de los operandos y la precedencia determinan cómo se calcula la expresión.
**Búsqueda** operadores Java, expresiones Java, precedencia, operands, operandos
**Para recordar** Usa paréntesis para hacer explícita la intención en expresiones que mezclan operaciones.
**Ver también** `operadores/aritmeticos`, `operadores/precedencia`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html

#### Calcula el total de varias cajas y un sobrante
**Clave** `ejemplo`
**Objetivo** Calcula el total de varias cajas y un sobrante.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 3 * 8 + 2;
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"26\n","stderr":"","status":0}

### Aritméticos y división entera
**Clave** `aritmeticos`
**Definición** Los operadores aritméticos incluyen +, -, *, / y %. Con operandos enteros, el cociente se trunca hacia cero.
**Búsqueda** división entera, resto Java, módulo, 3/2, operadores aritméticos
**Para recordar** Convierte un operando a double antes de dividir para obtener decimales. El signo de un resto distinto de cero coincide con el dividendo.
**Ver también** `tipos-variables/conversiones`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.17

#### Compara división entera, división decimal y resto negativo
**Clave** `ejemplo`
**Objetivo** Compara división entera, división decimal y resto negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(3 / 2);
        System.out.println(3 / 2.0);
        System.out.println(-7 % 3);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1\n1.5\n-1\n","stderr":"","status":0}

### Asignación y asignación compuesta
**Clave** `asignacion`
**Definición** El operador = guarda el valor de la derecha. Una asignación compuesta, como +=, aplica la operación y convierte el resultado al tipo de la variable.
**Búsqueda** asignación compuesta, +=, -=, *=, /=, %=, actualización Java
**Para recordar** Usa += para actualizar un acumulador. En tipos pequeños, esa conversión implícita puede perder información.
**Ver también** `tipos-variables/conversiones`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.26

#### Actualiza un total y observa la conversión de una suma compuesta
**Clave** `ejemplo`
**Objetivo** Actualiza un total y observa la conversión de una suma compuesta.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 10;
        total += 5;
        total *= 2;
        byte pequeño = 120;
        pequeño += 10;
        System.out.println(total);
        System.out.println(pequeño);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"30\n-126\n","stderr":"","status":0}

### Incremento y decremento
**Clave** `incremento-decremento`
**Definición** ++ y -- actualizan una variable en una unidad. La forma prefija produce el valor nuevo y la posfija produce el valor anterior.
**Búsqueda** incremento Java, decremento Java, prefijo, postfijo, ++, --
**Para recordar** Si solo actualizas un contador, escribe la operación en una sentencia separada para que se vea dónde cambia.
**Ver también** `operadores/asignacion`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html

#### Compara el valor producido por incremento posfijo y prefijo
**Clave** `ejemplo`
**Objetivo** Compara el valor producido por incremento posfijo y prefijo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int contador = 4;
        System.out.println(contador++);
        System.out.println(++contador);
        contador--;
        System.out.println(contador);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n6\n5\n","stderr":"","status":0}

### Relacionales
**Clave** `relacionales`
**Definición** <, <=, > y >= comparan magnitudes numéricas y producen un boolean.
**Búsqueda** relacionales Java, mayor que, menor que, comparación numérica, intervalo
**Para recordar** Comprueba los dos extremos de un intervalo con dos comparaciones unidas por &&.
**Ver también** `operadores/logicos`, `condicionales/if`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.20

#### Comprueba si una temperatura pertenece a un intervalo
**Clave** `ejemplo`
**Objetivo** Comprueba si una temperatura pertenece a un intervalo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int grados = 18;
        System.out.println(grados < 18);
        System.out.println(grados >= 18 && grados <= 24);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n","stderr":"","status":0}

### Igualdad == y !=
**Clave** `igualdad`
**Definición** Los operadores == y != comprueban igualdad o desigualdad. Entre referencias, comparan identidad y admiten la comparación con null.
**Búsqueda** igualdad Java, desigualdad, !=, igualdad de primitivos, identidad de objetos
**Para recordar** Usa la comparación de contenido que corresponda al tipo. Para String, llama a equals.
**Ver también** `cadenas/equals`, `tipos-variables/referencias-null`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21

#### Compara dos valores primitivos y una referencia nula
**Clave** `ejemplo`
**Objetivo** Compara dos valores primitivos y una referencia nula.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int esperadas = 5;
        int recibidas = 2 + 3;
        String pendiente = null;
        System.out.println(esperadas == recibidas);
        System.out.println(recibidas != 4);
        System.out.println(pendiente == null);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\ntrue\ntrue\n","stderr":"","status":0}

### Lógicos y cortocircuito
**Clave** `logicos`
**Definición** && y || evalúan de izquierda a derecha. Si el primer boolean determina el resultado, omiten el operando derecho. ! invierte un boolean.
**Búsqueda** cortocircuito Java, short-circuit, operadores lógicos, &&, ||, boolean
**Para recordar** Pon a la izquierda la comprobación que hace segura la de la derecha.
**Nota** & y | también admiten boolean, pero evalúan ambos operandos.
**Ver también** `operadores/bits`, `condicionales/if`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.23

#### Evita dividir por cero mediante cortocircuito
**Clave** `ejemplo`
**Objetivo** Evita dividir por cero mediante cortocircuito.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int divisor = 0;
        System.out.println(false && (1 / divisor > 0));
        System.out.println(divisor == 0 || 1 / divisor > 0);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n","stderr":"","status":0}

### Bit a bit y desplazamientos
**Clave** `bits`
**Definición** Con enteros, &, |, ^ y ~ operan sobre bits. << desplaza a la izquierda, >> conserva el signo y >>> rellena con ceros por la izquierda.
**Búsqueda** bit a bit Java, bitwise, máscaras, shift, <<, >>, >>>, XOR
**Para recordar** Usa una máscara con & para comprobar una bandera. Agrupa el resultado antes de compararlo.
**Ver también** `tipos-variables/literales`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.19

#### Activa una bandera y compara desplazamientos a la derecha
**Clave** `ejemplo`
**Objetivo** Activa una bandera y compara desplazamientos a la derecha.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int lectura = 1 << 0;
        int escritura = 1 << 1;
        int permisos = lectura | escritura;
        System.out.println((permisos & escritura) != 0);
        System.out.println(-8 >> 1);
        System.out.println(-8 >>> 1);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\n-4\n2147483644\n","stderr":"","status":0}

### Operador ternario ?:
**Clave** `ternario`
**Definición** El operador condicional ?: produce un valor. Evalúa la condición y después una sola de las dos expresiones alternativas.
**Búsqueda** ternario Java, operador condicional, ?, alternativa, if en expresión
**Para recordar** Úsalo para seleccionar un valor sencillo. Un if suele leerse mejor cuando hay varias acciones por rama.
**Ver también** `condicionales/else-if`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.25

#### Elige una etiqueta según la disponibilidad
**Clave** `ejemplo`
**Objetivo** Elige una etiqueta según la disponibilidad.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int unidades = 0;
        String estado = unidades > 0 ? "disponible" : "agotado";
        System.out.println(estado);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"agotado\n","stderr":"","status":0}

### Precedencia y orden de evaluación
**Clave** `precedencia`
**Definición** La precedencia y la asociatividad determinan cómo se agrupa una expresión. Java evalúa los operandos de cada operación de izquierda a derecha.
**Búsqueda** precedencia Java, prioridad, asociatividad, orden de evaluación, paréntesis
**Para recordar** Usa paréntesis para agrupar un cálculo. Si una expresión tiene efectos laterales, sepárala en sentencias para mostrar el orden.
**Ver también** `operadores/aritmeticos`, `operadores/incremento-decremento`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.7

#### Cambia la agrupación y observa el orden de evaluación
**Clave** `ejemplo`
**Objetivo** Cambia la agrupación y observa el orden de evaluación.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int paso(int valor) {
        System.out.println("paso " + valor);
        return valor;
    }

    public static void main(String[] args) {
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println(paso(2) + paso(3) * paso(4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14\n20\npaso 2\npaso 3\npaso 4\n14\n","stderr":"","status":0}

### Overflow y precisión
**Clave** `overflow-precision`
**Definición** Si una suma int supera el rango, el resultado conserva los 32 bits bajos. double almacena aproximaciones binarias y algunas fracciones decimales pierden exactitud.
**Búsqueda** overflow Java, desbordamiento int, Integer.MAX_VALUE, coma flotante, BigDecimal, precisión
**Para recordar** Usa Math.addExact si necesitas detectar un desbordamiento. Para decimales exactos, crea BigDecimal a partir de texto.
**Ver también** `tipos-variables/primitivos`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html

#### Observa el desbordamiento y compara sumas decimales
**Clave** `ejemplo`
**Objetivo** Observa el desbordamiento y compara sumas decimales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.MAX_VALUE + 1);
        System.out.println(0.1 + 0.2);
        BigDecimal total = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println(total);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-2147483648\n0.30000000000000004\n0.3\n","stderr":"","status":0}

## Entrada y salida de consola
**Clave** `consola`

### Definición
**Clave** `definicion`
**Definición** Los procesos Java tienen entrada estándar, salida estándar y salida de errores. System expone los tres canales mediante in, out y err.
**Búsqueda** consola Java, entrada estándar, salida estándar, stdin, stdout, stderr
**Para recordar** Envía resultados a System.out y avisos a System.err. Esto permite redirigirlos por separado.
**Nota** Escribe A17 y presiona Enter para reproducir la salida.
**Ver también** `consola/scanner`, `consola/stderr`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html

#### Recibe un dato por entrada estándar y confirma su lectura
**Clave** `ejemplo`
**Objetivo** Recibe un dato por entrada estándar y confirma su lectura.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Entrada** "A17\n"

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner entrada = new Scanner(System.in, "UTF-8")) {
            System.out.println("Pedido " + entrada.nextLine());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Pedido A17\n","stderr":"","status":0}

### System.out.print y println
**Clave** `print-println`
**Definición** print escribe sin terminar la línea. println escribe el valor seguido del separador de línea del sistema.
**Búsqueda** System.out.print, System.out.println, imprimir Java, salto de línea
**Para recordar** Combina print y println si quieres que una etiqueta y su valor queden en la misma línea.
**Ver también** `consola/printf`, `consola/stderr`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/PrintStream.html

#### Escribe dos etiquetas en líneas diferentes
**Clave** `ejemplo`
**Objetivo** Escribe dos etiquetas en líneas diferentes.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.print("Cajas ");
        System.out.println(3);
        System.out.println("Pedido completo");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Cajas 3\nPedido completo\n","stderr":"","status":0}

### printf y formato
**Clave** `printf`
**Definición** printf combina valores con especificadores de formato. Por ejemplo, %d formatea enteros, %.2f fija dos decimales y %n inserta un salto de línea.
**Búsqueda** printf Java, formatear, formato, Locale.ROOT, %.2f, %n
**Para recordar** Indica Locale.ROOT cuando la salida deba conservar el punto decimal en cualquier equipo.
**Ver también** `consola/print-println`, `operadores/overflow-precision`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Formatter.html

#### Imprime un precio con dos decimales
**Clave** `ejemplo`
**Objetivo** Imprime un precio con dos decimales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        System.out.printf(Locale.ROOT, "%s %d a %.2f%n", "Cajas", 3, 12.5);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Cajas 3 a 12.50\n","stderr":"","status":0}

### System.err
**Clave** `stderr`
**Definición** System.err escribe en el canal de errores, separado de la salida estándar.
**Búsqueda** System.err, stderr, errores consola, redirección Java
**Para recordar** Dirige los avisos a System.err. Si rediriges solo System.out, los avisos siguen en su canal.
**Ver también** `consola/definicion`, `consola/print-println`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html

#### Mantiene el resultado y el aviso en canales separados
**Clave** `ejemplo`
**Objetivo** Mantiene el resultado y el aviso en canales separados.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Total 18");
        System.err.println("Aviso: se usó el precio base");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Total 18\n","stderr":"Aviso: se usó el precio base\n","status":0}

### Scanner y entrada de datos
**Clave** `scanner`
**Definición** Scanner lee tokens con métodos como nextInt. nextLine devuelve lo que queda de la línea y consume su separador.
**Búsqueda** java.util.Scanner, Scanner Java, nextInt, nextLine, salto pendiente, leer consola
**Para recordar** Tras leer un token con nextInt, consume el resto de su línea antes de leer el nombre de la siguiente.
**Nota** Introduce primero 3 y después Ana Ruiz, cada valor en su propia línea. Cerrar el Scanner de este programa también cierra System.in.
**Ver también** `consola/parseo`, `consola/definicion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Scanner.html

#### Lee la cantidad de la primera línea y el nombre completo de la segunda
**Clave** `ejemplo`
**Objetivo** Lee la cantidad de la primera línea y el nombre completo de la segunda.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Entrada** "3\nAna Ruiz\n"

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (Scanner entrada = new Scanner(System.in, "UTF-8")) {
            int cajas = entrada.nextInt();
            entrada.nextLine();
            String nombre = entrada.nextLine();
            System.out.println(nombre + " pidió " + cajas + " cajas");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Ana Ruiz pidió 3 cajas\n","stderr":"","status":0}

### Parseo y validación de entradas
**Clave** `parseo`
**Definición** Integer.parseInt convierte texto a int. Devuelve el número o lanza NumberFormatException si el texto o el rango son inválidos.
**Búsqueda** parseInt, NumberFormatException, validar entrada, convertir String a int
**Para recordar** Separa la conversión de las reglas de tu programa. Un entero negativo puede convertirse correctamente y quedar fuera del rango permitido.
**Ver también** `consola/scanner`, `consola/argumentos`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html#parseInt(java.lang.String)

#### Diferencia un entero válido, uno negativo y texto inválido
**Clave** `ejemplo`
**Objetivo** Diferencia un entero válido, uno negativo y texto inválido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (String texto : new String[]{" 12 ", "-3", "docena"}) {
            try {
                int cantidad = Integer.parseInt(texto.trim());
                System.out.println(cantidad >= 0 ? "cantidad " + cantidad : "fuera de rango");
            } catch (NumberFormatException error) {
                System.out.println("entero inválido");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"cantidad 12\nfuera de rango\nentero inválido\n","stderr":"","status":0}

### Argumentos String[] args
**Clave** `argumentos`
**Definición** El lanzador entrega a main los valores posteriores al nombre de la clase como elementos de String[] args.
**Búsqueda** String[] args, argumentos Java, parámetros de línea de comandos, java Main Ana 3, CLI
**Para recordar** Comprueba args.length antes de acceder a sus elementos y convierte los valores que deban ser números.
**Ver también** `introduccion/main`, `consola/parseo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html

#### Ejecuta un programa con un nombre y una cantidad
**Clave** `ejemplo`
**Objetivo** Ejecuta un programa con un nombre y una cantidad.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`
**Argumentos** ["Ana","3"]

```java
public class Main {
    public static void main(String[] args) {
        if (args.length != 2) {
            System.err.println("Indica nombre y cantidad");
            return;
        }
        int cajas = Integer.parseInt(args[1]);
        System.out.println(args[0] + " pidió " + cajas + " cajas");
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main Ana 3
```

**Resultado esperado** {"stdout":"Ana pidió 3 cajas\n","stderr":"","status":0}

## Condicionales
**Clave** `condicionales`

### Definición
**Clave** `definicion`
**Definición** Una condición booleana selecciona qué acciones ejecutar. if usa una expresión booleana y switch selecciona casos de un valor.
**Búsqueda** condicionales Java, decisiones, if else, switch, flujo de control
**Para recordar** Usa if para intervalos y condiciones combinadas. Usa switch para alternativas discretas cuando sus casos sean claros.
**Ver también** `condicionales/if`, `condicionales/switch`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Aplica un recargo cuando el pedido es urgente
**Clave** `ejemplo`
**Objetivo** Aplica un recargo cuando el pedido es urgente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        boolean urgente = true;
        int tarifa = 12;
        if (urgente) {
            tarifa += 4;
        }
        System.out.println(tarifa);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"16\n","stderr":"","status":0}

### if
**Clave** `if`
**Definición** if ejecuta su sentencia o bloque cuando la condición booleana se cumple.
**Búsqueda** if Java, condición booleana, condición verdadera
**Para recordar** Usa llaves incluso si hay una sola sentencia. La condición debe tener tipo boolean.
**Ver también** `condicionales/else-if`, `operadores/relacionales`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9

#### Aplica una bonificación solo cuando el valor supera el umbral
**Clave** `ejemplo`
**Objetivo** Aplica una bonificación solo cuando el valor supera el umbral.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int puntos = 60;
        if (puntos >= 50) {
            puntos += 10;
        }
        System.out.println(puntos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"70\n","stderr":"","status":0}

### else y else if
**Clave** `else-if`
**Definición** else agrega una alternativa a if. Una cadena else if comprueba las condiciones en orden hasta encontrar la primera verdadera.
**Búsqueda** else if, if else Java, alternativas, umbrales, ramas
**Para recordar** Ordena los umbrales para que las condiciones más amplias queden después de las más específicas.
**Ver también** `condicionales/if`, `condicionales/ejercicio-clasificacion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9

#### Selecciona la primera tarifa que coincide
**Clave** `ejemplo`
**Objetivo** Selecciona la primera tarifa que coincide.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int kilos = 12;
        if (kilos >= 20) {
            System.out.println("pesado");
        } else if (kilos >= 10) {
            System.out.println("mediano");
        } else {
            System.out.println("ligero");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"mediano\n","stderr":"","status":0}

### Condiciones anidadas
**Clave** `anidadas`
**Definición** Una condición anidada se evalúa dentro de la rama de otra condición. Sirve cuando la segunda decisión depende de la primera.
**Búsqueda** if anidado, condiciones anidadas, dangling else, Java
**Para recordar** Usa llaves para mostrar a qué if corresponde cada else.
**Ver también** `condicionales/else-if`, `operadores/logicos`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.9

#### Comprueba disponibilidad antes de elegir el tipo de envío
**Clave** `ejemplo`
**Objetivo** Comprueba disponibilidad antes de elegir el tipo de envío.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int stock = 3;
        boolean urgente = true;
        if (stock > 0) {
            if (urgente) {
                System.out.println("express");
            } else {
                System.out.println("ordinario");
            }
        } else {
            System.out.println("pendiente");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"express\n","stderr":"","status":0}

### switch statement y fall-through
**Clave** `switch`
**Definición** switch elige el punto de entrada según el selector. Con etiquetas case seguidas de dos puntos, el flujo puede continuar por el caso siguiente hasta salir del switch.
**Búsqueda** switch Java, switch statement, case, default, break, fall-through
**Para recordar** Escribe break al terminar un caso independiente. Puedes colocar juntas varias etiquetas que comparten el mismo cuerpo.
**Ver también** `condicionales/switch-expression`, `bucles/break-continue`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11

#### Comparte un cuerpo entre dos etiquetas y termina con break
**Clave** `ejemplo`
**Objetivo** Comparte un cuerpo entre dos etiquetas y termina con break.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String zona = "N";
        switch (zona) {
            case "N":
            case "S":
                System.out.println("ruta periférica");
                break;
            case "C":
                System.out.println("ruta central");
                break;
            default:
                System.out.println("zona inválida");
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"ruta periférica\n","stderr":"","status":0}

### Switch expression y yield
**Clave** `switch-expression`
**Definición** Una expresión switch devuelve un valor y cubre todas las entradas posibles. Un caso con flecha puede devolver una expresión o ejecutar un bloque que entrega un valor mediante yield.
**Búsqueda** switch expression, Java 14, yield, switch flecha, exhaustividad
**Para recordar** Usa yield dentro de un bloque de una expresión switch. Con flechas, la ejecución queda en el caso elegido.
**Ver también** `condicionales/switch`, `operadores/ternario`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.28

#### Calcula una tarifa con un caso de varias sentencias
**Clave** `ejemplo`
**Objetivo** Calcula una tarifa con un caso de varias sentencias.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 14.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 14
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String servicio = "express";
        int cajas = 3;
        int precio = switch (servicio) {
            case "recogida" -> 0;
            case "express" -> {
                int base = 16;
                yield base + cajas * 2;
            }
            default -> 8;
        };
        System.out.println(precio);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"22\n","stderr":"","status":0}

### Ejercicio de clasificación
**Clave** `ejercicio-clasificacion`
**Definición** Para clasificar valores, define primero los casos inválidos, los intervalos y qué sucede en sus fronteras.
**Búsqueda** ejercicio condicionales Java, clasificación, nota, umbral, intervalos
**Para recordar** Prueba el valor inmediatamente anterior a cada umbral y el propio umbral.
**Ver también** `condicionales/else-if`, `metodos/return`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Clasifica cinco notas y comprueba los extremos de aprobación
**Clave** `ejemplo`
**Objetivo** Clasifica cinco notas y comprueba los extremos de aprobación.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static String clasificar(int nota) {
        if (nota < 0 || nota > 100) {
            return "inválida";
        }
        if (nota >= 90) {
            return "sobresaliente";
        }
        if (nota >= 60) {
            return "aprobada";
        }
        return "insuficiente";
    }

    public static void main(String[] args) {
        for (int nota : new int[]{-1, 59, 60, 89, 90, 101}) {
            System.out.println(nota + " " + clasificar(nota));
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-1 inválida\n59 insuficiente\n60 aprobada\n89 aprobada\n90 sobresaliente\n101 inválida\n","stderr":"","status":0}

## Bucles
**Clave** `bucles`

### Definición
**Clave** `definicion`
**Definición** Un bucle repite un bloque mientras una condición se cumple o quedan elementos por recorrer.
**Búsqueda** bucles Java, iteración, repetición, ciclos, loop Java
**Para recordar** Identifica qué cambia en cada vuelta y cuándo se alcanza la condición de salida.
**Ver también** `bucles/for`, `bucles/while`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Repite una operación tres veces con un contador
**Clave** `ejemplo`
**Objetivo** Repite una operación tres veces con un contador.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int caja = 1; caja <= 3; caja++) {
            System.out.println("Caja " + caja);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Caja 1\nCaja 2\nCaja 3\n","stderr":"","status":0}

### while
**Clave** `while`
**Definición** while comprueba la condición antes de ejecutar el bloque. Si la condición comienza en false, el bloque se omite.
**Búsqueda** while Java, bucle precondición, condición de salida
**Para recordar** Actualiza el dato que controla la condición dentro del bucle.
**Ver también** `bucles/do-while`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.12

#### Cuenta las divisiones necesarias para bajar a uno
**Clave** `ejemplo`
**Objetivo** Cuenta las divisiones necesarias para bajar a uno.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int piezas = 16;
        int pasos = 0;
        while (piezas > 1) {
            piezas /= 2;
            pasos++;
        }
        System.out.println(pasos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

### do while
**Clave** `do-while`
**Definición** do while ejecuta primero el cuerpo y comprueba la condición después. Por eso el cuerpo se ejecuta al menos una vez.
**Búsqueda** do while Java, bucle poscondición, una iteración
**Para recordar** Escribe el punto y coma después de la condición final.
**Ver también** `bucles/while`, `sintaxis/sentencias`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.13

#### Observa una vuelta con una condición que ya es falsa
**Clave** `ejemplo`
**Objetivo** Observa una vuelta con una condición que ya es falsa.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int intentos = 0;
        do {
            intentos++;
        } while (intentos < 0);
        System.out.println(intentos);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1\n","stderr":"","status":0}

### for
**Clave** `for`
**Definición** El for clásico agrupa inicialización, condición y actualización. La inicialización ocurre una vez y la actualización al final de cada vuelta que sigue el flujo normal.
**Búsqueda** for Java, bucle for, contador, for clásico, índice
**Para recordar** Al recorrer un array por índice, comienza en cero y exige i < array.length.
**Ver también** `arrays/indices`, `arrays/for-each`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14

#### Recorre posiciones válidas y muestra índice y valor
**Clave** `ejemplo`
**Objetivo** Recorre posiciones válidas y muestra índice y valor.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] pedidos = {6, 2, 8};
        for (int i = 0; i < pedidos.length; i++) {
            System.out.println(i + " " + pedidos[i]);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0 6\n1 2\n2 8\n","stderr":"","status":0}

### break y continue
**Clave** `break-continue`
**Definición** break termina el bucle. continue interrumpe la vuelta actual y pasa a la siguiente comprobación, con la actualización correspondiente en un for.
**Búsqueda** break, continue, saltar iteración, terminar bucle Java
**Para recordar** Usa continue para saltar un elemento y break para indicar que la búsqueda terminó.
**Ver también** `bucles/etiquetas`, `bucles/ejercicio-busqueda`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.15

#### Omite ceros y detén el proceso al encontrar un negativo
**Clave** `ejemplo`
**Objetivo** Omite ceros y detén el proceso al encontrar un negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int cantidad : new int[]{4, 0, 6, -1, 8}) {
            if (cantidad < 0) {
                break;
            }
            if (cantidad == 0) {
                continue;
            }
            System.out.println(cantidad);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4\n6\n","stderr":"","status":0}

### Etiquetas
**Clave** `etiquetas`
**Definición** Una etiqueta da nombre a una sentencia. En un bucle anidado, break seguido de la etiqueta sale de la sentencia nombrada.
**Búsqueda** break etiquetado, labeled break, continue etiqueta, bucle Java externo
**Para recordar** Pon una etiqueta descriptiva en el bucle externo si necesitas salir de varios niveles a la vez.
**Ver también** `bucles/anidados`, `bucles/break-continue`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.7

#### Encuentra el primer número negativo y sal de ambos bucles
**Clave** `ejemplo`
**Objetivo** Encuentra el primer número negativo y sal de ambos bucles.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] medidas = {{2, 3}, {5, -4}, {-2}};
        filas:
        for (int[] fila : medidas) {
            for (int medida : fila) {
                if (medida < 0) {
                    System.out.println(medida);
                    break filas;
                }
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-4\n","stderr":"","status":0}

### Bucles anidados
**Clave** `anidados`
**Definición** Un bucle anidado ejecuta su recorrido interno para cada vuelta del externo.
**Búsqueda** bucles anidados Java, doble for, filas columnas, recorrido 2D
**Para recordar** Si las filas tienen tamaños distintos, calcula el límite interior con la longitud de la fila actual.
**Ver también** `arrays/multidimensionales`, `bucles/etiquetas`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Recorre cada coordenada de un array irregular
**Clave** `ejemplo`
**Objetivo** Recorre cada coordenada de un array irregular.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] filas = {{3, 5}, {8}};
        for (int i = 0; i < filas.length; i++) {
            for (int j = 0; j < filas[i].length; j++) {
                System.out.println(i + "," + j + " " + filas[i][j]);
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"0,0 3\n0,1 5\n1,0 8\n","stderr":"","status":0}

### Acumuladores y contadores
**Clave** `acumuladores`
**Definición** Un contador registra cuántas veces ocurre algo. Un acumulador combina los valores recorridos, por ejemplo con una suma.
**Búsqueda** acumulador Java, contador, suma, contar, promedio
**Para recordar** Inicializa la suma y el conteo en cero. Actualízalos únicamente cuando el dato cumple el filtro.
**Ver también** `operadores/asignacion`, `arrays/for-each`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Suma y cuenta solo las cantidades positivas
**Clave** `ejemplo`
**Objetivo** Suma y cuenta solo las cantidades positivas.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int total = 0;
        int aceptadas = 0;
        for (int cantidad : new int[]{3, -2, 7, 0}) {
            if (cantidad > 0) {
                total += cantidad;
                aceptadas++;
            }
        }
        System.out.println(total);
        System.out.println(aceptadas);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"10\n2\n","stderr":"","status":0}

### Ejercicio de búsqueda
**Clave** `ejercicio-busqueda`
**Definición** Una búsqueda lineal inspecciona valores en orden y puede detenerse en la primera coincidencia.
**Búsqueda** búsqueda lineal, búsqueda secuencial, ejercicio Java, encontrar índice
**Para recordar** Devuelve un índice válido cuando encuentres el objetivo. Reserva -1 para indicar ausencia.
**Ver también** `bucles/for`, `arrays/orden-busqueda`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html

#### Encuentra la primera coincidencia y comprueba un objetivo ausente
**Clave** `ejemplo`
**Objetivo** Encuentra la primera coincidencia y comprueba un objetivo ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int indice(int[] lotes, int objetivo) {
        for (int i = 0; i < lotes.length; i++) {
            if (lotes[i] == objetivo) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] lotes = {8, 3, 3, 9};
        System.out.println(indice(lotes, 3));
        System.out.println(indice(lotes, 7));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"1\n-1\n","stderr":"","status":0}

## Arrays
**Clave** `arrays`

### Definición
**Clave** `definicion`
**Definición** Un array es un objeto con una longitud fija y elementos del mismo tipo declarado. Cada elemento se accede por un índice entero.
**Búsqueda** array Java, arreglo, vector, longitud fija, elementos
**Para recordar** El primer índice es cero. Para cambiar la capacidad, crea otro array.
**Ver también** `arrays/creacion`, `arrays/indices`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Lee el primer elemento y la longitud del array
**Clave** `ejemplo`
**Objetivo** Lee el primer elemento y la longitud del array.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] existencias = {7, 3, 12};
        System.out.println(existencias[0]);
        System.out.println(existencias.length);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"7\n3\n","stderr":"","status":0}

### Declaración y creación
**Clave** `creacion`
**Definición** La expresión new crea un array de la longitud indicada. Una lista de inicializadores permite asignar los elementos al crearlo.
**Búsqueda** crear array Java, declarar array, new int[], inicializador, array literal
**Para recordar** new int[3] crea tres ceros. Con un inicializador, la cantidad de valores determina la longitud.
**Ver también** `tipos-variables/inicializacion`, `arrays/utilidades`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Compara un array recién reservado con uno inicializado
**Clave** `ejemplo`
**Objetivo** Compara un array recién reservado con uno inicializado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] reservadas = new int[3];
        int[] confirmadas = {2, 5, 8};
        reservadas[1] = confirmadas[0];
        System.out.println(Arrays.toString(reservadas));
        System.out.println(Arrays.toString(confirmadas));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[0, 2, 0]\n[2, 5, 8]\n","stderr":"","status":0}

### Índices y length
**Clave** `indices`
**Definición** Los índices válidos de un array no vacío van desde cero hasta length - 1. length es un campo del array.
**Búsqueda** índice array, array.length, primer elemento, último elemento, longitud
**Para recordar** Antes de leer el último elemento comprueba que length sea mayor que cero.
**Ver también** `arrays/limites`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Accede a los extremos únicamente cuando existen
**Clave** `ejemplo`
**Objetivo** Accede a los extremos únicamente cuando existen.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        for (int[] fila : new int[][]{{4, 8, 12}, {}}) {
            if (fila.length > 0) {
                System.out.println(fila[0] + " y " + fila[fila.length - 1]);
            } else {
                System.out.println("fila vacía");
            }
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4 y 12\nfila vacía\n","stderr":"","status":0}

### Enhanced for
**Clave** `for-each`
**Definición** El for mejorado recorre valores de un array o de un Iterable. En un array sigue el orden de los índices.
**Búsqueda** foreach, for-each, enhanced for, for mejorado, recorrer array Java
**Para recordar** Usa el for clásico si necesitas escribir en una posición concreta. La variable de iteración recibe el valor del elemento.
**Ver también** `bucles/for`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.2

#### Suma elementos con for mejorado y conserva los valores del array
**Clave** `ejemplo`
**Objetivo** Suma elementos con for mejorado y conserva los valores del array.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] pedidos = {3, 5, 7};
        int total = 0;
        for (int cantidad : pedidos) {
            total += cantidad;
            cantidad = 0;
        }
        System.out.println(total);
        System.out.println(pedidos[0]);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"15\n3\n","stderr":"","status":0}

### Arrays multidimensionales e irregulares
**Clave** `multidimensionales`
**Definición** Un array multidimensional contiene referencias a otros arrays. Las filas pueden tener diferentes longitudes y una fila puede ser null.
**Búsqueda** matriz Java, array multidimensional, jagged array, array irregular, int[][]
**Para recordar** Usa la longitud de la fila actual. Si alguna fila puede faltar, comprueba su referencia antes de recorrerla.
**Ver también** `bucles/anidados`, `arrays/ejercicio-matriz`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Muestra las longitudes de una matriz irregular
**Clave** `ejemplo`
**Objetivo** Muestra las longitudes de una matriz irregular.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] entregas = {{2, 5}, {}, {8}};
        for (int[] fila : entregas) {
            System.out.println(fila.length);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n0\n1\n","stderr":"","status":0}

### Copia y aliasing
**Clave** `copia`
**Definición** Asignar una variable de array a otra copia la referencia y ambas señalan el mismo array. Arrays.copyOf crea un array nuevo.
**Búsqueda** copiar array, Arrays.copyOf, aliasing Java, copia superficial, referencia compartida
**Para recordar** Para arrays de referencias, la copia es superficial. Si el elemento es una fila mutable, ambas copias pueden compartirla.
**Ver también** `metodos/paso-por-valor`, `arrays/utilidades`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html

#### Contrasta el alias de un array con una copia
**Clave** `ejemplo`
**Objetivo** Contrasta el alias de un array con una copia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] origen = {4, 9};
        int[] alias = origen;
        int[] copia = Arrays.copyOf(origen, origen.length);
        alias[0] = 7;
        System.out.println(Arrays.toString(origen));
        System.out.println(Arrays.toString(copia));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[7, 9]\n[4, 9]\n","stderr":"","status":0}

### Arrays.sort y binarySearch
**Clave** `orden-busqueda`
**Definición** Arrays.sort ordena el array. Arrays.binarySearch busca en el orden requerido y devuelve un índice o codifica el punto de inserción.
**Búsqueda** Arrays.sort, Arrays.binarySearch, ordenar array, búsqueda binaria, punto de inserción
**Para recordar** Ordena el array antes de buscar. Si el resultado es negativo, el punto de inserción es -resultado - 1.
**Ver también** `bucles/ejercicio-busqueda`, `arrays/utilidades`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html

#### Ordena códigos y busca un valor presente y otro ausente
**Clave** `ejemplo`
**Objetivo** Ordena códigos y busca un valor presente y otro ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] codigos = {9, 3, 6};
        Arrays.sort(codigos);
        System.out.println(Arrays.toString(codigos));
        System.out.println(Arrays.binarySearch(codigos, 6));
        int resultado = Arrays.binarySearch(codigos, 7);
        System.out.println(-resultado - 1);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[3, 6, 9]\n1\n2\n","stderr":"","status":0}

### Arrays.equals y toString
**Clave** `utilidades`
**Definición** Arrays.equals compara los elementos de dos arrays. Arrays.toString devuelve su representación de una dimensión.
**Búsqueda** Arrays.equals, Arrays.toString, Arrays.deepEquals, comparar arrays, imprimir array
**Para recordar** Para arrays anidados, usa deepEquals o deepToString según el objetivo.
**Ver también** `operadores/igualdad`, `arrays/copia`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html

#### Compara dos arrays por identidad y por contenido
**Clave** `ejemplo`
**Objetivo** Compara dos arrays por identidad y por contenido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] primera = {2, 4};
        int[] segunda = {2, 4};
        System.out.println(primera == segunda);
        System.out.println(Arrays.equals(primera, segunda));
        System.out.println(Arrays.toString(segunda));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n[2, 4]\n","stderr":"","status":0}

### ArrayIndexOutOfBoundsException
**Clave** `limites`
**Definición** Leer o escribir un elemento con índice negativo o mayor o igual que length lanza ArrayIndexOutOfBoundsException al ejecutar.
**Búsqueda** ArrayIndexOutOfBoundsException, fuera de límites, array out of bounds, off by one, índice inválido
**Para recordar** La condición de un recorrido típico es i < array.length. Acceder exactamente en length ya excede el límite.
**Nota** El ejemplo captura la excepción para mostrar su clase y terminar con código de salida cero.
**Ver también** `arrays/indices`, `bucles/for`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.10.4

#### Observa el error al intentar acceder en length
**Clave** `ejemplo`
**Objetivo** Observa el error al intentar acceder en length.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[] pedidos = {12, 7};
        System.out.println(pedidos[pedidos.length - 1]);
        try {
            System.out.println(pedidos[pedidos.length]);
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println(error.getClass().getSimpleName());
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"7\nArrayIndexOutOfBoundsException\n","stderr":"","status":0}

### Ejercicio de matriz
**Clave** `ejercicio-matriz`
**Definición** Un subtotal por fila se obtiene recorriendo los elementos de cada fila por separado.
**Búsqueda** ejercicio matriz Java, sumar filas, matriz irregular, totales
**Para recordar** Reinicia la suma para cada fila. En una fila vacía, el subtotal es cero.
**Ver también** `arrays/multidimensionales`, `bucles/acumuladores`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html

#### Calcula subtotales de filas con diferentes longitudes
**Clave** `ejemplo`
**Objetivo** Calcula subtotales de filas con diferentes longitudes.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        int[][] pedidos = {{2, 6}, {}, {7, 1, 5}};
        for (int[] fila : pedidos) {
            int subtotal = 0;
            for (int cajas : fila) {
                subtotal += cajas;
            }
            System.out.println(subtotal);
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"8\n0\n13\n","stderr":"","status":0}

## Métodos
**Clave** `metodos`

### Definición
**Clave** `definicion`
**Definición** Un método agrupa un comportamiento bajo un nombre e indica qué parámetros recibe y si devuelve un valor.
**Búsqueda** método Java, función Java, parámetros, retorno, API
**Para recordar** Extrae un método cuando puedas nombrar una tarea concreta, como calcular un subtotal.
**Ver también** `metodos/declaracion`, `metodos/modularidad`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4

#### Calcula un subtotal con un método reutilizable
**Clave** `ejemplo`
**Objetivo** Calcula un subtotal con un método reutilizable.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int subtotal(int cajas, int unidadesPorCaja) {
        return cajas * unidadesPorCaja;
    }

    public static void main(String[] args) {
        System.out.println(subtotal(4, 6));
        System.out.println(subtotal(7, 6));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"24\n42\n","stderr":"","status":0}

### Declaración e invocación
**Clave** `declaracion`
**Definición** La declaración de un método indica su nombre, parámetros, tipo de retorno y cuerpo. La invocación llama al método con argumentos compatibles.
**Búsqueda** declarar método, invocar método Java, firma, cuerpo, llamada
**Para recordar** Escribe la invocación con paréntesis. El tipo devuelto indica cómo puedes usar el resultado.
**Ver también** `metodos/parametros`, `metodos/return`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4

#### Declara un método booleano y usa su resultado
**Clave** `ejemplo`
**Objetivo** Declara un método booleano y usa su resultado.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static boolean tieneStock(int disponibles) {
        return disponibles > 0;
    }

    public static void main(String[] args) {
        System.out.println(tieneStock(4));
        System.out.println(tieneStock(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\n","stderr":"","status":0}

### Parámetros y argumentos
**Clave** `parametros`
**Definición** Un parámetro es la variable declarada por el método. Un argumento es la expresión que se evalúa en una invocación y cuyo valor recibe ese parámetro.
**Búsqueda** parámetros Java, argumentos, parámetro formal, orden de argumentos
**Para recordar** Respeta el orden y los tipos. Cuando dos parámetros tienen el mismo tipo, nombres claros ayudan a evitar intercambiarlos.
**Ver también** `metodos/paso-por-valor`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12

#### Envía dos números calculados a un método con parámetros
**Clave** `ejemplo`
**Objetivo** Envía dos números calculados a un método con parámetros.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int diferencia(int cantidadInicial, int vendidas) {
        return cantidadInicial - vendidas;
    }

    public static void main(String[] args) {
        int inicio = 7;
        System.out.println(diferencia(inicio + 1, 3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

### return y void
**Clave** `return`
**Definición** return sale de un método. En un método con resultado entrega un valor compatible y en un método void puede aparecer sin expresión.
**Búsqueda** return Java, void, devolver valor, salida temprana, tipo de retorno
**Para recordar** Un método con retorno debe impedir que un camino normal termine sin un valor. Usa void cuando el método solo realiza una acción.
**Ver también** `metodos/declaracion`, `condicionales/if`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.17

#### Devuelve un total y úsalo en un método void
**Clave** `ejemplo`
**Objetivo** Devuelve un total y úsalo en un método void.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int restantes(int inicial, int vendidas) {
        return inicial - vendidas;
    }

    static void mostrarSiPositivo(int cantidad) {
        if (cantidad <= 0) {
            return;
        }
        System.out.println("Quedan " + cantidad);
    }

    public static void main(String[] args) {
        mostrarSiPositivo(restantes(9, 4));
        mostrarSiPositivo(restantes(4, 4));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Quedan 5\n","stderr":"","status":0}

### Métodos static
**Clave** `static`
**Definición** Un método static pertenece a la clase. Puede invocarse mediante el nombre de la clase y se ejecuta sin un receptor de instancia.
**Búsqueda** static Java, método estático, método de clase, Math.max
**Para recordar** Llama a los métodos estáticos de otras clases con la forma Clase.metodo.
**Ver también** `introduccion/main`, `metodos/declaracion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.2

#### Usa un método estático propio y otro de Math
**Clave** `ejemplo`
**Objetivo** Usa un método estático propio y otro de Math.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int capacidad(int primera, int segunda) {
        return Math.max(primera, segunda);
    }

    public static void main(String[] args) {
        System.out.println(Main.capacidad(12, 8));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

### Paso por valor
**Clave** `paso-por-valor`
**Definición** Java pasa argumentos por valor. Al pasar una referencia, el parámetro recibe una copia que apunta al mismo objeto.
**Búsqueda** paso por valor Java, referencia por valor, mutación del objeto, aliasing parámetro
**Para recordar** Modificar el array compartido se observa en el llamador. Reasignar el parámetro deja intacta la variable que entregó la referencia.
**Ver también** `arrays/copia`, `metodos/parametros`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5

#### Modifica el array del llamador y luego reasigna el parámetro
**Clave** `ejemplo`
**Objetivo** Modifica el array del llamador y luego reasigna el parámetro.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Arrays;

public class Main {
    static void atender(int[] unidades) {
        unidades[0] += 5;
        unidades = new int[]{99};
    }

    public static void main(String[] args) {
        int[] stock = {3};
        atender(stock);
        System.out.println(Arrays.toString(stock));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"[8]\n","stderr":"","status":0}

### Sobrecarga
**Clave** `sobrecarga`
**Definición** La sobrecarga permite declarar métodos con el mismo nombre y listas de parámetros diferentes. El compilador elige la firma aplicable con los tipos de compilación.
**Búsqueda** overload Java, sobrecarga, firma método, selección de sobrecarga
**Para recordar** Puedes variar la cantidad o los tipos de los parámetros. Cambiar solo el tipo de retorno produce un conflicto.
**Ver también** `metodos/parametros`, `tipos-variables/conversiones`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.9

#### Invoca sobrecargas con enteros y decimales
**Clave** `ejemplo`
**Objetivo** Invoca sobrecargas con enteros y decimales.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static String formato(int valor) {
        return "entero " + valor;
    }

    static String formato(double valor) {
        return "decimal " + valor;
    }

    public static void main(String[] args) {
        System.out.println(formato(3));
        System.out.println(formato(3.5));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"entero 3\ndecimal 3.5\n","stderr":"","status":0}

### Varargs
**Clave** `varargs`
**Definición** Un último parámetro declarado con ... permite pasar cero o más valores compatibles. El método recibe estos valores en un array.
**Búsqueda** varargs Java, argumentos variables, int..., cantidad variable
**Para recordar** Declara como máximo un varargs y colócalo al final. Decide qué resultado corresponde a una llamada sin elementos.
**Ver también** `metodos/parametros`, `arrays/for-each`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.1

#### Suma tres valores y después comprueba una llamada sin argumentos
**Clave** `ejemplo`
**Objetivo** Suma tres valores y después comprueba una llamada sin argumentos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int sumar(int... valores) {
        int total = 0;
        for (int valor : valores) {
            total += valor;
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println(sumar(2, 5, 7));
        System.out.println(sumar());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"14\n0\n","stderr":"","status":0}

### Recursividad
**Clave** `recursividad`
**Definición** Un método recursivo se llama a sí mismo con un problema más pequeño. Un caso base devuelve el resultado sin otra llamada.
**Búsqueda** recursividad Java, caso base, llamada recursiva, suma dígitos
**Para recordar** Haz que cada llamada se acerque al caso base. Usa un bucle cuando la profundidad pueda crecer con una entrada grande.
**Ver también** `metodos/return`, `bucles/while`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.5

#### Suma los dígitos de un entero no negativo
**Clave** `ejemplo`
**Objetivo** Suma los dígitos de un entero no negativo.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int sumarDigitos(int numero) {
        if (numero < 10) {
            return numero;
        }
        return numero % 10 + sumarDigitos(numero / 10);
    }

    public static void main(String[] args) {
        System.out.println(sumarDigitos(405));
        System.out.println(sumarDigitos(0));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"9\n0\n","stderr":"","status":0}

### Descomposición modular
**Clave** `modularidad`
**Definición** La descomposición modular divide el programa en tareas con nombres e interfaces que permiten leerlas y probarlas por separado.
**Búsqueda** modularidad Java, separar métodos, descomposición, responsabilidades
**Para recordar** Separa los cálculos de la impresión para poder comprobar el resultado del cálculo directamente.
**Ver también** `metodos/definicion`, `operadores/ternario`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4

#### Separa subtotal, envío y presentación en un cálculo de pedido
**Clave** `ejemplo`
**Objetivo** Separa subtotal, envío y presentación en un cálculo de pedido.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    static int subtotal(int cantidad, int precio) {
        return cantidad * precio;
    }

    static int envio(int subtotal) {
        return subtotal >= 30 ? 0 : 5;
    }

    public static void main(String[] args) {
        int importe = subtotal(4, 6);
        System.out.println(importe + envio(importe));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"29\n","stderr":"","status":0}

## Cadenas de texto
**Clave** `cadenas`

### Definición
**Clave** `definicion`
**Definición** Una cadena es un objeto `String` que representa texto. Una vez creado el objeto, su contenido permanece igual.
**Búsqueda** String Java, cadenas de texto, java.lang.String, inmutabilidad, toUpperCase
**Para recordar** Guarda el valor devuelto si necesitas el texto transformado. La variable original sigue apuntando a la cadena inicial.
**Ver también** `cadenas/equals`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Transformar una cadena y conservar el original
**Clave** `conservar-original`
**Objetivo** Guarda el resultado de convertir el texto a mayúsculas y muestra ambos valores.
**Requisitos** JDK 21 de referencia. El código usa la biblioteca estándar de Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        String original = "Java";
        String mayusculas = original.toUpperCase(Locale.ROOT);
        System.out.println(original);
        System.out.println(mayusculas);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Java\nJAVA\n","stderr":"","status":0}

### String e inmutabilidad
**Clave** `string`
**Definición** Una vez creada, una instancia de String conserva su contenido. Las operaciones que producen texto devuelven un valor que puedes asignar a una variable.
**Búsqueda** inmutabilidad String, String Java, referencia String, cambiar texto
**Para recordar** Reasignar una variable de tipo String cambia a qué cadena apunta esa variable. Otras referencias siguen apuntando a la cadena anterior.
**Ver también** `cadenas/definicion`, `cadenas/reemplazo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Conserva un alias al reasignar una variable de texto
**Clave** `ejemplo`
**Objetivo** Conserva un alias al reasignar una variable de texto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String estado = "nuevo";
        String anterior = estado;
        estado = estado.replace("nuevo", "enviado");
        System.out.println(anterior);
        System.out.println(estado);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"nuevo\nenviado\n","stderr":"","status":0}

### Concatenación
**Clave** `concatenacion`
**Definición** Cuando uno de los operandos de + es String, Java convierte el otro a texto y concatena. La agrupación de + es de izquierda a derecha.
**Búsqueda** concatenar Java, concatenación String, operador + con String, unir texto
**Para recordar** Usa paréntesis para calcular una suma antes de incorporarla a una cadena.
**Ver también** `operadores/precedencia`, `cadenas/string-builder`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.18.1

#### Compara concatenar cifras con insertar el total de una suma
**Clave** `ejemplo`
**Objetivo** Compara concatenar cifras con insertar el total de una suma.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Total " + 2 + 3);
        System.out.println("Total " + (2 + 3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Total 23\nTotal 5\n","stderr":"","status":0}

### length, charAt y codePoints
**Clave** `longitud-caracteres`
**Definición** length y charAt cuentan o acceden a unidades UTF-16. codePoints recorre valores de código Unicode y combina los pares sustitutos válidos.
**Búsqueda** String.length, charAt, codePoints, Unicode Java, UTF-16, puntos de código
**Para recordar** Un punto de código puede ocupar dos posiciones de char. Si necesitas contar lo que una persona percibe como un carácter, considera también los grupos de grafemas.
**Ver también** `tipos-variables/boolean-char`, `cadenas/substring`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Compara unidades UTF-16 y puntos de código en texto con un símbolo suplementario
**Clave** `ejemplo`
**Objetivo** Compara unidades UTF-16 y puntos de código en texto con un símbolo suplementario.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String texto = "A🦫";
        System.out.println(texto.length());
        System.out.println(texto.charAt(0));
        System.out.println(texto.codePoints().count());
        System.out.println(texto.codePointAt(1));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\nA\n2\n129451\n","stderr":"","status":0}

### equals y equalsIgnoreCase
**Clave** `equals`
**Definición** `String.equals(Object)` compara el contenido. `equalsIgnoreCase(String)` compara las cadenas sin distinguir mayúsculas y minúsculas según las reglas del método.
**Búsqueda** String.equals, equals, equalsIgnoreCase, comparar cadenas, ==, identidad, igualdad por contenido
**Para recordar** Usa `equals` para comprobar el contenido de dos cadenas. Entre referencias, `==` comprueba si ambas apuntan al mismo objeto.
**Nota** El ejemplo crea dos instancias para que la diferencia sea observable. Si el receptor puede ser `null`, usa `Objects.equals(a, b)` para comparar contenido sin llamar a un método sobre esa referencia. Para comparaciones lingüísticas usa `Collator` con la configuración regional correspondiente.
**Ver también** `cadenas/definicion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21.3

#### Identidad frente a contenido
**Clave** `identidad-contenido`
**Objetivo** Compara dos instancias distintas que contienen el mismo texto.
**Requisitos** JDK 21 de referencia. El código usa la biblioteca estándar de Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String primera = new String("Java");
        String segunda = new String("Java");
        System.out.println(primera == segunda);
        System.out.println(primera.equals(segunda));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"false\ntrue\n","stderr":"","status":0}

### compareTo
**Clave** `compare-to`
**Definición** String.compareTo compara cadenas en orden lexicográfico según sus unidades UTF-16. Devuelve un número negativo, cero o uno positivo.
**Búsqueda** compareTo Java, orden lexicográfico, comparar cadenas por orden, Collator
**Para recordar** Comprueba el signo, porque el resultado puede tener cualquier magnitud. Usa Collator si necesitas orden lingüístico.
**Ver también** `cadenas/equals`, `arrays/orden-busqueda`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Compara dos códigos y comprueba cuándo coinciden
**Clave** `ejemplo`
**Objetivo** Compara dos códigos y comprueba cuándo coinciden.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.signum("L12".compareTo("L2")));
        System.out.println("L2".compareTo("L2"));
        System.out.println(Integer.signum("L2".compareTo("L12")));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"-1\n0\n1\n","stderr":"","status":0}

### substring
**Clave** `substring`
**Definición** substring obtiene una parte de la cadena. Incluye el índice inicial y excluye el final.
**Búsqueda** substring Java, subcadena, segmento, rango cadena, índice final excluido
**Para recordar** Verifica que 0 <= inicio <= fin <= length. Igualar inicio y fin devuelve la cadena vacía.
**Ver también** `cadenas/longitud-caracteres`, `cadenas/busqueda`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Separa el código y el número de una referencia
**Clave** `ejemplo`
**Objetivo** Separa el código y el número de una referencia.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String referencia = "MX-007";
        System.out.println(referencia.substring(0, 2));
        System.out.println(referencia.substring(3));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"MX\n007\n","stderr":"","status":0}

### indexOf y contains
**Clave** `busqueda`
**Definición** indexOf encuentra la primera posición y devuelve -1 si el texto está ausente. contains indica si existe sin devolver la posición.
**Búsqueda** indexOf, contains, buscar en String, texto contiene, primera aparición Java
**Para recordar** Usa indexOf cuando necesites cortar a partir de una coincidencia. Comprueba -1 antes de usar el índice.
**Ver también** `cadenas/substring`, `cadenas/prefijo-sufijo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Localiza el separador y comprueba un texto ausente
**Clave** `ejemplo`
**Objetivo** Localiza el separador y comprueba un texto ausente.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String pedido = "MX:008";
        System.out.println(pedido.indexOf(":"));
        System.out.println(pedido.indexOf("/"));
        System.out.println(pedido.contains("008"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"2\n-1\ntrue\n","stderr":"","status":0}

### startsWith y endsWith
**Clave** `prefijo-sufijo`
**Definición** startsWith comprueba el texto inicial y endsWith comprueba el texto final. Las dos comparaciones distinguen mayúsculas y minúsculas.
**Búsqueda** startsWith, endsWith, prefijo, sufijo, extensión archivo Java
**Para recordar** Incluye el punto al comprobar una extensión. Normaliza el caso con Locale.ROOT si el criterio admite mayúsculas.
**Ver también** `cadenas/equals`, `cadenas/busqueda`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Identifica el nombre de un reporte sin distinguir el caso de la extensión
**Clave** `ejemplo`
**Objetivo** Identifica el nombre de un reporte sin distinguir el caso de la extensión.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        String archivo = "reporte-enero.CSV";
        System.out.println(archivo.startsWith("reporte-"));
        System.out.println(archivo.endsWith(".csv"));
        System.out.println(archivo.toLowerCase(Locale.ROOT).endsWith(".csv"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"true\nfalse\ntrue\n","stderr":"","status":0}

### replace y replaceAll
**Clave** `reemplazo`
**Definición** replace interpreta el texto buscado literalmente. replaceAll interpreta el primer argumento como una expresión regular y reconoce referencias a grupos en el reemplazo.
**Búsqueda** replace Java, replaceAll, reemplazo literal, reemplazar texto, regex reemplazo
**Para recordar** Para sustituir un punto literal usa replace. El patrón . de replaceAll representa casi cualquier carácter.
**Ver también** `cadenas/string`, `cadenas/regex`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Cambia puntos literales y oculta secuencias de dígitos
**Clave** `ejemplo`
**Objetivo** Cambia puntos literales y oculta secuencias de dígitos.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String codigo = "MX.12.05";
        System.out.println(codigo.replace(".", "-"));
        System.out.println(codigo.replaceAll("\\d+", "#"));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"MX-12-05\nMX.#.#\n","stderr":"","status":0}

### strip, trim y isBlank
**Clave** `espacios`
**Definición** trim quita unidades de código menores o iguales que U+0020 en los bordes. Desde Java 11, strip e isBlank usan la noción de espacio de Character.isWhitespace.
**Búsqueda** trim, strip, isBlank, limpiar cadena, espacios Unicode, Java 11
**Para recordar** Usa strip para recortar los espacios reconocidos por Character.isWhitespace. isBlank también devuelve true para la cadena vacía.
**Ver también** `cadenas/longitud-caracteres`, `consola/parseo`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Compara trim y strip ante EM SPACE y reconoce una cadena en blanco
**Clave** `ejemplo`
**Objetivo** Compara trim y strip ante EM SPACE y reconoce una cadena en blanco.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 11.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 11
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String texto = "\u2003Java\u2003";
        System.out.println(texto.trim().length());
        System.out.println(texto.strip());
        System.out.println("\u2003\t".isBlank());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"6\nJava\ntrue\n","stderr":"","status":0}

### split y join
**Clave** `split-join`
**Definición** split separa una cadena usando una expresión regular. String.join une valores con un separador literal.
**Búsqueda** String.split, String.join, dividir cadena, unir cadenas, campos vacíos
**Para recordar** Si los campos vacíos al final son significativos, llama a split con un límite negativo.
**Nota** Si el delimitador contiene caracteres especiales de regex, escápalo o usa Pattern.quote. El ejemplo trabaja con texto simple delimitado por comas.
**Ver también** `cadenas/regex`, `arrays/creacion`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html

#### Separa una fila delimitada y conserva el último campo vacío
**Clave** `ejemplo`
**Objetivo** Separa una fila delimitada y conserva el último campo vacío.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String fila = "Ana,3,";
        String[] campos = fila.split(",", -1);
        System.out.println(campos.length);
        System.out.println(String.join("|", campos));
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"3\nAna|3|\n","stderr":"","status":0}

### StringBuilder
**Clave** `string-builder`
**Definición** StringBuilder acumula texto mutable. append agrega contenido y toString crea un String con el contenido actual.
**Búsqueda** StringBuilder, append, toString, concatenar en bucle, texto mutable Java
**Para recordar** Usa un constructor de cadenas cuando agregues partes repetidamente y llama a toString cuando termines.
**Ver también** `cadenas/concatenacion`, `cadenas/split-join`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html

#### Construye una lista de códigos con un separador entre valores
**Clave** `ejemplo`
**Objetivo** Construye una lista de códigos con un separador entre valores.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        StringBuilder lista = new StringBuilder();
        for (int codigo : new int[]{4, 8, 15}) {
            if (lista.length() > 0) {
                lista.append(" / ");
            }
            lista.append(codigo);
        }
        System.out.println(lista.toString());
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"4 / 8 / 15\n","stderr":"","status":0}

### Text blocks
**Clave** `text-blocks`
**Definición** Un bloque de texto, disponible desde Java 15, escribe una cadena en varias líneas. El compilador quita la indentación incidental.
**Búsqueda** text blocks, bloques de texto Java, comillas triples, cadenas multilínea, Java 15
**Para recordar** La posición del delimitador de cierre influye en la indentación y en el salto de línea final. Verifica los espacios si el formato importa.
**Ver también** `cadenas/espacios`, `cadenas/definicion`
**Referencia** https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.6

#### Conserva dos espacios relativos dentro de un bloque de texto
**Clave** `ejemplo`
**Objetivo** Conserva dos espacios relativos dentro de un bloque de texto.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 15.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 15
**Dependencias** []
**Tipo de resultado** `salida`

```java
public class Main {
    public static void main(String[] args) {
        String reporte = """
                Pedido
                  Listo
                """;
        System.out.print(reporte);
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"Pedido\n  Listo\n","stderr":"","status":0}

### Pattern y Matcher
**Clave** `regex`
**Definición** Pattern compila una expresión regular. Un Matcher permite recorrer las coincidencias de un texto y extraer grupos.
**Búsqueda** regex Java, expresión regular, Pattern, Matcher, find, matches, grupos
**Para recordar** Usa find para localizar partes de una cadena y matches si el patrón debe cubrirla entera. Duplica la barra invertida cuando la escribas en un literal String.
**Ver también** `cadenas/reemplazo`, `cadenas/split-join`
**Referencia** https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/regex/Matcher.html

#### Extrae los números de dos códigos dentro de una frase
**Clave** `ejemplo`
**Objetivo** Extrae los números de dos códigos dentro de una frase.
**Requisitos** JDK 21 de referencia. Versión mínima de este código: Java 8.
**Perfil** `java-local`
**Archivo** `Main.java`
**Clase principal** `Main`
**Java mínimo** 8
**Dependencias** []
**Tipo de resultado** `salida`

```java
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        Pattern patron = Pattern.compile("L-(\\d{2})");
        Matcher codigos = patron.matcher("L-07 y L-23");
        while (codigos.find()) {
            System.out.println(codigos.group(1));
        }
    }
}
```

```bash
javac --release 21 -encoding UTF-8 Main.java
java Main
```

**Resultado esperado** {"stdout":"07\n23\n","stderr":"","status":0}

## Fuentes

- [Especificación del lenguaje Java SE 21](https://docs.oracle.com/javase/specs/jls/se21/html/index.html)
- [API de Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)
- [Herramientas del JDK 21](https://docs.oracle.com/en/java/javase/21/docs/specs/man/index.html)
- [Guía de instalación del JDK 21](https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html)
