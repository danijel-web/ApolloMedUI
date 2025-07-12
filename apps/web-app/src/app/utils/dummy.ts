

export interface ContactPerson {
  avatar: string;
  name: string;
  relation: string;
  isPrimary: boolean;
  address: string;
  email: string;
  phone: string;
  disclosure: boolean;
  payer: string;
}

export const dummyContactPersons: ContactPerson[] = [
  {
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    name: 'John Doe',
    relation: 'Spouse',
    isPrimary: true,
    address: '123 Main St, City',
    email: 'john@example.com',
    phone: '+123456789',
    disclosure: true,
    payer: 'Insurance',
  },
  {
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    name: 'Jane Smith',
    relation: 'Child',
    isPrimary: false,
    address: '456 Oak Ave, City',
    email: 'jane@example.com',
    phone: '+987654321',
    disclosure: false,
    payer: 'Self',
  },
];

export interface ClientGroup {
  id: number;
  groupName: string;
  category: string;
  startingDate: string;
  endingDate: string | null;
  status: 'Active' | 'Inactive';
  addedBy: string;
  notes: string;
  relatedServices: string;
}

export const dummyClientGroups: ClientGroup[] = [
  {
    id: 1,
    groupName: 'Premium Insurance Group',
    category: 'Insurance',
    startingDate: '15.03.2023',
    endingDate: null,
    status: 'Active',
    addedBy: 'Dr. John Doe',
    notes: 'This is a note1',
    relatedServices: "Services1"
  },
  {
    id: 2,
    groupName: 'Chronic Care Management',
    category: 'Medical',
    startingDate: '22.01.2022',
    endingDate: '31.12.2024',
    status: 'Active',
    addedBy: 'Dr. Jane Smith',
    notes: 'This is a note2',
    relatedServices: "Services2"
  },
  {
    id: 3,
    groupName: 'Financial Assistance Program',
    category: 'Financial',
    startingDate: '10.06.2021',
    endingDate: '09.06.2023',
    status: 'Inactive',
    addedBy: 'Dr. John Doe',
    notes: 'This is a note3',
    relatedServices: "Services3"
  },
  {
    id: 4,
    groupName: 'Veterans Support Group',
    category: 'Special',
    startingDate: '05.09.2023',
    endingDate: null,
    status: 'Active',
    addedBy: 'Dr. Jane Smith',
    notes: 'This is a note4',
    relatedServices: "Services4"
  },
  {
    id: 5,
    groupName: 'Emergency Care Network',
    category: 'Medical',
    startingDate: '18.11.2022',
    endingDate: '17.11.2024',
    status: 'Active',
    addedBy: 'Dr. Jane Smith',
    notes: 'This is a note5',
    relatedServices: "Services5"
  }
];

export interface Patient {
  id: number;
  patientId: string;
  fullName: string;
  gender: string;
  birthday: string;
  lastVisitDate: string;
}

export const dummyPatients: Patient[] = [
  {
    id: 1,
    fullName: 'John Doe',
    patientId: '1234567890',
    birthday: '1990-01-01',
    gender: 'Male',
    lastVisitDate: '2023-01-01'
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    patientId: '9876543210',
    birthday: '1985-05-15',
    gender: 'Female',
    lastVisitDate: '2023-02-02'
  }
];

export const dummyPatientBriefs: import('../services/patient/patient.service').PatientBrief[] = [
  {
    id: 1,
    fullName: 'John Doe',
    patientId: '1234567890',
    birthday: '1990-01-01',
    gender: 'Male',
    phoneNumber: '1234567890',
    city: 'Anytown',
    language: 'en',
    isActive: true,
    createdAt: '2021-01-01T10:00:00Z',
    updatedAt: '2023-01-01T10:00:00Z',
    bloodGroup: 'A+',
    diagnoses: 'Hypertension',
    hypersensitivity: 'Penicillin',
    treatmentLimitations: 'None',
    foreignObjects: 'None',
    risksOfInfection: 'None',
    height: 180,
    weight: 75,
    bmi: 23.1,
    lastVisitDate: '2023-01-01'
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    patientId: '9876543210',
    birthday: '1985-05-15',
    gender: 'Female',
    phoneNumber: '0987654321',
    city: 'Othertown',
    language: 'fi',
    isActive: true,
    createdAt: '2022-02-02T09:00:00Z',
    updatedAt: '2023-02-02T09:00:00Z',
    bloodGroup: 'O-',
    diagnoses: 'Asthma',
    hypersensitivity: 'None',
    treatmentLimitations: 'None',
    foreignObjects: 'None',
    risksOfInfection: 'None',
    height: 165,
    weight: 60,
    bmi: 22.0,
    lastVisitDate: '2023-02-02'
  }
];

