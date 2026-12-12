import {lazy, Suspense, useCallback,useEffect, useId, useMemo, useRef, useState, type ComponentType} from 'react';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import {usePractice} from '../PracticeProvider';
import {useSearch} from '../SearchProvider';
import Icon from '../Icon';
import {practiceSurface,type PracticeLayout} from '@site/src/practice/layout';
import {canExecutePractice} from '@site/src/practice/interaction';
import {isAsmArmLanguage} from '@site/src/practice/adapters/asm-arm/environment';
import {isCFileDataset} from '@site/src/practice/adapters/c/environment';
import {isGoFileDataset} from '@site/src/practice/adapters/go/environment';
import {goEnvironment} from '@site/src/practice/adapters/go/environment';
import type {RunRequest, Workspace} from '@site/src/practice/contracts';
import type {EditorLocation} from '@site/src/practice/editor-driver';
import type {PracticeDataset} from '@site/src/practice/datasets/types';
import {hasOtherModal, openExclusiveModal, suspendDialogEvent} from '@site/src/lib/dialog-coordination';
import type Editor from '../PracticeEditor';
import PracticeResults from '../PracticeResults';
import Region from './Region';
import DataInspector from './DataInspector';
import CInputs from './CInputs';
import CFileInspector from './CFileInspector';
import styles from './styles.module.css';

let editorPromise: Promise<{default: typeof Editor}> | undefined;
const loadEditor = () => editorPromise ??= import(/* webpackChunkName: "practice-editor" */ '../PracticeEditor')
  .catch((error) => {editorPromise = undefined; throw error;});
const ExcelWorkbook = lazy(() => import(/* webpackChunkName: "practice-excel" */ '../ExcelWorkbook'));

