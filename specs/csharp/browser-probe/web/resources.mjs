export function bootResourceLoader(resources, bootstrapUrl) {
  const origin = new URL(bootstrapUrl).origin;
  return (type, name, defaultUri) => {
    const asset = new URL(defaultUri, bootstrapUrl);
    if (asset.origin !== origin || !asset.pathname.startsWith('/_framework/') || asset.search || asset.hash) {
      throw new Error('Recurso fuera del origen de prueba: ' + name);
    }
    // Indicar la URL evita que el cargador agregue una consulta de caché a los módulos JS.
    if (/\.[cm]?js$/.test(asset.pathname)) return asset.href;
    const bytes = resources.get(asset.pathname.slice(1));
    if (!bytes) throw new Error('Recurso ausente del manifiesto: ' + name);
    return Promise.resolve(new Response(bytes, {headers: {'Content-Type': asset.pathname.endsWith('.wasm')
      ? 'application/wasm' : type === 'manifest' ? 'application/json' : 'application/octet-stream'}}));
  };
}
