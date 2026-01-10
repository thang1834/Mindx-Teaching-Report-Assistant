
export interface StudentRecord {
  id: string;
  name: string;
  notes: string;
}

export interface ClassInfo {
  className: string;
  subjectName: string;
  sessionNumber: string;
  lessonContent: string;
}

export interface SavedClass {
  id: string;
  name: string;
  studentNames: string[];
}

export type OutputFormat = 'markdown' | 'zalo';

export interface ReportData {
  classInfo: ClassInfo;
  students: StudentRecord[];
  format: OutputFormat;
}
