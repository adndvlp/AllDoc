---
titulo: Dashboards y aplicaciones
orden: 10
busqueda:
  - Shiny
  - dashboard
  - ui
  - server
plantilla: curso
---

## Explicación

Shiny conecta entradas de usuario con resultados reactivos en aplicaciones web de R.

## Ejemplo [1] · Crear una aplicación mínima

```r
ui <- shiny::fluidPage(shiny::numericInput("monto", "Monto", 100), shiny::textOutput("total"))
server <- function(input, output) {
  output$total <- shiny::renderText(input$monto * 2)
}
app <- shiny::shinyApp(ui, server)
# shiny::runApp(app)
```

renderText depende de input$monto. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Al ejecutar la app, la entrada 100 muestra 200; al cambiarla a 150 muestra 300.

## Para recordar

Los resultados reactivos se recalculan cuando cambian sus dependencias.

## Nota

Requiere shiny; ejecutar la última llamada abre un servicio local.