export default function PracticePanel({layout}: {layout: PracticeLayout}) {
  const practice = usePractice(); const {store: search} = useSearch(); const topics = useNavbarMobileSidebar();
  const spreadsheet = practice.context?.profile.runtimeId === 'ironcalc' ? practice.context.profile.defaultDataset.id : null;
  const c = practice.context?.profile.languageId === 'c';
  const cpp = practice.context?.profile.languageId === 'cpp';
  const csharp = practice.context?.profile.languageId === 'csharp';
  const go = practice.context?.profile.languageId === 'go';
  const compiled = c || cpp || csharp || go;
  const reference = practice.context?.profile.defaultDataset;
  const virtualFiles = reference && (c && isCFileDataset(reference) || go && isGoFileDataset(reference));
  const fileResult = practice.state.events.find(event => event.type === 'c-files');
  const channelOutput = ['rust', 'nasm', 'c', 'cpp', 'csharp', 'go'].includes(practice.context?.profile.languageId ?? '');
  const arm = isAsmArmLanguage(practice.context?.profile.languageId);
  const dialog = useRef<HTMLDialogElement>(null); const programmaticCloses = useRef(0); const suspended = useRef(false);
  const latest = useRef({practice, layout}); latest.current = {practice, layout};
  const previousWorkspace = useRef<Workspace | null>(null);
  const selection = useRef<{id: string; path: string; range: RunRequest['selection']} | null>(null);
  if (practice.state.draft) previousWorkspace.current = practice.state.draft.workspace;
  const workspace = practice.state.draft?.workspace ?? previousWorkspace.current;
  const cProject = c && !!workspace && workspace.id === practice.context?.workspaceKey && workspace.files.length > 1;
  const [EditorComponent, setEditor] = useState<ComponentType<Parameters<typeof Editor>[0]> | null>(null);
  const body=useRef<HTMLDivElement>(null),result=useRef<HTMLDivElement>(null);
  const [surface,setSurface]=useState<'stacked'|'compact'>('compact');
  const [choices,setChoices]=useState<Record<string,Partial<Record<'data'|'input'|'editor'|'results',boolean>>>>({});
  const workspaceKey=practice.context?.workspaceKey??'';
  const linkDiagnostics = (arm || compiled) && workspace?.id === workspaceKey;
  const opened={data:choices[workspaceKey]?.data??(virtualFiles || surface==='stacked'),input:choices[workspaceKey]?.input??!cpp,
    editor:choices[workspaceKey]?.editor??true,results:choices[workspaceKey]?.results??true};
  const choose=(region:'data'|'input'|'editor'|'results',open:boolean)=>setChoices(previous=>({...previous,[workspaceKey]:{...previous[workspaceKey],[region]:open}}));
  const toggleData=useCallback(()=>choose('data',!opened.data),[workspaceKey,opened.data]);
  const runId=practice.state.events[0]?.runId;const lastRun=useRef('');
  const running=practice.state.phase==='running';const hasResults=running||practice.state.events.length>0;
  useEffect(()=>{
    const update=()=>{const rect=body.current?.getBoundingClientRect();if(!rect?.width||!rect.height)return;setSurface(practiceSurface({width:rect.width,height:rect.height,rem:parseFloat(getComputedStyle(document.documentElement).fontSize)}));};
    const observer=new ResizeObserver(update);observer.observe(body.current!);update();return()=>observer.disconnect();
  },[]);
  useEffect(()=>{const identity=workspaceKey+'|'+runId;if(running||(runId&&lastRun.current!==identity)){lastRun.current=identity;choose('results',true);}},[running,runId,workspaceKey]);
  const [editorError, setEditorError] = useState(false); const [attempt, setAttempt] = useState(0);
  const [diagnostic, setDiagnostic] = useState<EditorLocation>();
  const [data, setData] = useState<PracticeDataset | null>(null); const [message, setMessage] = useState<string | null>(null);
  const id = useId(); const openedBefore = useRef(false);
  const codeMenu = useRef<HTMLDetailsElement>(null);
  const closeForState = () => {if (dialog.current?.open) {programmaticCloses.current++; dialog.current.close();}};
  useEffect(() => {
    const menu = codeMenu.current;
    const dismiss = (event: PointerEvent) => {if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;};
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);
  useEffect(() => {if (codeMenu.current) codeMenu.current.open = false;}, [practice.visible, practice.context?.workspaceKey]);
  useEffect(() => {
    if (!practice.state.codeAction || !EditorComponent) return;
    choose('editor',true);
  }, [practice.state.codeAction, EditorComponent]);

  useEffect(() => {
    const element = dialog.current!;
    const reconcile = () => {
      const {practice, layout} = latest.current;
      if (!practice.visible) {suspended.current = false; closeForState(); return;}
      if (layout === 'modal' && hasOtherModal(element)) {suspended.current = true; closeForState(); return;}
      if (suspended.current && document.querySelector('dialog:modal')) return;
      suspended.current = false;
      const modal = layout === 'modal';
      const active = element.contains(document.activeElement) ? document.activeElement as HTMLElement : null;
      if (element.open && element.matches(':modal') !== modal) closeForState();
      if (!element.open) {
        element.parentElement?.querySelector<HTMLButtonElement>('[data-practice-trigger]')?.focus({preventScroll: true});
        if (modal) openExclusiveModal(element);
        else element.show();
        if (openedBefore.current) active?.focus({preventScroll: true});
        openedBefore.current = true;
      }
    };
    reconcile();
  }, [practice.visible, layout]);
  useEffect(() => {
    const element = dialog.current!; let frame = 0;
    const suspend = () => {suspended.current = true; closeForState();};
    const closed = (event: Event) => {
      if (event.target === element || !suspended.current) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!latest.current.practice.visible || document.querySelector('dialog:modal')) return;
        suspended.current = false;
        element.parentElement?.querySelector<HTMLButtonElement>('[data-practice-trigger]')?.focus({preventScroll: true});
        if (latest.current.layout === 'modal') openExclusiveModal(element); else if (!element.open) element.show();
      });
    };
    element.addEventListener(suspendDialogEvent, suspend); document.addEventListener('close', closed, true);
    return () => {cancelAnimationFrame(frame); element.removeEventListener(suspendDialogEvent, suspend); document.removeEventListener('close', closed, true); if (element.open) element.close();};
  }, []);
  useEffect(() => {
    if (!practice.visible || spreadsheet || !workspace || EditorComponent) return;
    let cancelled = false; setEditorError(false);
    void loadEditor().then((module) => {if (!cancelled) setEditor(() => module.default);}, () => {if (!cancelled) setEditorError(true);});
    return () => {cancelled = true;};
  }, [practice.visible, spreadsheet, Boolean(workspace), EditorComponent, attempt]);
  useEffect(() => {
    if (!practice.visible || data || practice.context?.profile.availability==='enabled') return;
    let cancelled = false;
    void import(/* webpackChunkName: "practice-data" */ '@site/src/practice/editor-bootstrap')
      .then(({editorDataset}) => {if (!cancelled) setData(editorDataset);});
    return () => {cancelled = true;};
  }, [practice.visible, data]);
  useEffect(() => {
    if (!practice.visible || layout !== 'modal') return;
    const viewport = window.visualViewport; const element = dialog.current!;
    const update = () => {
      element.style.setProperty('--practice-viewport-height', (viewport?.height ?? innerHeight) + 'px');
      element.style.setProperty('--practice-viewport-offset', (viewport?.offsetTop ?? 0) + 'px');
    };
    update(); viewport?.addEventListener('resize', update); viewport?.addEventListener('scroll', update);
    return () => {viewport?.removeEventListener('resize', update); viewport?.removeEventListener('scroll', update);};
  }, [practice.visible, layout]);

  const label = practice.context?.toolKey === 'analisis-de-datos/sql' ? 'SQL'
    : practice.context?.toolKey === 'analisis-de-datos/pandas' ? 'pandas' : practice.context?.profile.label ?? 'Código';
  const unavailable = practice.context?.profile.availability !== 'enabled';
  const canExecute = canExecutePractice(practice.state, workspace);
  const status = practice.state.draft?.status;
  const saved = status === 'memory' ? 'Guardado en esta sesión' : status === 'conflict' ? 'Copia recuperable guardada' : status === 'dirty' || status === 'saving' ? 'Guardando…' : 'Guardado local';
  const error = practice.error ?? practice.state.error;
  const preparation = cpp || csharp || go ? practice.state.preparation : undefined;
  const schema=useMemo(()=>unavailable&&data?{version:0,entities:data.tables.map(table=>({name:table.name,kind:'table' as const,columns:table.columns,rowCount:table.rows.length,preview:{columns:table.columns,rows:table.rows,truncated:false}}))}:practice.state.schema,[unavailable,data,practice.state.schema]);
  function goToResult(){
    choose('results',true);
    requestAnimationFrame(()=>{if(body.current&&result.current)body.current.scrollTo({top:body.current.scrollTop+result.current.getBoundingClientRect().top-body.current.getBoundingClientRect().top,behavior:'instant'});});
  }
  function goToFiles() {
    choose('data', true);
    requestAnimationFrame(() => {
      const container = body.current;
      const files = container?.querySelector('[data-practice-region="data"]');
      if (!container || !files) return;
      files.querySelector('button')?.focus({preventScroll: true});
      container.scrollTo({top: container.scrollTop + files.getBoundingClientRect().top - container.getBoundingClientRect().top,
        behavior: 'instant'});
    });
  }
  function codeAction(action: () => void | Promise<unknown>) {
    if (codeMenu.current) codeMenu.current.open = false;
    void Promise.resolve().then(action).catch(reason => setMessage(reason instanceof Error ? reason.message : String(reason)));
  }
  return <dialog ref={dialog} id="alldoc-practice-panel" className={styles.panel} data-practice-panel data-layout={layout}
    data-surface={surface} aria-labelledby={id + '-title'} onClose={() => {
      if (programmaticCloses.current) programmaticCloses.current--;
      else if (!suspended.current) practice.collapse();
    }}>
    <div className={styles.frame}>
      <header className={styles.header}>
        <h2 id={id + '-title'}>Práctica <strong>{label}</strong>{practice.context?.profile.id==='sql-sqlite'&&<small className={styles.localEngine}>Motor local: SQLite</small>}</h2>
        <div className={styles.actions}>
          <button type="button" aria-label="Buscar un concepto" onClick={() => {void search.openDialog();}}><Icon name="search" size={18} /></button>
          {topics.shouldRender && <button type="button" aria-label="Abrir temas" onClick={topics.toggle}><svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 4h12M3 9h12M3 14h12" stroke="currentColor" strokeWidth="1.5" /></svg></button>}
          <button type="button" autoFocus aria-label="Volver al apunte" onClick={() => dialog.current?.close()}><Icon name="close" size={19} /></button>
        </div>
      </header>
      <div ref={body} className={styles.body} data-practice-scroll>
      {spreadsheet ? practice.visible && <Suspense fallback={<p className={styles.message} role="status">Cargando el libro…</p>}><ExcelWorkbook key={workspaceKey} datasetId={spreadsheet} /></Suspense> : <>
      {(!channelOutput && !arm || csharp && schema.entities.length > 0) && <DataInspector schema={schema} workspaceKey={workspaceKey}
        open={opened.data} onToggle={toggleData} loading={practice.state.phase==='loading'} originalSeed={csharp}/>}
      {virtualFiles && <CFileInspector key={workspaceKey} seed={practice.state.dataFiles} changes={fileResult?.files}
        previous={!!fileResult && fileResult.revision !== workspace?.revision} loading={practice.state.phase === 'loading'}
        open={opened.data} onToggle={toggleData} />}
      {compiled && workspace?.id === workspaceKey && workspace.input && <Region name="input" label="Entrada del programa"
        open={opened.input} onToggle={() => choose('input', !opened.input)}>
        <CInputs input={workspace.input} onChange={input => {
          if (practice.manager?.getSnapshot().context?.workspaceKey !== workspace.id) return false;
          try {
            practice.manager.editInput(input);
            setMessage(null);
            return true;
          } catch (reason) {
            setMessage(reason instanceof Error ? reason.message : String(reason));
            return false;
          }
        }} />
      </Region>}
      <Region name="editor" label="Editor" open={opened.editor} onToggle={()=>choose('editor',!opened.editor)}>
      <div className={styles.toolbar}>
        {!cProject && <span className={styles.file}>{workspace?.activeFile ?? 'Preparando código…'}</span>}
        {practice.state.phase === 'running'
          ? <button type="button" onClick={() => {void practice.manager?.stop();}}>Detener</button>
          : <button type="button" disabled={!canExecute} onClick={() => {
            const current = selection.current;
            void practice.manager?.execute(current?.id === workspace?.id && current?.path === workspace?.activeFile ? current?.range : undefined);
          }}>Ejecutar</button>}
        {!unavailable && <button type="button" disabled={practice.state.phase === 'loading'} onClick={() => {void practice.manager?.resetEnvironment();}}>Reiniciar entorno</button>}
        <details ref={codeMenu} className={styles.codeMenu} onKeyDown={(event) => {
          if (event.key === 'Escape' && codeMenu.current?.open) {
            event.preventDefault(); event.stopPropagation(); codeMenu.current.open = false;
            codeMenu.current.querySelector('summary')?.focus({preventScroll: true});
          }
        }}>
          <summary role="button" aria-label="Opciones de código" title="Opciones de código"><span aria-hidden="true">⋯</span></summary>
          <div role="region" aria-label="Opciones de código" className={styles.codeMenuBody}>
            <button type="button" disabled={!workspace || !practice.manager} onClick={() => codeAction(() => practice.manager?.restoreInitialCode(
              c || csharp || go ? () => window.confirm('¿Restaurar el ejemplo inicial y reemplazar tu edición?') : undefined,
            ))}>Restaurar código inicial</button>
            {practice.state.draft?.previous && <button type="button" onClick={() => codeAction(() => practice.manager?.restorePreviousCode())}>Recuperar código anterior</button>}
            {status === 'memory' && <button type="button" onClick={() => codeAction(() => practice.manager?.retrySave())}>Reintentar guardado</button>}
          </div>
        </details>
        {hasResults&&<button type="button" onClick={goToResult}>Ir al resultado</button>}
      </div>
        {cProject && <div role="group" aria-label="Archivos del proyecto" className={styles.projectFiles}>
          {workspace.files.map(({path}) => <button key={path} type="button" aria-pressed={workspace.activeFile === path}
            onClick={() => practice.manager?.selectFile(path)}>{path}</button>)}
        </div>}
        <div className={styles.code}>
          {(error || editorError) && <div className={styles.message} role="alert">No se pudo preparar la práctica.
            {error && <p>{error}</p>}
            <button type="button" onClick={() => {if (error) {if (practice.error || !practice.manager) void practice.open(); else void practice.manager.retry();} setAttempt((value) => value + 1);}}>Reintentar</button>
          </div>}
          {!error && !editorError && (!EditorComponent || !workspace) && <p className={styles.message} role="status">Cargando editor…</p>}
          <div className={styles.editorViewport}>{EditorComponent && workspace && <EditorComponent workspace={workspace} schema={practice.state.schema} helpId={id + '-help'}
            focusRequest={practice.visible && opened.editor ? practice.state.codeAction : 0}
            diagnostic={practice.visible && opened.editor && diagnostic?.workspaceId === workspace.id
              && diagnostic.revision === workspace.revision ? diagnostic : undefined}
            onChange={(key, path, content) => {
              if (practice.manager?.getSnapshot().context?.workspaceKey !== key) return;
              try {practice.manager.edit(path, content); setMessage(null);} catch (reason) {setMessage(String(reason));}
            }} onSelection={(id, path, range) => {selection.current = {id, path, range};}}
            onComplete={(document, position, signal) => {
              const snapshot = practice.manager?.getSnapshot(); const active = snapshot?.draft?.workspace;
              if (!active || active.id !== workspace?.id || active.files.find((file) => file.path === active.activeFile)?.content !== document) return Promise.resolve(null);
              return practice.manager!.complete(position, signal);
            }}
            onExecute={(selection) => {if (unavailable) setMessage('La ejecución aún no está disponible.'); else if (canExecute) void practice.manager?.execute(selection);}} />}</div>
          <p id={id + '-help'} className={styles.help}>{cProject ? 'Tab sale del editor · Ctrl+Espacio sugiere · Ctrl/⌘+Enter ejecuta el proyecto'
            : arm || compiled ? 'Tab sale del editor · Ctrl+Espacio sugiere · Ctrl/⌘+Enter ejecuta el archivo' : 'Tab sale del editor · Ctrl+Espacio sugiere'}</p>
        </div>
      </Region>
      {hasResults&&<div ref={result} data-practice-run={runId}><Region name="results" label="Resultado" open={opened.results} onToggle={()=>choose('results',!opened.results)}>
        <div className={styles.results}>{running&&<p role="status">Ejecutando…</p>}{practice.state.events.length>0&&<PracticeResults
          events={practice.state.events} revision={workspace?.revision??0} showChannels={channelOutput}
          diagnosticFiles={linkDiagnostics
            ? c ? workspace.files.map(file => file.path) : [workspace.activeFile]
            : undefined}
          onDiagnostic={linkDiagnostics ? position => {
            if (c && position.file !== workspace.activeFile && !practice.manager?.selectFile(position.file)) return;
            choose('editor', true);
            setDiagnostic({...position, workspaceId: workspace.id, revision: workspace.revision});
          } : undefined}/>}
          {csharp && !!practice.state.previousOutput?.length && <details>
            <summary>Salida de la ejecución anterior</summary>
            <PracticeResults events={practice.state.previousOutput} revision={workspace?.revision ?? 0} showChannels />
          </details>}
          {virtualFiles && !!fileResult?.files.length && <button type="button" onClick={goToFiles}>Ver archivos en Datos</button>}
        </div>
      </Region></div>}
      </>}
      </div>
      <div className={styles.status}>
        {unavailable && <p>La ejecución aún no está disponible.</p>}
        {practice.state.phase === 'loading' && <p role="status">Preparando {practice.context?.profile.label ?? 'entorno'}…{preparation
          ? ` ${(preparation.loaded / 1024 ** 2).toFixed(1)} de ${(preparation.total / 1024 ** 2).toFixed(1)} MiB verificados` : ''}</p>}
        {compiled && practice.state.phase === 'loading' && <button type="button" onClick={practice.collapse}>Cancelar preparación</button>}
        <span>{saved}</span><span className={styles.scope}>{(practice.state.phase === 'running' ? practice.context?.profile.busyCompletionDescription : undefined)
          ?? practice.context?.profile.completionDescription ?? 'Sugerencias según el perfil'}</span>
        {go && <details className={styles.runtimePackages}>
          <summary>Paquetes disponibles</summary>
          <p>{goEnvironment.packages.map(({name}) => name).join(', ')}</p>
        </details>}
        {(message || practice.state.notice) && <p role="status">{message ?? practice.state.notice}</p>}
      </div>
    </div>
  </dialog>;
}
