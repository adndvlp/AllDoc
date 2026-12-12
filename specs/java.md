# Java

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

## Fuentes

- [API de String en Java SE 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
- [Identidad de referencias en la especificación de Java SE 21](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21.3)
