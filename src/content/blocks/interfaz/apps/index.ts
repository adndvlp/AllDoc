import type {App} from '../validate.ts';
import {excel} from './excel.ts';
import {googleSheets} from './google-sheets.ts';
import {googleSheetsRangosConNombre} from './google-sheets-rangos-con-nombre.ts';
import {googleSheetsMenu} from './google-sheets-menu.ts';
import {googleSheetsConfiguracion} from './google-sheets-configuracion.ts';
import {googleSheetsMonedas} from './google-sheets-monedas.ts';
import {googleSheetsResumen} from './google-sheets-resumen.ts';
import {excelMenu} from './excel-menu.ts';
import {excelMoverGrafico} from './excel-mover-grafico.ts';
import {excelMoverOCopiar} from './excel-mover-o-copiar.ts';
import {excelPegadoEspecial} from './excel-pegado-especial.ts';
import {excelBuscarYReemplazar} from './excel-buscar-y-reemplazar.ts';
import {excelCrearTabla} from './excel-crear-tabla.ts';
import {excelDisenoDeTabla} from './excel-diseno-de-tabla.ts';
import {excelFiltro} from './excel-filtro.ts';
import {excelAutofiltroPersonalizado} from './excel-autofiltro-personalizado.ts';
import {excelDiezMejores} from './excel-diez-mejores.ts';
import {excelOrdenar} from './excel-ordenar.ts';
import {excelFiltroAvanzado} from './excel-filtro-avanzado.ts';
import {excelAdvertenciaAlOrdenar} from './excel-advertencia-al-ordenar.ts';
import {excelQuitarDuplicados} from './excel-quitar-duplicados.ts';
import {excelTextoEnColumnas} from './excel-texto-en-columnas.ts';
import {excelValidacionDeDatos} from './excel-validacion-de-datos.ts';
import {excelAvisoDeValidacion} from './excel-aviso-de-validacion.ts';
import {excelListaEnCelda} from './excel-lista-en-celda.ts';
import {excelReglaParaResaltar} from './excel-regla-para-resaltar.ts';
import {excelNuevaReglaDeFormato} from './excel-nueva-regla-de-formato.ts';
import {excelAdministradorDeReglas} from './excel-administrador-de-reglas.ts';
import {excelCrearTablaDinamica} from './excel-crear-tabla-dinamica.ts';
import {excelCamposDeTablaDinamica} from './excel-campos-de-tabla-dinamica.ts';
import {excelMenuContextual} from './excel-menu-contextual.ts';
import {excelAgrupar} from './excel-agrupar.ts';
import {excelCampoCalculado} from './excel-campo-calculado.ts';
import {excelInsertarSegmentacion} from './excel-insertar-segmentacion.ts';
import {excelSegmentacion} from './excel-segmentacion.ts';
import {excelEscalaDeTiempo} from './excel-escala-de-tiempo.ts';
import {excelInsertarGrafico} from './excel-insertar-grafico.ts';
import {excelElementosDeGrafico} from './excel-elementos-de-grafico.ts';
import {excelPanelDeFormato} from './excel-panel-de-formato.ts';
import {excelCrearMinigraficos} from './excel-crear-minigraficos.ts';
import {excelComplementos} from './excel-complementos.ts';
import {excelAnalisisDeDatos} from './excel-analisis-de-datos.ts';
import {excelRegresion} from './excel-regresion.ts';
import {excelGuardarComo} from './excel-guardar-como.ts';
import {excelImportarTexto} from './excel-importar-texto.ts';
import {excelNavegador} from './excel-navegador.ts';
import {excelConsultasYConexiones} from './excel-consultas-y-conexiones.ts';
import {excelOrigenDeDatos} from './excel-origen-de-datos.ts';
import {excelConectarBaseDeDatos} from './excel-conectar-base-de-datos.ts';
import {excelEditorDePowerQuery} from './excel-editor-de-power-query.ts';
import {excelTipoConConfiguracionRegional} from './excel-tipo-con-configuracion-regional.ts';
import {excelFiltrarFilas} from './excel-filtrar-filas.ts';
import {excelColumnaPersonalizada} from './excel-columna-personalizada.ts';
import {excelColumnaCondicional} from './excel-columna-condicional.ts';
import {excelReemplazarValores} from './excel-reemplazar-valores.ts';
import {excelAgruparPor} from './excel-agrupar-por.ts';
import {excelCombinarConsultas} from './excel-combinar-consultas.ts';
import {excelAnexar} from './excel-anexar.ts';
import {excelColumnaDinamica} from './excel-columna-dinamica.ts';
import {excelEditorAvanzado} from './excel-editor-avanzado.ts';
import {excelAdministrarParametros} from './excel-administrar-parametros.ts';
import {excelImportarDatos} from './excel-importar-datos.ts';
import {excelPowerPivot} from './excel-power-pivot.ts';
import {excelCrearRelacion} from './excel-crear-relacion.ts';
import {excelAdministrarRelaciones} from './excel-administrar-relaciones.ts';
import {excelConfiguracionDeCampoDeValor} from './excel-configuracion-de-campo-de-valor.ts';
import {excelMedida} from './excel-medida.ts';
import {excelTarjeta} from './excel-tarjeta.ts';
import {excelTablero} from './excel-tablero.ts';
import {excelConexionesDeInforme} from './excel-conexiones-de-informe.ts';
import {excelBuscarObjetivo} from './excel-buscar-objetivo.ts';
import {excelEstadoDeLaBusqueda} from './excel-estado-de-la-busqueda.ts';
import {excelAdministradorDeEscenarios} from './excel-administrador-de-escenarios.ts';
import {excelAgregarEscenario} from './excel-agregar-escenario.ts';
import {excelValoresDelEscenario} from './excel-valores-del-escenario.ts';
import {excelResumenDelEscenario} from './excel-resumen-del-escenario.ts';
import {excelTablaDeDatos} from './excel-tabla-de-datos.ts';
import {excelSolver} from './excel-solver.ts';
import {excelAgregarRestriccion} from './excel-agregar-restriccion.ts';
import {excelResultadosDeSolver} from './excel-resultados-de-solver.ts';
import {excelEvaluarFormula} from './excel-evaluar-formula.ts';
import {excelFormatoDeCeldas} from './excel-formato-de-celdas.ts';
import {excelProtegerHoja} from './excel-proteger-hoja.ts';
import {excelProtegerEstructura} from './excel-proteger-estructura.ts';
import {excelContrasena} from './excel-contrasena.ts';
import {excelInformacion} from './excel-informacion.ts';
import {excelCompartir} from './excel-compartir.ts';
import {excelComentario} from './excel-comentario.ts';
import {excelHistorialDeVersiones} from './excel-historial-de-versiones.ts';
import {excelVinculosDeLibro} from './excel-vinculos-de-libro.ts';
import {excelComprobacionDeErrores} from './excel-comprobacion-de-errores.ts';
import {excelAviso} from './excel-aviso.ts';
import {excelGrabarMacro} from './excel-grabar-macro.ts';
import {excelMacro} from './excel-macro.ts';
import {excelBarraDeMensajes} from './excel-barra-de-mensajes.ts';
import {excelEditorDeVba} from './excel-editor-de-vba.ts';
import {excelDisenadorDeFormularios} from './excel-disenador-de-formularios.ts';
import {excelFormulario} from './excel-formulario.ts';
import {excelGrabarAcciones} from './excel-grabar-acciones.ts';
import {excelScript} from './excel-script.ts';
import {excelEditorDeCodigo} from './excel-editor-de-codigo.ts';
import {powerAutomateCrearFlujo} from './power-automate-crear-flujo.ts';
import {powerAutomateFlujo} from './power-automate-flujo.ts';
import {powerAutomateEjecutarScript} from './power-automate-ejecutar-script.ts';
import {powerAutomatePeriodicidad} from './power-automate-periodicidad.ts';

