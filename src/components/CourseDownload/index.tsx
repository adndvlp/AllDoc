import styles from '../SqlNotes/styles.module.css';

type DownloadProps = {tool:string; extension:string; label?:string};

export function CourseSetup({tool, extension, label='Descargar los datos de los ejemplos'}: DownloadProps) {
  return <a className={styles.datasetLink} href={`/practice/${tool}/datos.${extension}`} download>{label}</a>;
}
