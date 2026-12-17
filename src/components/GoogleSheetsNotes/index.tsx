import {CourseSetup as SheetData, SpreadsheetCourseCard} from '../ExcelNotes';
import type {CourseNote} from '../PythonCourseNote';

export function CourseSetup() {
  return <SheetData tool="google-sheets" />;
}

export function GoogleSheetsCourseCard({note}: {note?: CourseNote}) {
  return <SpreadsheetCourseCard note={note} tool="google-sheets" />;
}
