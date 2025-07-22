import { Message } from '../services/message/message.service';

export const dummyMessages: Message[] = [
        {
            id: 1,
            sender: 'Dr. Bob',
            receiver: 'Alice',
            content: 'Hello, how are you?',
            isRead: true,
            age: 25,
            equipment: '',
            createdAt: '2024-06-01T10:00:00Z'
        },
        {
            id: 2,
            sender: 'Alice',
            receiver: 'Dr. Bob',
            content: 'I\'m good, thank you!',
            isRead: true,
            age:  25,
            equipment: 'phone',
            createdAt: '2024-06-01T11:00:00Z'
        },
        {
            id: 3,
            sender: 'Smith',
            receiver: 'Dr. Bob',
            content: 'I have a headache',
            isRead: true,
            age: 25,
            equipment: 'email',
            createdAt: '2024-06-01T10:00:00Z'
        },
        {
            id: 4,
            sender: 'Dr. Bob',
            receiver: 'Smith',
            content: 'Please take paracetamol',
            isRead: true,
            age: 25,
            equipment: '',
            createdAt: '2024-06-01T11:00:00Z'
        },
        {
            id: 5,
            sender: 'Dr. John',
            receiver: 'Alice',
            content: 'Please take rest',
            isRead: true,
            age: 25,
            equipment: '',
            createdAt: '2024-06-01T11:00:00Z'
        }
    
]; 
