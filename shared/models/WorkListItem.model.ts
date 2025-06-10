export interface AppointmentNote {
  comment: string;
  createdDate: string;
}

export interface WorkListItem {
  time: string;
  fullName: string;
  identifier: string;
  type: string;
  notes?: AppointmentNote[];
  currentNoteIndex?: number;
  showNotes?: boolean;
  appointmentId: string;
}
