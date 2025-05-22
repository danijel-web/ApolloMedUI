import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-patient-brief',
    standalone: true,
    imports: [MatCardModule, RouterModule],
    templateUrl: './patient-brief.component.html',
    styleUrls: ['./patient-brief.component.css']
})
export class PatientBriefComponent implements OnInit {
    router: Router;
    patientID: string | null = null;
    patient = {
        name: 'Marja Lehtonen',
        age: 66,
        gender: 'nainen',
        id: '2048573',
        lastVisit: '9/15/2024'
    };

    constructor(
        private route: ActivatedRoute,
    ) { }

    createVisit() {
        // your logic here
        alert('Luo uusi käynti');
    }

    viewPatient() {
        // Navigate to patient review page
        console.log('Viewing patient with ID:', this.patientID);
        this.router.navigate(['/dashboard']);
    }

    ngOnInit(): void {
        this.patientID = this.route.snapshot.paramMap.get('patientID');
    }
} 