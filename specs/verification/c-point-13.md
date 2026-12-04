# C · Punto 13. Algoritmos y estructuras de datos

El bloque E añade 24 fichas y 24 recetas C17. C suma 235 fichas. Cada receta tiene comandos locales y puede abrirse en el editor de práctica. [Apuntes](../c.md) · [Secuencia del SDD](../c-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo | Fichas | Casos comprobados |
| --- | ---: | --- |
| Algoritmos | 10 | Búsqueda sobre datos vacíos, valores ausentes y duplicados. Ordenación con empates, datos invertidos y arreglos de longitud impar. Comparación de operaciones y producto de matrices rectangulares. |
| Estructuras de datos | 14 | Crecimiento del vector, liberación de listas y árboles, pila llena, reutilización de una cola circular, colisiones y sondeo con la tabla llena. |

## Verificación

- Rojo. Cinco pruebas fallaron por la ausencia de las dos categorías, sus recetas, sus rutas y las entradas de búsqueda.
- Verde. Apple Clang 21.0.0 compiló y ejecutó las 24 recetas en modo C17. Pasaron los casos adicionales de búsqueda y las compilaciones con `-O2` de mergesort y quicksort. ASan y UBSan pasaron en macOS ARM64. La detección de fugas de ASan está habilitada en el recorrido de Linux.
- Pasaron las 36 pruebas dirigidas de C, los tipos de aplicación y de pruebas, y el cotejo de las 235 fichas generadas.
- La sonda `npm run probe:c:browser -- --smoke --recipes` compiló y ejecutó las 86 recetas acreditadas, incluidas las 24 nuevas, en Chromium 159.0.8154.6. Los recursos de arranque se entregaron mediante interceptación local. Hubo cero peticiones tras bloquear la red.
- El CI de C verifica las recetas nativas, la navegación hasta Tabla hash y las capturas de Lenguajes. La compilación completa del sitio y la matriz de Firefox y WebKit quedan para GitHub Actions. [Verificar apuntes de C](../../.github/workflows/c-docs.yml) · [Medir C en navegador](../../.github/workflows/c-browser-probe.yml)