export const dummyPatientReviews: import('../services/patient/patient.service').PatientDto[] = [
  {
    id: 1,
    fullName: 'John Doe',
    patientId: '1234567890',
    birthday: '1990-01-01',
    gender: 'Male',
    phoneNumber: '1234567890',
    city: 'Anytown',
    language: 'en',
    isActive: true,
    createdAt: '2021-01-01T10:00:00Z',
    updatedAt: '2023-01-01T10:00:00Z',
    bloodGroup: 'A+',
    diagnoses: 'Hypertension',
    hypersensitivity: 'Penicillin',
    treatmentLimitations: 'None',
    foreignObjects: 'None',
    risksOfInfection: 'None',
    height: 180,
    weight: 75,
    bmi: 23.1
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    patientId: '9876543210',
    birthday: '1985-05-15',
    gender: 'Female',
    phoneNumber: '0987654321',
    city: 'Othertown',
    language: 'fi',
    isActive: true,
    createdAt: '2022-02-02T09:00:00Z',
    updatedAt: '2023-02-02T09:00:00Z',
    bloodGroup: 'O-',
    diagnoses: 'Asthma',
    hypersensitivity: 'None',
    treatmentLimitations: 'None',
    foreignObjects: 'None',
    risksOfInfection: 'None',
    height: 165,
    weight: 60,
    bmi: 22.0
  }
];

export const dummyPatientAppointments: import('../services/patient/patient.service').PatientAppointment[] = [
  {
    id: 1,
    patientId: '1234567890',
    doctorName: 'Dr. Alice Smith',
    doctorDepartment: 'Cardiology',
    eventType: 'Consultation',
    visitReason: 'Routine checkup',
    status: 'Completed',
    appointmentDateTime: '2023-01-10T09:00:00Z',
    note: 'Patient in good health.',
    createdAt: '2023-01-01T08:00:00Z',
    updatedAt: '2023-01-10T10:00:00Z'
  },
  {
    id: 2,
    patientId: '1234567890',
    doctorName: 'Dr. Alice Smith',
    doctorDepartment: 'Cardiology',
    eventType: 'Consultation',
    visitReason: 'Routine checkup',
    status: 'Completed',
    appointmentDateTime: '2023-01-10T09:00:00Z',
    note: 'Patient in good health.',
    createdAt: '2023-01-01T08:00:00Z',
    updatedAt: '2023-01-10T10:00:00Z'
  },
  {
    id: 3,
    patientId: '1234567890',
    doctorName: 'Dr. Alice Smith',
    doctorDepartment: 'Cardiology',
    eventType: 'Consultation',
    visitReason: 'Routine checkup',
    status: 'Completed',
    appointmentDateTime: '2023-01-10T09:00:00Z',
    note: 'Patient in good health.',
    createdAt: '2023-01-01T08:00:00Z',
    updatedAt: '2023-01-10T10:00:00Z'
  },
  {
    id: 4,
    patientId: '1234567890',
    doctorName: 'Dr. Alice Smith',
    doctorDepartment: 'Cardiology',
    eventType: 'Consultation',
    visitReason: 'Routine checkup',
    status: 'Completed',
    appointmentDateTime: '2023-01-10T09:00:00Z',
    note: 'Patient in good health.',
    createdAt: '2023-01-01T08:00:00Z',
    updatedAt: '2023-01-10T10:00:00Z'
  },
  {
    id: 5,
    patientId: '9876543210',
    doctorName: 'Dr. Bob Lee',
    doctorDepartment: 'Pulmonology',
    eventType: 'Follow-up',
    visitReason: 'Asthma management',
    status: 'Scheduled',
    appointmentDateTime: '2023-02-15T14:30:00Z',
    note: 'Discuss medication adjustment.',
    createdAt: '2023-02-01T09:00:00Z',
    updatedAt: '2023-02-10T11:00:00Z'
  },
  {
    id: 6,
    patientId: '9876543210',
    doctorName: 'Dr. Bob Lee',
    doctorDepartment: 'Pulmonology',
    eventType: 'Follow-up',
    visitReason: 'Asthma management',
    status: 'Scheduled',
    appointmentDateTime: '2023-02-15T14:30:00Z',
    note: 'Discuss medication adjustment.',
    createdAt: '2023-02-01T09:00:00Z',
    updatedAt: '2023-02-10T11:00:00Z'
  },
  {
    id: 7,
    patientId: '9876543210',
    doctorName: 'Dr. Bob Lee',
    doctorDepartment: 'Pulmonology',
    eventType: 'Follow-up',
    visitReason: 'Asthma management',
    status: 'Scheduled',
    appointmentDateTime: '2023-02-15T14:30:00Z',
    note: 'Discuss medication adjustment.',
    createdAt: '2023-02-01T09:00:00Z',
    updatedAt: '2023-02-10T11:00:00Z'
  },
  {
    id: 8,
    patientId: '9876543210',
    doctorName: 'Dr. Bob Lee',
    doctorDepartment: 'Pulmonology',
    eventType: 'Follow-up',
    visitReason: 'Asthma management',
    status: 'Scheduled',
    appointmentDateTime: '2023-02-15T14:30:00Z',
    note: 'Discuss medication adjustment.',
    createdAt: '2023-02-01T09:00:00Z',
    updatedAt: '2023-02-10T11:00:00Z'
  }
];
