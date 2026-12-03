import type {CFileChange, CFileSeed} from '@site/scripts/lib/c-browser-files.mjs';
import {ArtifactDownload} from '../PracticeResults';
import Region from './Region';
import styles from './styles.module.css';

function preview(path: string, bytes: Uint8Array) {
  if (/\.(?:txt|csv|json|log)$/i.test(path)) {
    const limit = 2048;
    try {
      const text = new TextDecoder('utf-8', {fatal: true}).decode(bytes.subarray(0, limit), {stream: bytes.length > limit});
      if (!/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text)) return {text, truncated: bytes.length > limit};
    } catch {
      // Una extensión de texto también puede contener datos binarios.
    }
  }
  const limit = 64;
  return {text: Array.from(bytes.subarray(0, limit), byte => byte.toString(16).padStart(2, '0')).join(' '),
    truncated: bytes.length > limit};
}

function VirtualFileList({files}: {files: readonly CFileChange[]}) {
  return <ul className={styles.cFileList}>{files.map(({path, bytes}) => (
    bytes === null ? <li key={path}><code>{path}</code> · Eliminado</li>
      : <li key={path}><details>
        <summary><code>{path}</code><span>{bytes.length} bytes</span></summary>
        <VirtualFileContent path={path} bytes={bytes} />
      </details></li>
  ))}</ul>;
}

function VirtualFileContent({path, bytes}: CFileSeed) {
  const {text, truncated} = preview(path, bytes);
  return <>
    <pre aria-label={'Vista previa de ' + path}>{text || 'Archivo vacío'}</pre>
    {truncated && <p>Vista previa parcial.</p>}
    <ArtifactDownload path={path} bytes={bytes} binary />
  </>;
}

export default function CFileInspector({seed, changes, previous, loading, open, onToggle}: {
  seed?: readonly CFileSeed[];
  changes?: readonly CFileChange[];
  previous: boolean;
  loading: boolean;
  open: boolean;
  onToggle(): void;
}) {
  return <Region name="data" label="Datos" open={open} onToggle={onToggle}>
    <div className={styles.cFileData}>
      <h4>Archivos iniciales</h4>
      {seed ? <>
        {seed.length ? <VirtualFileList files={seed} /> : <p>Este ejemplo empieza con una carpeta vacía.</p>}
        <p>Cada ejecución vuelve a partir de estos datos.</p>
      </> : <p role="status">{loading ? 'Preparando archivos…' : 'Archivos iniciales no disponibles.'}</p>}
      {!!changes?.length && <>
        <h4>Archivos de la última ejecución</h4>
        {previous && <p role="status">Estos archivos corresponden a una versión anterior del código.</p>}
        <VirtualFileList files={changes} />
      </>}
    </div>
  </Region>;
}
