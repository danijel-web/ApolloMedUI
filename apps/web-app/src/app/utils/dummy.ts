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
