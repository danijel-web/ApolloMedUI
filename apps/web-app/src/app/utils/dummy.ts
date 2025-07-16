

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

export const dummyPatientAppointments: any[] = [
  {
    id: 1,
    patientId: '1234567890',
    doctorName: 'Dr. Alice Smith',
    doctorDepartment: 'CARDIOLOGY (KAR)',
    eventType: '1',
    appointmentDateTime: '2025-01-10T09:00:00Z',
    visitSummary: 'The patient arrived at the hospital complaining of chest pain, shortness of breath, and fatigue. Examinations indicate a suspected heart attack.',
    diagnosis: 'I21.4 – Acute subendocardial myocardial infarction',
    assessmentPlan: ['Start medication', 'Cardiological follwo-up in 2 weeks', 'Reconnend lifestyle changes'],
    additionalNotes: 'The patient was informed about the risks of a heart attack and the importance of medication. If needed, the patient can call the nurse’s number provided during the visit.'
  },
  {
    id: 2,
    patientId: '1234567890',
    doctorName: 'Dr. Marja Lahtinen',
    doctorDepartment: 'NEUROLOGY (NEU)',
    eventType: '2',
    appointmentDateTime: '2025-04-10T09:00:00Z',
    referral: {
      date: '10.12.2024',
      examination: 'Head CT',
      priority: 'Urgent'
    },
    statement: {
      radiologist: 'Dr. Anna Korhonen',
      date: '12.12.2024',
      summary: 'Extensive ischemic damage in the right hemisphere.'
    },
    imageName: 'Head CT',
  },
  {
    id: 3,
    patientId: '1234567890',
    doctorName: 'Dr. Sari Nieminen',
    doctorDepartment: 'RADIOLOGY (RAD)',
    eventType: '3',
    appointmentDateTime: '2025-05-10T09:00:00Z',
    testResults: [
      {
        test: 'White blood cells',
        date: '07/20/2024',
        result: '5.34',
        referenceValue: '4-9',
        unit: 'x10^9/L',
        percent: 80
      },
      {
        test: 'Red blood cells',
        date: '07/20/2024',
        result: '4.82',
        referenceValue: '4-5',
        unit: 'x10^12/L',
        percent: 50
      },
      {
        test: 'Platelets',
        date: '07/20/2024',
        result: '202',
        referenceValue: '180-360',
        unit: 'x10^9/L',
        percent: 30
      }
    ]
  },
  {
    id: 4,
    patientId: '1234567890',
    doctorName: 'Dr. Pella Salonen',
    doctorDepartment: 'SURGERY (KIR)',
    eventType: '1',
    appointmentDateTime: '2025-07-9T09:00:00Z',
    visitSummary: 'The patient arrived at the hospital complaining of recurrent headaches, dizziness, and unilateral numbness. Neurological examinations indicate the possibility of migraine and cerebrovascular disorder.',
    diagnosis: 'G43.1 – Migraine with aura',
    assessmentPlan: ['Start preventive medication', 'MRI and neurologist follow-up consultation', 'Initiate physiotherapy for dizziness and balance control.'],
    additionalNotes: 'The patient was informed about migraine management and relief of dizziness symptoms. Instructions were given to avoid triggering factors.'
  
  },
  {
    id: 5,
    patientId: '9876543210',
    doctorName: 'Dr. Helena Virtanen',
    doctorDepartment: 'CARDIOLOGY (KAR)',
    eventType: '1',
    appointmentDateTime: '2025-07-15T14:30:00Z',
    visitSummary: 'The patient arrived due to rash and severe itching. Symptoms have worsened over the past weeks. The dermatologist suspects atopic dermatitis.',
    diagnosis: 'L20.9 – Atopic dermatitis, unspecified',
    assessmentPlan: ['Start corticosteroid ointment', 'Enhance moisturizing treatment', 'Allergy testing to identify possible triggers'],
    additionalNotes: 'The patient was given instructions on skin care and the use of corticosteroid ointment.'
  
  },
  {
    id: 6,
    patientId: '9876543210',
    doctorName: 'Dr. Joonas Nieminen',
    doctorDepartment: 'NEUROLOGY (NEU)',
    eventType: '1',
    appointmentDateTime: '2025-02-15T14:30:00Z',
    visitSummary: 'The patient arrived due to rash and severe itching. Symptoms have worsened over the past weeks. The dermatologist suspects atopic dermatitis.',
    diagnosis: 'K81.0 – Acute cholecystitis without gallstones',
    assessmentPlan: ['Urgent surgery decided (laparoscopic cholecystectomy)', 'Cefuroxime 1.5g as antibiotic prophylaxis.', 'Postoperative pain management and monitoring'],
    additionalNotes: 'The patient was informed about the surgical method, risks, and postoperative recovery time.'
  
  },
  {
    id: 7,
    patientId: '9876543210',
    doctorName: 'Dr. Marja Lahtinen',
    doctorDepartment: 'CARDIOLOGY (KAR)',
    eventType: '2',
    appointmentDateTime: '2025-04-15T14:30:00Z',
    referral: {
      date: '05.11.2024',
      examination: 'Chest X-ray',
      priority: 'Normal urgency'
    },
    statement: {
      radiologist: 'Dr. Pekka Virtanan',
      date: '06.11.2024',
      summary: 'No significant findings in the lung structures.'
    },
    imageName: 'Chest X-ray',
  },
  {
    id: 8,
    patientId: '9876543210',
    doctorName: 'Dr. Pella Salonen',
    doctorDepartment: 'RADIOLOGY (RAD)',
    eventType: '3',
    appointmentDateTime: '2025-07-09T14:30:00Z',
    testResults: [
      {
        test: 'Neutrophils abs.',
        date: '07/20/2024',
        result: '2.33',
        referenceValue: '1.78-5.38',
        unit: 'x10^9/L',
        percent: 80
      },
      {
        test: 'Eosinophils %',
        date: '07/20/2024',
        result: '2.1',
        referenceValue: '0.5-5',
        unit: 'x10^9/L',
        percent: 50
      },
      {
        test: 'Lymphocytes abs.',
        date: '07/20/2024',
        result: '1.82',
        referenceValue: '180-360',
        unit: 'x10^9/L',
        percent: 30
      }
    ]
  }
];

import { WorkListItem } from '@shared/models/WorkListItem.model';

export const dummyWorkList: WorkListItem[] = [
  {
    time: '08:30',
    fullName: 'John Doe',
    identifier: '1234567890',
    type: 'Consultation',
    appointmentId: 'appt-1',
    notes: [
      { comment: 'Patient arrived early.', createdDate: '2024-06-01T08:00:00Z' }
    ],
    currentNoteIndex: 0,
    showNotes: false
  },
  
];

export const dummyDraftData: any[] = [];
