import {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
import {resolvePracticeEditorContext} from '@site/src/practice/context';
import type {SessionSnapshot} from '@site/src/practice/session-manager';
import type {createBrowserPracticeSession} from '@site/src/practice/browser-session';
import {canUseRustPractice} from '@site/src/practice/adapters/rust/support';
import {canUseCPractice} from '@site/src/practice/adapters/c/environment';
import {canUseAsmPractice} from '@site/src/practice/adapters/asm/environment';
import {isAsmArmLanguage} from '@site/src/practice/adapters/asm-arm/environment';
import {canUseGoPractice} from '@site/src/practice/adapters/go/environment';

type Session = ReturnType<typeof createBrowserPracticeSession>;
type Example = {id: string; code: string; languageId: string};
const empty: SessionSnapshot = {context: null, openRequested: false, visible: false, phase: 'hidden', generation: 0,
  draft: null, schema: {version: 0, entities: []}, events: [], notice: null, error: null};
const getEmpty = () => empty; const subscribeEmpty = () => () => {};
const canUseCsharpPractice = () => typeof globalThis.WebAssembly?.compile === 'function'
  && typeof Worker === 'function' && typeof MessageChannel === 'function'
  && typeof globalThis.crypto?.subtle?.digest === 'function';

function usePracticeController() {
  const {pathname} = useLocation();
  const rustSupported = useSyncExternalStore(subscribeEmpty, canUseRustPractice, () => false);
  const cSupported = useSyncExternalStore(subscribeEmpty, canUseCPractice, () => false);
  const asmSupported = useSyncExternalStore(subscribeEmpty, canUseAsmPractice, () => false);
  const csharpSupported = useSyncExternalStore(subscribeEmpty, canUseCsharpPractice, () => false);
  const goSupported = useSyncExternalStore(subscribeEmpty, canUseGoPractice, () => false);
  const context = useMemo(() => {
    const result = resolvePracticeEditorContext(pathname);
    const language = result?.profile.languageId;
    if ((language === 'rust' && !rustSupported) || ((language === 'c' || language === 'cpp') && !cSupported)
      || ((language === 'nasm' || isAsmArmLanguage(language)) && !asmSupported)
      || (language === 'csharp' && !csharpSupported) || (language === 'go' && !goSupported)) return null;
    return result;
  }, [pathname, rustSupported, cSupported, asmSupported, csharpSupported, goSupported]);
  const [session, setSession] = useState<Session | null>(null);
  const [requested, setRequested] = useState(false); const [error, setError] = useState<string | null>(null);
  const current = useRef({context, requested}); current.current = {context, requested};
  const handle = useRef<Session | null>(null); const pending = useRef<Promise<Session> | null>(null); const dead = useRef(false);
  const exampleIntent = useRef<{conceptId: string; workspaceKey: string; example: Example} | null>(null);
  const state = useSyncExternalStore(session?.manager.subscribe ?? subscribeEmpty, session?.manager.getSnapshot ?? getEmpty, getEmpty);
  const open = useCallback(async () => {
    current.current.requested = true; setRequested(true); setError(null);
    try {
      pending.current ??= import(/* webpackChunkName: "practice-session" */ '@site/src/practice/browser-session')
        .then(({createBrowserPracticeSession}) => createBrowserPracticeSession()).catch((reason) => {pending.current = null; throw reason;});
      const value = await pending.current;
      if (dead.current) {await value.dispose(); return;}
      if (!handle.current) {handle.current = value; setSession(value);}
      await value.manager.setContext(current.current.context);
      if (!current.current.requested) return;
      const intent = exampleIntent.current; const active = current.current.context;
      if (intent && active?.conceptId === intent.conceptId && active.workspaceKey === intent.workspaceKey
        && value.manager.getSnapshot().context?.workspaceKey === active.workspaceKey) {
        if (await value.manager.useExample({...intent.example, workspaceId: active.workspaceKey})) {
          if (exampleIntent.current === intent) exampleIntent.current = null;
        }
      } else {exampleIntent.current = null; await value.manager.open();}
    } catch (reason) {if (!dead.current) setError(reason instanceof Error ? reason.message : String(reason));}
  }, []);
  const openExample = useCallback((example: Example) => {
    const context = current.current.context;
    if (!context || context.profile.languageId !== example.languageId) return Promise.resolve();
    exampleIntent.current = {conceptId: context.conceptId, workspaceKey: context.workspaceKey, example};
    return open();
  }, [open]);
  const collapse = useCallback(() => {
    exampleIntent.current = null;
    current.current.requested = false; setRequested(false); void handle.current?.manager.collapse();
  }, []);
  useEffect(() => {void handle.current?.manager.setContext(context);}, [context]);
  useEffect(() => {
    dead.current = false;
    const flush = () => {void handle.current?.flush();};
    window.addEventListener('pagehide', flush);
    return () => {dead.current = true; window.removeEventListener('pagehide', flush); void handle.current?.dispose();};
  }, []);
  return {context, state, manager: session?.manager ?? null, requested, visible: Boolean(context && requested), open, openExample, collapse, error};
}
const Context = createContext<ReturnType<typeof usePracticeController> | null>(null);
export default function PracticeProvider({children}: {children: ReactNode}) {
  const value = usePracticeController(); return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function usePractice() {
  const context = useContext(Context); if (!context) throw new Error('Falta PracticeProvider'); return context;
}