// Cada aplicación se registra cuando su tecnología entra en la reescritura (specs/contenido/07-didactica.md §6).
export const apps: ReadonlyMap<string, App> = new Map([[excel.id, excel], [excelMoverOCopiar.id, excelMoverOCopiar], [excelMoverGrafico.id, excelMoverGrafico], [excelMenu.id, excelMenu],
  [excelPegadoEspecial.id, excelPegadoEspecial], [excelBuscarYReemplazar.id, excelBuscarYReemplazar],
  [excelCrearTabla.id, excelCrearTabla], [excelDisenoDeTabla.id, excelDisenoDeTabla],
  [excelFiltro.id, excelFiltro], [excelAutofiltroPersonalizado.id, excelAutofiltroPersonalizado], [excelDiezMejores.id, excelDiezMejores],
  [excelOrdenar.id, excelOrdenar], [excelFiltroAvanzado.id, excelFiltroAvanzado], [excelAdvertenciaAlOrdenar.id, excelAdvertenciaAlOrdenar],
  [excelQuitarDuplicados.id, excelQuitarDuplicados], [excelTextoEnColumnas.id, excelTextoEnColumnas],
  [excelValidacionDeDatos.id, excelValidacionDeDatos], [excelAvisoDeValidacion.id, excelAvisoDeValidacion], [excelListaEnCelda.id, excelListaEnCelda],
  [excelReglaParaResaltar.id, excelReglaParaResaltar], [excelNuevaReglaDeFormato.id, excelNuevaReglaDeFormato], [excelAdministradorDeReglas.id, excelAdministradorDeReglas],
  [excelCrearTablaDinamica.id, excelCrearTablaDinamica], [excelCamposDeTablaDinamica.id, excelCamposDeTablaDinamica], [excelMenuContextual.id, excelMenuContextual],
  [excelAgrupar.id, excelAgrupar], [excelCampoCalculado.id, excelCampoCalculado],
  [excelInsertarSegmentacion.id, excelInsertarSegmentacion], [excelSegmentacion.id, excelSegmentacion], [excelEscalaDeTiempo.id, excelEscalaDeTiempo],
  [excelInsertarGrafico.id, excelInsertarGrafico], [excelElementosDeGrafico.id, excelElementosDeGrafico], [excelPanelDeFormato.id, excelPanelDeFormato],
  [excelCrearMinigraficos.id, excelCrearMinigraficos], [excelComplementos.id, excelComplementos],
  [excelAnalisisDeDatos.id, excelAnalisisDeDatos], [excelRegresion.id, excelRegresion],
  [excelGuardarComo.id, excelGuardarComo], [excelImportarTexto.id, excelImportarTexto], [excelNavegador.id, excelNavegador], [excelConsultasYConexiones.id, excelConsultasYConexiones],
  [excelOrigenDeDatos.id, excelOrigenDeDatos], [excelConectarBaseDeDatos.id, excelConectarBaseDeDatos], [excelEditorDePowerQuery.id, excelEditorDePowerQuery],
  [excelTipoConConfiguracionRegional.id, excelTipoConConfiguracionRegional], [excelFiltrarFilas.id, excelFiltrarFilas],
  [excelColumnaPersonalizada.id, excelColumnaPersonalizada], [excelColumnaCondicional.id, excelColumnaCondicional],
  [excelReemplazarValores.id, excelReemplazarValores], [excelAgruparPor.id, excelAgruparPor], [excelCombinarConsultas.id, excelCombinarConsultas],
  [excelAnexar.id, excelAnexar], [excelColumnaDinamica.id, excelColumnaDinamica], [excelEditorAvanzado.id, excelEditorAvanzado],
  [excelAdministrarParametros.id, excelAdministrarParametros], [excelImportarDatos.id, excelImportarDatos],
  [excelPowerPivot.id, excelPowerPivot], [excelCrearRelacion.id, excelCrearRelacion], [excelAdministrarRelaciones.id, excelAdministrarRelaciones],
  [excelConfiguracionDeCampoDeValor.id, excelConfiguracionDeCampoDeValor], [excelMedida.id, excelMedida],
  [excelTarjeta.id, excelTarjeta], [excelTablero.id, excelTablero], [excelConexionesDeInforme.id, excelConexionesDeInforme],
  [excelBuscarObjetivo.id, excelBuscarObjetivo], [excelEstadoDeLaBusqueda.id, excelEstadoDeLaBusqueda], [excelAdministradorDeEscenarios.id, excelAdministradorDeEscenarios],
  [excelAgregarEscenario.id, excelAgregarEscenario], [excelValoresDelEscenario.id, excelValoresDelEscenario], [excelResumenDelEscenario.id, excelResumenDelEscenario], [excelTablaDeDatos.id, excelTablaDeDatos],
  [excelSolver.id, excelSolver], [excelAgregarRestriccion.id, excelAgregarRestriccion], [excelResultadosDeSolver.id, excelResultadosDeSolver],
  [excelEvaluarFormula.id, excelEvaluarFormula], [excelComprobacionDeErrores.id, excelComprobacionDeErrores], [excelAviso.id, excelAviso],
  [excelFormatoDeCeldas.id, excelFormatoDeCeldas], [excelProtegerHoja.id, excelProtegerHoja], [excelProtegerEstructura.id, excelProtegerEstructura], [excelContrasena.id, excelContrasena],
  [excelInformacion.id, excelInformacion], [excelCompartir.id, excelCompartir], [excelComentario.id, excelComentario],
  [excelHistorialDeVersiones.id, excelHistorialDeVersiones], [excelVinculosDeLibro.id, excelVinculosDeLibro],
  [excelGrabarMacro.id, excelGrabarMacro], [excelMacro.id, excelMacro], [excelBarraDeMensajes.id, excelBarraDeMensajes],
  [excelEditorDeVba.id, excelEditorDeVba], [excelDisenadorDeFormularios.id, excelDisenadorDeFormularios], [excelFormulario.id, excelFormulario],
  [excelGrabarAcciones.id, excelGrabarAcciones], [excelScript.id, excelScript], [excelEditorDeCodigo.id, excelEditorDeCodigo],
  [googleSheets.id, googleSheets], [googleSheetsRangosConNombre.id, googleSheetsRangosConNombre],
  [googleSheetsMenu.id, googleSheetsMenu], [googleSheetsConfiguracion.id, googleSheetsConfiguracion], [googleSheetsMonedas.id, googleSheetsMonedas], [googleSheetsResumen.id, googleSheetsResumen],
  [powerAutomateCrearFlujo.id, powerAutomateCrearFlujo], [powerAutomateFlujo.id, powerAutomateFlujo], [powerAutomateEjecutarScript.id, powerAutomateEjecutarScript], [powerAutomatePeriodicidad.id, powerAutomatePeriodicidad]]);
