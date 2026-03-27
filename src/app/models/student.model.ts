export interface Student {
  fullName: string;
  dob: string;
  gender: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  studentClass: string;
  preferredStream?: string;
  previousSchoolName?: string;
  parentName: string;
  parentRelation: string;
  parentPhone: string;
  priorSchooling?: boolean;
  previousSchoolDetails?: {
    schoolName: string;
    lastGrade: string;
  }
}