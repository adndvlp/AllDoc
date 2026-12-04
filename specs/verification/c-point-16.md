# C · Punto 16. Verificación de publicación

Las 265 recetas incluyen instrucciones para el entorno propio. El registro de práctica habilita 96 con browsercc 0.1.1, Clang 20.1.2 y destino WASI en modo C17. C23 y los ejemplos que requieren hilos o APIs nativas conservan su perfil de compilación local. Los 14 proyectos ZIP y los cuatro datos descargables se cotejan con la fuente del temario. [SDD](../c-sdd.md) · [Apuntes](../c.md) · [Registro del editor](../../src/practice/adapters/c/examples.ts)

| Bloque | Grupos | Fichas | Recetas | Editor y entorno propio | Solo entorno propio |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · Fundamentos y control | 6 | 68 | 70 | 7 | 63 |
| B · Funciones, punteros y entrada | 5 | 60 | 60 | 16 | 44 |
| C · Tipos agregados, memoria, archivos y biblioteca | 4 | 51 | 51 | 31 | 20 |
| D · Preprocesador, compilación y depuración | 3 | 32 | 34 | 8 | 26 |
| E · Algoritmos, estructuras y proyectos | 3 | 28 | 28 | 26 | 2 |
| F · C moderno, concurrencia y plataformas | 2 | 22 | 22 | 8 | 14 |
| **Total** | **23** | **261** | **265** | **96** | **169** |

## Evidencia

- La prueba de integración falló al detectar que CI omitía la auditoría del HTML y que la suite de despliegue carecía de Clang 19. Después pasaron las 29 pruebas dirigidas de publicación, navegación, editor y compilador. La auditoría rechazó mutaciones en rutas, descargas, acciones de práctica, cabeceras y bytes de respuesta. [Pruebas](../../tests/c-publication.test.mjs)
- `npm run prepare:c -- --check` cotejó 261 fichas. Pasaron `npm run typecheck` y `npm run typecheck:tests`. Una ejecución local de la auditoría del runtime comprobó 23 archivos, incluidas las tres partes binarias, con la distribución de C preparada y un iframe de prueba. La compilación local del runtime completo se detuvo por `ENOSPC`.
- El commit `d69c486` aprobó el build del sitio, C23 y las recetas Linux con Clang 19, Win32 con MSVC y la suite de interfaz que precedió a este punto. El ensayo del motor del commit `48396e9` aprobó la matriz de Chromium, Firefox y WebKit con las 96 recetas. [CI de apuntes y Win32](https://github.com/adndvlp/AllDoc/actions/runs/47255042427) · [Ensayo del motor](https://github.com/adndvlp/AllDoc/actions/runs/47253495500)
- El CI de apuntes reutiliza su build para auditar las rutas, los enlaces y las descargas. Playwright descubre 70 casos en siete tamaños, incluidos catálogo, búsqueda, favoritos y recientes. [CI de apuntes](../../.github/workflows/c-docs.yml)
- Un push con `[deploy]` ejecuta las pruebas de código, tipos y los casos reales C-01 y C-02 junto con las regresiones de otros motores. Antes de publicar, audita el sitio estático y la integridad y políticas del runtime. Después comprueba las fichas de literales C23 e inventario, el ZIP, el iframe, los Workers y los fragmentos del compilador servidos por Cloudflare. [Workflow de despliegue](../../.github/workflows/deploy.yml) · [Auditoría de C](../../scripts/verify-c-publication.mjs)
- El commit `ec4b377` aprobó las 22 comprobaciones en Firefox y WebKit, compiló el sitio y el entorno de práctica, y los publicó en Cloudflare. El chequeo posterior confirmó las fichas de literales C23 e inventario, el ZIP y los activos reales del compilador. Con esta corrida se cierra el punto 16. [Corrida de publicación](https://github.com/adndvlp/AllDoc/actions/runs/47263357035/job/144808012804) · [C en AllDoc](https://alldoc-dmo.pages.dev/apuntes/lenguajes/c/introduccion/definicion)
