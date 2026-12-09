export interface StudentInfo {
  firstName: string
  lastName: string
  studentId: string
}

export const studentInfo: StudentInfo = {
  firstName: 'ชาญณรงค์',
  lastName: 'เขมารัมย์',
  studentId: '6704101318',
}

export function getStudentInfo(): StudentInfo {
  return studentInfo
}
