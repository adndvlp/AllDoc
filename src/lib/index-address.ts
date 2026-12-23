// La ficha de la función INDEX vive en …/busquedas-clasicas/index. El servidor quita «/index» del final de una
// dirección, así que al abrirla directamente el navegador quedaba en …/busquedas-clasicas, que no es ninguna ficha,
// y el sitio la cambiaba por «Página no encontrada». Este módulo repone la dirección antes de que arranque el sitio.

/** Dirección de la página cuando el servidor le quitó «/index»; undefined si ya es la suya. */
export function indexAddress(canonical: string | undefined, pathname: string) {
  if (!canonical) return undefined;
  const own = new URL(canonical).pathname;
  return own.endsWith('/index') && own === pathname.replace(/\/$/, '') + '/index' ? own : undefined;
}

if (typeof document !== 'undefined') {
  const own = indexAddress(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href, location.pathname);
  if (own) history.replaceState(history.state, '', own + location.search + location.hash);
}
