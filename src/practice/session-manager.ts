import type {CompletionAdapter, CompletionResult, EnvironmentManifest, PracticeEditorContext, PracticeRegistry, PreparationProgress, RunRequest, RuntimeAdapter, RuntimeEvent, RuntimeSchema, Workspace} from './contracts.ts';
import {copyWorkspace, MAX_CODE_BYTES, samePracticeInput, type DraftState, type DraftStore} from './drafts.ts';
import {identifier} from './guards.ts';
import {practicePhase} from './timing.ts';
import {eventBytes, isCompletionResult, isRuntimeEvent} from './protocol.ts';
import {rustSourceBytes} from './adapters/rust/environment.ts';
import {cFile, cRuntimeId, cSourceBytes, isCFileDataset} from './adapters/c/environment.ts';
import {cFileBytesLimit, type CFileSeed} from '../../scripts/lib/c-browser-files.mjs';
import {isCProject} from '../../scripts/lib/c-browser-project.mjs';
import {cppPracticeExample, cppRuntimeId} from './adapters/cpp/environment.ts';
import {csharpPracticeExample, csharpRuntimeId, csharpSourceBytes} from './adapters/csharp/environment.ts';
import {goPracticeExample, goRuntimeId, goSourceBytes, isGoFileDataset} from './adapters/go/environment.ts';
import {cPracticeExample} from './adapters/c/examples.ts';
import {asmSourceBytes} from './adapters/asm/environment.ts';
import {asmPracticeExample} from './adapters/asm/examples.ts';
import {isAsmArmLanguage} from './adapters/asm-arm/environment.ts';

