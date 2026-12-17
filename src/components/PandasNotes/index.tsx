import {PythonCourseNote, type CourseNote} from '../PythonCourseNote';

export function PandasCourseCard({note}: {note?: CourseNote}) {
  return <PythonCourseNote note={note} kind="pandas" />;
}
