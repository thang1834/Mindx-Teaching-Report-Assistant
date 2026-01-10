
export interface StudentRecord {
  id: string;
  name: string;
  notes: string;
  isAbsent?: boolean;
  homeworkScore?: string; // "0" to "10" or ""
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