export type SessionSnapshot = Readonly<{
  context: PracticeEditorContext | null; openRequested: boolean; visible: boolean;
  phase: 'hidden' | 'collapsed' | 'loading' | 'ready' | 'running' | 'error';
  generation: number; draft: DraftState | null; schema: RuntimeSchema;
  events: readonly RuntimeEvent[]; previousOutput?: readonly RuntimeEvent[]; notice: string | null; error: string | null;
  preparation?: PreparationProgress;
  dataFiles?: readonly CFileSeed[];
  codeAction?: number;
}>;
export type PracticeExampleRequest = Readonly<{id: string; workspaceId: string; languageId: string; code: string}>;
export type SessionOptions = {
  registry: PracticeRegistry; drafts: DraftStore;
  bootstrap(context: PracticeEditorContext): Promise<{workspace: Workspace; environment: EnvironmentManifest | null; schema?: RuntimeSchema}>;
  idleMs?: number; timeoutMs?: number; cancelGraceMs?: number; maxOutputBytes?: number;
};
export interface PracticeSessionManager {
  getSnapshot(): SessionSnapshot;
  subscribe(listener: () => void): () => void;
  setContext(context: PracticeEditorContext | null): Promise<void>;
  open(): Promise<void>;
  collapse(): Promise<void>;
  retry(): Promise<void>;
  edit(path: string, content: string): Workspace;
  selectFile(path: string): Workspace | undefined;
  editInput(input: NonNullable<Workspace['input']>): Workspace;
  useExample(example: PracticeExampleRequest): Promise<boolean>;
  restoreInitialCode(confirm?: () => boolean): Promise<boolean>;
  restorePreviousCode(): void;
  retrySave(): Promise<void>;
  execute(selection?: RunRequest['selection']): Promise<void>;
  stop(): Promise<void>;
  resetEnvironment(): Promise<void>;
  complete(position: number, signal?: AbortSignal): Promise<CompletionResult | null>;
  dispose(): Promise<void>;
}
export function createPracticeSessionManager(options: SessionOptions): PracticeSessionManager {
  type Resource = {runtime: RuntimeAdapter; completion: CompletionAdapter; controller: AbortController; retired: boolean; ready: boolean};
  type Run = {request: RunRequest; resource: Resource; accepting: boolean; done: Promise<void>; resolve: () => void;
    timer: ReturnType<typeof setTimeout>; stopping?: Promise<void>; bytes: number};
  let state: SessionSnapshot = Object.freeze({context: null, openRequested: false, visible: false, phase: 'hidden', generation: 0,
    draft: null, schema: {version: 0, entities: []}, events: [], notice: null, error: null});
  const listeners = new Set<() => void>(); const visited = new Set<string>(); const encoder = new TextEncoder();
  let disposed = false; let resource: Resource | null = null; let loading: Promise<void> | null = null;
  let resetting: Promise<void> | null = null;
  let controller: AbortController | null = null; let completionAbort: AbortController | null = null;
  let retirement: Promise<void> = Promise.resolve(); let retirementError: Error | null = null;
  let idle: ReturnType<typeof setTimeout> | undefined; let activeRun: Run | null = null; let sequence = 0; let completionSequence = 0; let codeAction = 0;
  const publish = (patch: Partial<SessionSnapshot>) => {
    if (disposed || (Object.keys(patch) as (keyof SessionSnapshot)[]).every(key => Object.is(state[key], patch[key]))) return;
    state = Object.freeze({...state, ...patch}); for (const listener of Array.from(listeners)) listener();
  };
  const live = (generation: number) => !disposed && state.generation === generation;
  const phase = () => !state.context ? 'hidden' as const : !state.openRequested ? 'collapsed' as const : 'ready' as const;
  const bounded = async <T>(promise: Promise<T>, ms = options.cancelGraceMs ?? 250): Promise<T> => {
    let timer: ReturnType<typeof setTimeout>;
    try {return await Promise.race([promise, new Promise<never>((_, reject) => {timer = setTimeout(() => reject(new Error('El adaptador no responde')), ms);})]);}
    finally {clearTimeout(timer!);}
  };
  function release(target: Resource): Promise<void> {
    if (target.retired) return retirement;
    target.retired = true; target.controller.abort();
    if (resource === target) resource = null;
    // Una liberación fallida bloquea crear otro motor: nunca asumimos que el anterior murió.
    retirement = retirement.then(async () => {
      try {await bounded(Promise.all([target.runtime.dispose(), target.completion.dispose()]).then(() => {}));}
      catch (error) {retirementError = error instanceof Error ? error : new Error(String(error));}
    });
    return retirement;
  }
  function finish(run: Run, status: 'success' | 'error' | 'cancelled' | 'timeout', environmentReset: boolean) {
    clearTimeout(run.timer); run.accepting = false;
    if (activeRun === run) activeRun = null;
    if (live(run.request.generation)) {
      const end: RuntimeEvent = {protocolVersion: 1, runId: run.request.runId, generation: run.request.generation,
        revision: run.request.revision, type: 'end', status, environmentReset};
      publish({phase: phase(), events: Object.freeze([...state.events, Object.freeze(end)]),
        ...(status === 'success' ? {previousOutput: undefined} : {}),
        ...(environmentReset ? {notice: `${state.notice ? state.notice + ' ' : ''}Entorno reiniciado; tu código se conserva.`} : {})});
    }
    run.resolve();
  }
  function stopRun(run: Run, status: 'cancelled' | 'timeout' | 'error'): Promise<void> {
    if (run.stopping) return run.stopping;
    run.accepting = false; clearTimeout(run.timer);
    run.stopping = (async () => {
      let reset = true;
      try {reset = (await bounded(run.resource.runtime.cancel(run.request.runId))).environmentReset;}
      catch {await release(run.resource);}
      // El contrato cancel devuelve si perdió su entorno; reconstruir antes del próximo run.
      if (reset) await release(run.resource);
      finish(run, status, reset);
    })();
    return run.stopping;
  }
  function invalidate(patch: Partial<SessionSnapshot> = {}) {
    codeAction++;
    clearTimeout(idle); controller?.abort(); completionAbort?.abort(); loading = null; resetting = null;
    publish({...patch, generation: state.generation + 1});
  }
  async function retireCurrent() {
    const running = activeRun; const target = resource;
    if (running) await stopRun(running, 'cancelled');
    if (target) await release(target); await retirement;
  }
  const unsubscribe = options.drafts.subscribe(() => {
    const key = state.context?.workspaceKey;
    const draft = key ? options.drafts.get(key) : null;
    if (state.draft && draft && draft !== state.draft) publish({draft});
  });

  async function prepare(duringReset = false): Promise<void> {
    if (disposed || !state.context || !state.openRequested) return;
    if (resetting && !duringReset) return resetting;
    if (resource?.ready) {publish({phase: activeRun ? 'running' : 'ready'}); return;}
    if (loading) return loading;
    const ctx = state.context; const generation = state.generation;
    const abort = new AbortController(); controller = abort;
    publish({phase: 'loading', error: null, preparation: undefined});
    const task = (async () => {
      let own: Resource | null = null; let allocatedCompletion: CompletionAdapter | null = null;
      let allocatedRuntime: RuntimeAdapter | null = null;
      try {
        const detail = {profileId: ctx.profile.id, generation};
        const seed = await practicePhase('bootstrap', () => options.bootstrap(ctx), detail);
        if (!live(generation) || abort.signal.aborted) return;
        if (seed.workspace.id !== ctx.workspaceKey || (seed.environment && seed.workspace.environmentVersion !== seed.environment.version)) throw new Error('Contexto inicial incompatible');
        const draft = await practicePhase('draft', () => options.drafts.load(seed.workspace), detail);
        if (!live(generation) || abort.signal.aborted) return;
        publish({draft, ...(draft.migrationSourceId?{notice:'Dataset actualizado; tu borrador anterior se conserva.'}:draft.environmentChanged ? {notice: 'El entorno cambió de versión; tu código se conserva.'} : {})});
        if (ctx.profile.availability === 'planned') {
          publish({phase: 'ready', schema: seed.schema ?? {version: 0, entities: []}}); return;
        }
        if (!seed.environment) throw new Error('Falta el manifiesto del entorno');
        const factories = await options.registry.loadProviders(ctx.profile.id);
        if (!live(generation) || abort.signal.aborted) return;
        const dataset = await practicePhase('dataset', () => factories.createDataset().materialize(ctx.profile.defaultDataset, ctx.profile.runtimeId, abort.signal), detail);
        await retirement;
        if (!live(generation) || abort.signal.aborted) return;
        if (retirementError) throw retirementError;
        if (dataset.reference.id !== ctx.profile.defaultDataset.id || dataset.reference.version !== ctx.profile.defaultDataset.version) throw new Error('Dataset incompatible');
        if (ctx.profile.runtimeId === cRuntimeId && isCFileDataset(dataset.reference)
          || ctx.profile.runtimeId === goRuntimeId && isGoFileDataset(dataset.reference)) publish({dataFiles: dataset.files});
        // Publicar el recurso antes de await init permite disponer una inicialización cancelada.
        allocatedRuntime = factories.createRuntime();
        allocatedCompletion = factories.createCompletion(allocatedRuntime);
        own = {runtime: allocatedRuntime, completion: allocatedCompletion, controller: abort, ready: false, retired: false};
        resource = own;
        await practicePhase('runtime-init', () => own!.runtime.init({profile: ctx.profile as import('./contracts.ts').EnabledPracticeProfile,
          environment: seed.environment!, dataset}, abort.signal, preparation => {
          if (live(generation) && !abort.signal.aborted && state.phase === 'loading') publish({preparation});
        }), detail);
        if (!live(generation) || abort.signal.aborted || own.retired) return;
        const schema = await practicePhase('inspect', () => own!.runtime.inspect(), detail);
        if (!live(generation) || abort.signal.aborted || own.retired) return;
        own.ready = true;
        publish({phase: 'ready', schema, preparation: undefined,
          ...(visited.has(ctx.workspaceKey) ? {notice: 'Entorno restaurado con los datos iniciales; tu código se conserva.'} : {})});
        visited.add(ctx.workspaceKey);
      } catch (error) {
        const cancelled = abort.signal.aborted;
        if (own && !own.retired) await release(own);
        else if (!own) {
          if (allocatedCompletion) await bounded(allocatedCompletion.dispose()).catch(() => {});
          if (allocatedRuntime) await bounded(allocatedRuntime.dispose()).catch((reason) => {retirementError = reason instanceof Error ? reason : new Error(String(reason));});
        }
        if (live(generation) && !cancelled) publish({phase: 'error', error: error instanceof Error ? error.message : String(error)});
      }
    })();
    loading = task;
    try {await task;} finally {if (loading === task) loading = null;}
  }
  async function refresh(target: Resource, generation: number, runSequence: number) {
    try {
      const schema = await target.runtime.inspect();
      if (live(generation) && resource === target && !target.retired && !activeRun && sequence === runSequence) publish({schema});
    } catch {if (live(generation) && resource === target) publish({notice: 'No se pudo actualizar el esquema.'});}
  }
  async function replaceCode(example?: PracticeExampleRequest, confirm?: () => boolean): Promise<boolean> {
    const ctx = state.context;
    if (disposed || !ctx) return false;
    if (example && (!identifier(example.id) || example.workspaceId !== ctx.workspaceKey
      || example.languageId !== ctx.profile.languageId || typeof example.code !== 'string'
      || encoder.encode(example.code).byteLength > MAX_CODE_BYTES)) throw new Error('Ejemplo incompatible con este contexto');
    const action = ++codeAction; const generation = state.generation;
    if (example) {clearTimeout(idle); publish({openRequested: true, visible: true});}
    const current = () => live(generation) && action === codeAction && state.context?.workspaceKey === ctx.workspaceKey && state.openRequested;
    const seed = await options.bootstrap(ctx);
    if (!current()) return false;
    if (seed.workspace.id !== ctx.workspaceKey) throw new Error('Contexto inicial incompatible');
    const draft = await options.drafts.load(seed.workspace);
    if (!current()) return false;
    if (!state.draft) publish({draft});
    if (confirm && (!samePracticeInput(draft.workspace.input, seed.workspace.input)
      || draft.workspace.files.some((file, index) => file.content !== seed.workspace.files[index]?.content))
      && !confirm()) return false;
    const practiceSeed = ctx.profile.languageId === 'c' ? cPracticeExample(ctx.conceptId)
      : ctx.profile.languageId === 'cpp' ? cppPracticeExample(ctx.conceptId)
      : ctx.profile.languageId === 'csharp' ? csharpPracticeExample(ctx.conceptId)
      : ctx.profile.languageId === 'go' ? goPracticeExample(ctx.conceptId)
      : ctx.profile.languageId === 'nasm' ? asmPracticeExample(ctx.conceptId)
      : isAsmArmLanguage(ctx.profile.languageId) ? ctx.profile.defaultExampleId : undefined;
    if (example && example.id === practiceSeed) {
      // El workspace del ejemplo conserva el borrador al abrirse desde la ficha.
      publish({codeAction: (state.codeAction ?? 0) + 1});
      void prepare();
      return true;
    }
    let content = example?.code;
    if (content !== undefined && ctx.profile.runtimeId === 'ironcalc') {
      const {readExcelEdits, getSpreadsheet} = await import('./adapters/excel/workbook.ts');
      if (!current()) return false;
      const previous = options.drafts.get(ctx.workspaceKey)?.workspace ?? draft.workspace;
      const workbook = getSpreadsheet(seed.workspace.dataset.id);
      const edits = readExcelEdits(previous.files.find(file => file.path === previous.activeFile)!.content, workbook);
      content = JSON.stringify({...edits, ...readExcelEdits(content, workbook)});
    }
    const files = content !== undefined ? seed.workspace.files.map(file => file.path === seed.workspace.activeFile ? {...file, content} : file) : seed.workspace.files;
    const validated = copyWorkspace({...seed.workspace, files});
    completionAbort?.abort();
    options.drafts.replace(ctx.workspaceKey, validated);
    const recovered = options.drafts.get(ctx.workspaceKey)?.previous;
    const notice = ctx.profile.runtimeId === 'ironcalc'
      ? recovered ? 'Libro preparado. Puedes recuperar el libro anterior.' : 'Libro preparado.'
      : recovered ? 'Código preparado. Puedes recuperar el código anterior.' : 'Código preparado.';
    publish({codeAction: (state.codeAction ?? 0) + 1, notice});
    if (example) void prepare();
    return true;
  }
  const manager: PracticeSessionManager = {
    getSnapshot: () => state,
    subscribe(listener) {listeners.add(listener); return () => {listeners.delete(listener);};},
    async setContext(context) {
      if (disposed) return;
      if (context?.workspaceKey === state.context?.workspaceKey) {publish({context}); return;}
      const previous = state.context?.workspaceKey;
      // El borrador validado en memoria no depende de destruir o arrancar una VM.
      // La ejecución permanece bloqueada hasta preparar el motor del contexto nuevo.
      invalidate({context, draft: context ? options.drafts.get(context.workspaceKey) ?? null : null, events: [], previousOutput: undefined, dataFiles: undefined,
        schema: {version: 0, entities: []}, error: null, notice: null,
        visible: context !== null && state.openRequested, phase: !context ? 'hidden' : state.openRequested ? 'loading' : 'collapsed'});
      // Encolar el último texto no bloquea publicar el contexto nuevo.
      if (previous && options.drafts.get(previous)) void options.drafts.flush(previous);
      const generation = state.generation;
      await retireCurrent();
      if (live(generation)) await prepare();
    },
    async open() {
      if (disposed) return;
      clearTimeout(idle); publish({openRequested: true, visible: state.context !== null}); await prepare();
    },
    async collapse() {
      if (disposed) return;
      codeAction++;
      const pending = state.phase === 'loading';
      publish({openRequested: false, visible: false, phase: state.context ? 'collapsed' : 'hidden'});
      if (pending) {invalidate(); await retireCurrent();}
      else {
        if (activeRun) await stopRun(activeRun, 'cancelled');
        idle = setTimeout(() => {void retireCurrent();}, options.idleMs ?? 60_000);
        (idle as unknown as {unref?: () => void}).unref?.();
      }
      if (state.context && options.drafts.get(state.context.workspaceKey)) await options.drafts.flush(state.context.workspaceKey);
    },
    async retry() {if (!disposed) {invalidate(); await retireCurrent(); await prepare();}},
    edit(path, content) {
      if (!state.draft || disposed) throw new Error('No hay borrador activo');
      completionAbort?.abort(); return options.drafts.edit(state.draft.workspace.id, path, content);
    },
    selectFile(path) {
      const value = state.draft?.workspace;
      if (disposed || !value || value.id !== state.context?.workspaceKey || !value.files.some(file => file.path === path)) return;
      completionAbort?.abort();
      return options.drafts.activate(value.id, path);
    },
    editInput(input) {
      if (!state.draft?.workspace.input || disposed) throw new Error('No hay entrada editable para esta ficha');
      completionAbort?.abort();
      return options.drafts.editInput(state.draft.workspace.id, input);
    },
    useExample: (example) => replaceCode(example),
    restoreInitialCode: (confirm) => replaceCode(undefined, confirm),
    restorePreviousCode() {
      if (disposed || !state.draft) return;
      codeAction++; completionAbort?.abort();
      options.drafts.restorePrevious(state.draft.workspace.id);
      publish({codeAction: (state.codeAction ?? 0) + 1, notice: 'Se recuperó tu código anterior.'});
    },
    async retrySave() {
      const key = state.context?.workspaceKey;
      if (!disposed && key) await options.drafts.retryPersistence(key);
    },
    async execute(selection) {
      if (disposed || activeRun || state.phase !== 'ready' || !state.openRequested || state.context?.profile.availability !== 'enabled') return;
      const generation = state.generation;
      await prepare();
      if (!live(generation) || !resource?.ready || !state.draft || activeRun || !state.openRequested) return;
      const value = state.draft.workspace; const file = value.files.find((entry) => entry.path === value.activeFile)!;
      const c = state.context?.profile.runtimeId === cRuntimeId;
      const cpp = state.context.profile.runtimeId === cppRuntimeId;
      const csharp = state.context.profile.runtimeId === csharpRuntimeId;
      const go = state.context.profile.runtimeId === goRuntimeId;
      if (c || cpp || csharp || go || ['rust', 'nasm'].includes(file.languageId) || isAsmArmLanguage(file.languageId)) {
        selection = undefined;
        const limit = c || cpp ? cSourceBytes : csharp ? csharpSourceBytes : go ? goSourceBytes : file.languageId === 'rust' ? rustSourceBytes : asmSourceBytes;
        const oversized = (c ? value.files : [file]).find(source => encoder.encode(source.content).byteLength > limit);
        if (oversized) {
          publish({notice: `${state.context.profile.label} admite hasta 64 KiB en ${oversized.path}.`});
          return;
        }
        if (c && (!isCProject(value.files) || value.files.some(source => source.languageId !== 'c')
          || (value.files.length > 1 && !state.context.profile.capabilities.multipleFiles))) {
          publish({notice: 'Revisa los archivos de C y el límite de 256 KiB para el proyecto.'});
          return;
        }
      }
      if (selection && (!Number.isSafeInteger(selection.from) || !Number.isSafeInteger(selection.to)
        || selection.from < 0 || selection.to <= selection.from || selection.to > file.content.length)) throw new Error('Selección inválida');
      completionAbort?.abort(); const target = resource;
      const request: RunRequest = Object.freeze({runId: `run-${++sequence}`, generation: state.generation,
        workspaceId: value.id, revision: value.revision, files: value.files, entryFile: c ? cFile : value.activeFile,
        ...(value.input && {input: value.input}),
        ...(selection ? {selection: Object.freeze({...selection})} : {})});
      const filePractice = c && isCFileDataset(value.dataset) || go && isGoFileDataset(value.dataset);
      const maxOutputBytes = options.maxOutputBytes ?? 1_048_576 + (filePractice ? cFileBytesLimit : 0);
      let resolve!: () => void; const done = new Promise<void>((yes) => {resolve = yes;});
      const run: Run = {request, resource: target, accepting: true, done, resolve, bytes: 0,
        timer: setTimeout(() => {void stopRun(run, 'timeout');}, options.timeoutMs ?? (c || cpp ? 21_000 : csharp || go ? 16_000 : 10_000))};
      const previousOutput = csharp && state.events.some(event => event.type === 'end' && event.status === 'success')
        ? Object.freeze(state.events.filter(event => event.type === 'stream')) : state.previousOutput;
      activeRun = run; publish({phase: 'running', events: [], previousOutput, notice: null, error: null});
      void (async () => {
        try {
          for await (const event of target.runtime.run(request)) {
            if (!run.accepting || !live(request.generation)) break;
            // Identidades ajenas se descartan; payload inválido del run actual es un error.
            if (event && (event.runId !== request.runId || event.generation !== request.generation || event.revision !== request.revision)) continue;
            if (!isRuntimeEvent(event, request) || (event.type === 'c-files' && !filePractice)) {
              publish({notice: 'Respuesta inválida del protocolo.'}); await stopRun(run, 'error'); return;
            }
            if (event.type === 'end') {
              run.accepting = false; clearTimeout(run.timer);
              run.stopping = (async () => {
                if (event.environmentReset) await release(target);
                finish(run, event.status, event.environmentReset);
                if (!event.environmentReset) void refresh(target, request.generation, sequence);
              })();
              await run.stopping;
              return;
            }
            const bytes = eventBytes(event, encoder);
            if (run.bytes + bytes > maxOutputBytes) {
              await stopRun(run, 'cancelled');
              if (live(request.generation)) publish({notice: 'Salida truncada: se alcanzó el límite de la ejecución.'}); return;
            }
            run.bytes += bytes;
            // Separar la salida del adaptador impide mutaciones posteriores del mismo objeto.
            publish({events: Object.freeze([...state.events, structuredClone(event)])});
          }
          if (run.accepting) {await stopRun(run, 'error'); if (live(request.generation)) publish({notice: 'El motor terminó sin un evento de fin.'});}
        } catch (error) {
          if (run.accepting && live(request.generation)) {
            publish({error: error instanceof Error ? error.message : String(error)}); await stopRun(run, 'error');
          }
        }
      })();
      await done;
    },
    async stop() {if (activeRun) await stopRun(activeRun, 'cancelled');},
    async resetEnvironment() {
      if (disposed || !state.openRequested || state.context?.profile.availability !== 'enabled') return;
      if (resetting) return resetting;
      const generation = state.generation;
      // Reservar el reinicio antes del primer await, también frente a llamadas simultáneas.
      const task = (async () => {
        if (activeRun) await stopRun(activeRun, 'cancelled'); await prepare(true);
        if (!live(generation) || !state.openRequested) return;
        const target = resource;
        if (!target?.ready) return;
        target.ready = false; publish({phase: 'loading'});
        try {
          await target.runtime.reset(target.controller.signal);
          if (live(generation) && resource === target) {
            target.ready = true; publish({phase: 'ready', events: [], previousOutput: undefined, notice: 'Entorno reiniciado; tu código se conserva.'});
            void refresh(target, generation, sequence);
          }
        } catch (error) {
          await release(target);
          if (live(generation)) publish({phase: 'error', error: error instanceof Error ? error.message : String(error)});
        }
      })();
      resetting = task;
      try {await task;} finally {if (resetting === task) resetting = null;}
    },
    async complete(position, signal) {
      const target = resource; const value = state.draft?.workspace;
      if (!target?.ready || !value || activeRun || !state.openRequested || disposed || signal?.aborted) return null;
      const file = value.files.find((entry) => entry.path === value.activeFile)!;
      if (!Number.isSafeInteger(position) || position < 0 || position > file.content.length) return null;
      completionAbort?.abort(); const abort = new AbortController(); completionAbort = abort;
      const cancelled = () => abort.abort(); signal?.addEventListener('abort', cancelled, {once: true});
      const request = {requestId: `completion-${++completionSequence}`, generation: state.generation, workspaceId: value.id,
        revision: value.revision, file: file.path, document: file.content, position, schema: state.schema};
      try {
        const result = await target.completion.complete(request, abort.signal);
        return !abort.signal.aborted && live(request.generation) && resource === target
          && state.draft?.workspace.revision === request.revision && state.draft.workspace.id===request.workspaceId
          && state.draft.workspace.activeFile===request.file && state.schema===request.schema && isCompletionResult(result, request) ? result : null;
      } catch {return null;} finally {signal?.removeEventListener('abort', cancelled);}
    },
    async dispose() {
      if (disposed) return;
      invalidate(); unsubscribe(); disposed = true;
      await retireCurrent(); await options.drafts.flush(); listeners.clear();
    },
  };
  return manager;
}
